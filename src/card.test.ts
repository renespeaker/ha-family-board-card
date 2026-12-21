// @vitest-environment happy-dom
/* ------------------------------------------------------------------ */
/*  Component tests: the card rendered against a fake Home Assistant.  */
/*  They cover what the pure tests in events.test.ts cannot - what the */
/*  user actually ends up seeing.                                      */
/* ------------------------------------------------------------------ */
import { describe, it, expect, beforeAll, afterEach, vi } from "vitest";
import type { FamilyBoardConfig } from "./ha-family-board-card";

beforeAll(async () => {
  await import("./ha-family-board-card");
});

/** An event as the HA calendar API hands it over. */
const ev = (summary: string, from: string, to: string, extra: Record<string, unknown> = {}) => {
  const day = "2026-09-11";
  return {
    uid: `${summary}-${from}`,
    summary,
    start: { dateTime: `${day}T${from}:00` },
    end: { dateTime: `${day}T${to}:00` },
    ...extra,
  };
};

const allDay = (summary: string, from = "2026-09-11", to = "2026-09-12") => ({
  uid: `${summary}-allday`,
  summary,
  start: { date: from },
  end: { date: to },
});

interface MountOpts {
  calendars?: Record<string, unknown[]>;
  /** todo.* entity -> its items, as `todo/item/list` would return them. */
  todos?: Record<string, unknown[]>;
  lang?: string;
  /** weather.forecast_home daily forecast, as weather.get_forecasts returns it. */
  forecast?: unknown[];
  /** calendar.* entities the card may write to (create, update, delete). */
  writable?: string[];
  /** Extra entity states, e.g. { "person.anna": "home" }. */
  states?: Record<string, string>;
  /** Home Assistant with live calendar updates; "old" = command unknown. */
  live?: "new" | "old";
  /** The REST answer never arrives (to see what is shown before it). */
  slowApi?: boolean;
  /** Media folder for the screensaver: what media_source/browse_media lists. */
  media?: Array<{ media_content_id: string; media_class: string }>;
  /** Services HA offers (hass.services), e.g. { notify: { mobile_app_ben: {} } }. */
  services?: Record<string, Record<string, unknown>>;
  /** Full state objects, for attributes or last_changed. */
  stateObjs?: Record<string, Record<string, unknown>>;
  /** Answer of history/history_during_period. */
  history?: Record<string, unknown[]>;
  /** Local wall-clock time the test pretends it is. */
  now?: string;
  /** hass.themes: installed themes and the dark-mode flag. */
  themes?: { darkMode?: boolean; themes?: Record<string, unknown> };
}

const mounted: HTMLElement[] = [];

/** Render the card with a fake hass and wait until its events are in. */
async function mount(config: Partial<FamilyBoardConfig>, opts: MountOpts = {}) {
  vi.useFakeTimers();
  vi.setSystemTime(new Date(opts.now ?? "2026-09-11T10:20:00"));
  const calendars = opts.calendars ?? {};
  const todos = opts.todos ?? {};
  const states: Record<string, unknown> = {};
  for (const entity of Object.keys(calendars)) {
    states[entity] = {
      state: "on",
      attributes: {
        friendly_name: entity.split(".")[1],
        supported_features: opts.writable?.includes(entity) ? 7 : 0,
      },
    };
  }
  for (const entity of Object.keys(todos)) {
    states[entity] = {
      state: String(todos[entity].length),
      last_changed: "2026-09-11T06:00:00+00:00",
      attributes: { friendly_name: entity.split(".")[1], supported_features: 0 },
    };
  }
  if (opts.forecast) states["weather.forecast_home"] = { state: "sunny", attributes: {} };
  for (const [entity, state] of Object.entries(opts.states ?? {})) {
    states[entity] = { state, attributes: { friendly_name: entity.split(".")[1] } };
  }
  Object.assign(states, opts.stateObjs ?? {});
  const wsCalls: Array<Record<string, unknown>> = [];
  const serviceCalls: Array<{ domain: string; service: string; data: Record<string, unknown> }> =
    [];
  const apiPaths: string[] = [];
  const subs: Array<{
    msg: Record<string, unknown>;
    push: (events: unknown[] | null) => void;
    unsubscribed: boolean;
  }> = [];
  const el = document.createElement("family-board-card") as HTMLElement & {
    setConfig(c: unknown): void;
    hass: unknown;
    updateComplete: Promise<unknown>;
  };
  el.setConfig({ type: "custom:family-board-card", persons: [], ...config });
  el.hass = {
    locale: { language: opts.lang ?? "de", time_format: "24" },
    themes: opts.themes ?? { darkMode: false, themes: {} },
    states,
    connection: opts.live
      ? {
          subscribeMessage: async (
            cb: (m: { events: unknown[] | null }) => void,
            msg: Record<string, unknown>,
          ) => {
            if (opts.live === "old") throw new Error("Unknown command.");
            const sub = {
              msg,
              push: (events: unknown[] | null) => cb({ events }),
              unsubscribed: false,
            };
            subs.push(sub);
            return async () => {
              sub.unsubscribed = true;
            };
          },
        }
      : undefined,
    callApi: async (_method: string, path: string) => {
      apiPaths.push(path);
      if (opts.slowApi) return new Promise(() => undefined);
      return calendars[path.split("?")[0].replace("calendars/", "")] ?? [];
    },
    services: opts.services ?? {},
    callService: async (domain: string, service: string, data: Record<string, unknown>) => {
      serviceCalls.push({ domain, service, data });
    },
    callWS: async (msg: Record<string, unknown>) => {
      wsCalls.push(msg);
      if (msg.type === "history/history_during_period") return opts.history ?? {};
      if (msg.type === "media_source/browse_media") return { children: opts.media ?? [] };
      if (msg.type === "media_source/resolve_media") {
        const id = String(msg.media_content_id);
        return { url: `/media/local/${id.split("/").pop()}?authSig=x`, mime_type: "image/jpeg" };
      }
      if (msg.type === "todo/item/list") {
        return { items: todos[msg.entity_id as string] ?? [] };
      }
      if (msg.type === "call_service" && msg.service === "get_forecasts") {
        return { response: { "weather.forecast_home": { forecast: opts.forecast ?? [] } } };
      }
      return {};
    },
  };
  document.body.appendChild(el);
  mounted.push(el);
  // let the fetch promise chain and the resulting re-render settle
  for (let i = 0; i < 8; i++) {
    await vi.advanceTimersByTimeAsync(0);
    await el.updateComplete;
  }
  const root = el.shadowRoot as ShadowRoot;
  return {
    el,
    root,
    wsCalls,
    serviceCalls,
    apiPaths,
    subs,
    text: () => (root.textContent ?? "").replace(/\s+/g, " ").trim(),
    all: (sel: string) => [...root.querySelectorAll(sel)],
    texts: (sel: string) =>
      [...root.querySelectorAll(sel)].map((n) => (n.textContent ?? "").replace(/\s+/g, " ").trim()),
  };
}

afterEach(() => {
  mounted.splice(0).forEach((el) => el.remove());
  localStorage.clear();
  vi.useRealTimers();
});

describe("configuration", () => {
  it("refuses a config without persons, in the browser language", async () => {
    await import("./ha-family-board-card");
    const el = document.createElement("family-board-card") as HTMLElement & {
      setConfig(c: unknown): void;
    };
    expect(() => el.setConfig({ type: "custom:family-board-card" })).toThrow(/persons/);
  });

  it("falls back to an enabled view when the default is not among them", async () => {
    const { root } = await mount({
      persons: [{ name: "Anna" }],
      view: "month",
      views: ["agenda", "day"],
      start_hour: 7,
      end_hour: 20,
    });
    // month was asked for but is not enabled, so the card must not render it;
    // the enabled views keep their canonical order, which puts the day first
    expect(root.querySelector(".month")).toBeNull();
    expect(root.querySelector(".board")).not.toBeNull();
  });

  it("renders the localized default title, or a configured one", async () => {
    expect((await mount({ persons: [{ name: "A" }] })).text()).toContain("Familienplan");
    expect((await mount({ persons: [{ name: "A" }] }, { lang: "en" })).text()).toContain(
      "Family board",
    );
    expect((await mount({ persons: [{ name: "A" }], title: "Wer ist wo?" })).text()).toContain(
      "Wer ist wo?",
    );
  });
});

describe("day check", () => {
  const twoPeople: Partial<FamilyBoardConfig> = {
    persons: [
      { name: "Anna", calendar: "calendar.anna" },
      { name: "Ben", calendar: "calendar.ben" },
    ],
    view: "day",
    views: ["day"],
    show_alerts: true,
    gap_min: 60,
    background_hours: 0,
    start_hour: 7,
    end_hour: 20,
  };
  const calendars = {
    "calendar.anna": [ev("Meeting", "09:00", "11:00"), ev("Zahnarzt", "10:30", "12:00")],
    "calendar.ben": [ev("Schule", "08:00", "13:00"), ev("Turnen", "15:00", "16:30")],
  };

  it("names the person and the window of a double booking", async () => {
    const { texts } = await mount(twoPeople, { calendars, now: "2026-09-11T07:00:00" });
    const conflict = texts(".alert.a-conflict");
    expect(conflict).toHaveLength(1);
    expect(conflict[0]).toContain("Anna");
    expect(conflict[0]).toContain("10:30–11:00");
  });

  it("reports care gaps and the nobody-home window", async () => {
    const { texts } = await mount(twoPeople, { calendars, now: "2026-09-11T07:00:00" });
    expect(texts(".alert.a-gap").join(" ")).toContain("Ben");
    expect(texts(".alert.a-empty").join(" ")).toContain("09:00–12:00");
  });

  it("drops windows that are already over", async () => {
    const early = await mount(twoPeople, { calendars, now: "2026-09-11T07:00:00" });
    const late = await mount(twoPeople, { calendars, now: "2026-09-11T17:00:00" });
    expect(early.all(".alert").length).toBeGreaterThan(0);
    expect(late.all(".alert")).toHaveLength(0);
  });

  it("stays out of the way unless switched on", async () => {
    const { all } = await mount(
      { ...twoPeople, show_alerts: false },
      { calendars, now: "2026-09-11T07:00:00" },
    );
    expect(all(".alert")).toHaveLength(0);
  });

  it("translates the chips", async () => {
    const { texts } = await mount(twoPeople, {
      calendars,
      lang: "en",
      now: "2026-09-11T07:00:00",
    });
    expect(texts(".alert").join(" ")).toContain("two events at once");
    expect(texts(".alert").join(" ")).toContain("nobody home");
  });
});

describe("agenda", () => {
  const base: Partial<FamilyBoardConfig> = {
    persons: [{ name: "Anna", calendar: "calendar.anna" }],
    view: "agenda",
    views: ["agenda"],
  };
  // Mon 7th through Sun 13th of the week under test, plus one in the week before
  const calendars = {
    "calendar.anna": [
      {
        uid: "vw",
        summary: "Vorwoche",
        start: { dateTime: "2026-09-02T09:00:00" },
        end: { dateTime: "2026-09-02T10:00:00" },
      },
      {
        uid: "mo",
        summary: "Montag",
        start: { dateTime: "2026-09-07T09:00:00" },
        end: { dateTime: "2026-09-07T10:00:00" },
      },
      {
        uid: "do",
        summary: "Gestern",
        start: { dateTime: "2026-09-10T09:00:00" },
        end: { dateTime: "2026-09-10T10:00:00" },
      },
      {
        uid: "fr",
        summary: "Heute",
        start: { dateTime: "2026-09-11T09:00:00" },
        end: { dateTime: "2026-09-11T10:00:00" },
      },
      {
        uid: "sa",
        summary: "Morgen",
        start: { dateTime: "2026-09-12T09:00:00" },
        end: { dateTime: "2026-09-12T10:00:00" },
      },
    ],
  };

  it("groups events by day and marks today", async () => {
    const { texts, all } = await mount(base, { calendars });
    expect(texts(".agenda-date")).toHaveLength(4);
    expect(all(".agenda-date.today")).toHaveLength(1);
    expect(texts(".agenda-date.today")[0]).toContain("Heute");
  });

  it("hide_past starts the list at today", async () => {
    const { texts } = await mount({ ...base, hide_past: true }, { calendars });
    expect(texts(".agenda-row").join(" ")).not.toContain("Gestern");
    expect(texts(".agenda-row").join(" ")).toContain("Heute");
  });

  it("keeps a week the user paged back to complete", async () => {
    const { el, root, texts } = await mount({ ...base, hide_past: true }, { calendars });
    (root.querySelector("button.nav") as HTMLButtonElement).click();
    await vi.advanceTimersByTimeAsync(0);
    await (el as unknown as { updateComplete: Promise<unknown> }).updateComplete;
    // a past week is shown in full; nothing is filtered away - and it is
    // really that week's data, not the current week's left on screen
    expect(texts(".agenda-row").join(" ")).toContain("Vorwoche");
    expect(texts(".agenda-row").join(" ")).not.toContain("Heute");
  });
});

describe("event clean-up", () => {
  const base: Partial<FamilyBoardConfig> = {
    persons: [{ name: "Anna", calendar: "calendar.anna" }],
    view: "agenda",
    views: ["agenda"],
  };

  it("hides events matching hide_patterns", async () => {
    const calendars = {
      "calendar.anna": [ev("Hofpause", "09:00", "09:20"), ev("Sport", "10:00", "11:00")],
    };
    const { texts } = await mount({ ...base, hide_patterns: ["hofpause"] }, { calendars });
    expect(texts(".agenda-row").join(" ")).not.toContain("Hofpause");
    expect(texts(".agenda-row").join(" ")).toContain("Sport");
  });

  it("show_patterns keeps only what matches", async () => {
    const calendars = {
      "calendar.anna": [ev("Hofpause", "09:00", "09:20"), ev("Sport", "10:00", "11:00")],
    };
    const { texts } = await mount({ ...base, show_patterns: ["sport"] }, { calendars });
    expect(texts(".agenda-row")).toHaveLength(1);
    expect(texts(".agenda-row")[0]).toContain("Sport");
  });

  it("rewrites titles via replace_patterns", async () => {
    const calendars = { "calendar.anna": [ev("Klassenverbund", "09:00", "10:00")] };
    const { texts } = await mount(
      { ...base, replace_patterns: ["Klassenverbund => Unterricht"] },
      { calendars },
    );
    expect(texts(".agenda-row")[0]).toContain("Unterricht");
  });

  it("partitions a shared calendar by literal person prefixes with word boundaries", async () => {
    const calendars = {
      "calendar.family": [
        ev(" lea: Piano", "09:00", "10:00"),
        ev("Noah Swimming", "10:00", "11:00"),
        ev("Leander Tennis", "11:00", "12:00"),
        ev("Visit Lea", "12:00", "13:00"),
      ],
    };
    const { texts } = await mount(
      {
        ...base,
        persons: [
          { name: "Lea", calendar: "calendar.family", title_prefix: "Lea" },
          { name: "Noah", calendar: "calendar.family", title_prefix: "Noah" },
        ],
      },
      { calendars },
    );
    const rows = texts(".agenda-row");
    expect(rows).toHaveLength(2);
    expect(rows.join(" ")).toContain("Piano");
    expect(rows.join(" ")).toContain("Swimming");
    expect(rows.join(" ")).not.toContain("Leander");
    expect(rows.join(" ")).not.toContain("Visit");
  });

  it("shows the same event from two calendars once when asked", async () => {
    const shared = ev("Kino", "18:00", "20:00");
    const calendars = { "calendar.anna": [shared], "calendar.ben": [{ ...shared, uid: "other" }] };
    const persons = [
      { name: "Anna", calendar: "calendar.anna" },
      { name: "Ben", calendar: "calendar.ben" },
    ];
    const withDupes = await mount({ ...base, persons }, { calendars });
    const deduped = await mount({ ...base, persons, filter_duplicates: true }, { calendars });
    expect(withDupes.texts(".agenda-row")).toHaveLength(2);
    expect(deduped.texts(".agenda-row")).toHaveLength(1);
  });
});

describe("clear style and Home Assistant themes", () => {
  const persons = ["Anna", "Ben", "Mia", "Leon"].map((name) => ({
    name,
    calendar: `calendar.${name.toLowerCase()}`,
  }));
  const base: Partial<FamilyBoardConfig> = { persons, view: "day", views: ["day"] };
  const sunset = {
    "primary-color": "#e8590c",
    "state-icon-color": "#a34a12",
    modes: {
      light: { "card-background-color": "#fff8f1" },
      dark: { "card-background-color": "#2a1d17" },
    },
  };

  it("brings its system palette and readable initials, and follows HA's dark mode", async () => {
    const light = await mount({ ...base, style: "clear" });
    expect(light.el.getAttribute("fbstyle")).toBe("clear");
    expect(light.el.hasAttribute("fbdark")).toBe(false);
    const dots = light.all(".avatar.initials") as HTMLElement[];
    expect(dots[0].style.background).toMatch(/0, 136, 255|#0088ff/i);
    // purple takes white initials, blue keeps the dark ink
    expect(dots[3].style.color).toMatch(/255, 255, 255|#fff/i);
    expect(dots[0].style.color).toMatch(/17, 24, 31|#11181f/i);
    const dark = await mount({ ...base, style: "clear" }, { themes: { darkMode: true } });
    expect(dark.el.hasAttribute("fbdark")).toBe(true);
  });

  it("leaves the classic initials alone", async () => {
    const { all } = await mount(base);
    expect((all(".avatar.initials")[3] as HTMLElement).style.color).toBe("");
  });

  it("puts an installed theme's variables on the card, with its light or dark part", async () => {
    const themes = { Sunset: sunset };
    const light = await mount({ ...base, ha_theme: "Sunset" }, { themes: { themes } });
    expect(light.el.style.getPropertyValue("--primary-color")).toBe("#e8590c");
    expect(light.el.style.getPropertyValue("--card-background-color")).toBe("#fff8f1");
    expect(light.el.style.getPropertyValue("--state-icon-color")).toBe("#a34a12");
    expect(light.el.style.getPropertyValue("--modes")).toBe("");
    const dark = await mount(
      { ...base, ha_theme: "Sunset" },
      { themes: { darkMode: true, themes } },
    );
    expect(dark.el.style.getPropertyValue("--card-background-color")).toBe("#2a1d17");
  });

  it("keeps the theme when other options change, and picked colours win over it", async () => {
    const themes = { Sunset: sunset };
    const cfg = { ...base, ha_theme: "Sunset" };
    const { el } = await mount(cfg, { themes: { themes } });
    const card = el as unknown as {
      setConfig(c: unknown): void;
      requestUpdate(): void;
      updateComplete: Promise<unknown>;
    };
    card.setConfig({ ...cfg, show_focus: true });
    card.requestUpdate();
    await card.updateComplete;
    expect(el.style.getPropertyValue("--primary-color")).toBe("#e8590c");
    card.setConfig({ ...cfg, accent_color: "#16a34a" });
    card.requestUpdate();
    await card.updateComplete;
    expect(el.style.getPropertyValue("--primary-color")).toBe("#16a34a");
    expect(el.style.getPropertyValue("--state-icon-color")).toBe("#a34a12");
  });

  it("takes the theme off again and ignores unknown ones", async () => {
    const themes = { Sunset: sunset };
    const { el } = await mount({ ...base, ha_theme: "Sunset" }, { themes: { themes } });
    const card = el as unknown as {
      setConfig(c: unknown): void;
      requestUpdate(): void;
      updateComplete: Promise<unknown>;
    };
    card.setConfig({ ...base });
    card.requestUpdate();
    await card.updateComplete;
    expect(el.style.getPropertyValue("--state-icon-color")).toBe("");
    const none = await mount({ ...base, ha_theme: "Gone" }, { themes: { themes } });
    expect(none.el.style.getPropertyValue("--primary-color")).toBe("");
  });
});

describe("full_height and height caps", () => {
  const persons = [{ name: "Anna", calendar: "calendar.anna" }];
  const views = ["day", "timeline", "week", "month", "agenda"] as const;
  const boxOf: Record<(typeof views)[number], string> = {
    day: ".board",
    timeline: ".tlwrap",
    week: ".weekwrap",
    month: ".monthwrap",
    agenda: ".agenda",
  };

  it("stretches every view's scroll area with full_height", async () => {
    for (const view of views) {
      const { root } = await mount({ persons, view, views: [...views], full_height: true });
      const box = root.querySelector<HTMLElement>(boxOf[view]);
      expect(box, view).not.toBeNull();
      expect(box!.style.height, view).toMatch(/^\d+px$/);
      expect(box!.style.maxHeight, view).toBe(box!.style.height);
    }
  });

  it("keeps the default caps without full_height", async () => {
    for (const view of views) {
      const { root } = await mount({ persons, view, views: [...views] });
      expect(root.querySelector<HTMLElement>(boxOf[view])!.style.height, view).toBe("");
    }
  });

  it("lets themes and card-mod set the caps per view", async () => {
    const { el } = await mount({ persons, view: "week", views: ["week"] });
    const css = (el.constructor as unknown as { styles: { cssText: string } }).styles.cssText;
    expect(css).toContain("var(--fb-week-max-height, 60vh)");
    expect(css).toContain("var(--fb-month-max-height, 62vh)");
    expect(css).toContain("var(--fb-agenda-max-height, 60vh)");
  });
});

describe("routing a shared calendar by claim_prefix", () => {
  const at = (summary: string, h: number) => ({
    uid: summary,
    summary,
    start: { dateTime: `2026-09-11T${String(h).padStart(2, "0")}:00:00` },
    end: { dateTime: `2026-09-11T${String(h + 1).padStart(2, "0")}:00:00` },
  });
  const calendars = {
    "calendar.ben": [at("Gym", 7)],
    "calendar.mia": [at("Piano", 8)],
    "calendar.family": [
      at("Ben - conference", 9),
      at("mia: Dentist", 10),
      at("Benno visit", 11),
      at("Dinner", 12),
      at("Mía: Swim", 13),
    ],
  };
  const persons = [
    { name: "Ben", calendar: "calendar.ben", claim_prefix: "Ben" },
    { name: "Mia", calendar: "calendar.mia", claim_prefix: ["Mia", "Mía"] },
    { name: "Family", calendar: "calendar.family" },
  ];
  type Raw = { personIdx: number; summary: string; calendar: string };
  const cols = (el: HTMLElement) => {
    const raw = (el as unknown as { _raw: Raw[] })._raw;
    return [0, 1, 2].map((i) =>
      raw
        .filter((r) => r.personIdx === i)
        .map((r) => r.summary)
        .sort(),
    );
  };
  const base: Partial<FamilyBoardConfig> = { persons, view: "agenda", views: ["agenda"] };

  it("leaves everything where it is without route_by_prefix", async () => {
    const { el } = await mount(base, { calendars });
    expect(cols(el)[0]).toEqual(["Gym"]);
    expect(cols(el)[2]).toHaveLength(5);
  });

  it("moves prefixed events to the person and keeps their own calendars whole", async () => {
    const { el } = await mount(
      { ...base, calendars: { "calendar.family": { route_by_prefix: true } } },
      { calendars },
    );
    const [ben, mia, family] = cols(el);
    expect(ben).toEqual(["Ben - conference", "Gym"]);
    expect(mia).toEqual(["Mía: Swim", "Piano", "mia: Dentist"]);
    // word boundary: "Benno" is not Ben; unprefixed events stay
    expect(family).toEqual(["Benno visit", "Dinner"]);
    const raw = (el as unknown as { _raw: Raw[] })._raw;
    // still the shared calendar's event: edit/delete and colour refer to it
    expect(raw.find((r) => r.summary === "Ben - conference")?.calendar).toBe("calendar.family");
  });

  it("drops the prefix with strip_prefix and shows an event in every column that claims it", async () => {
    const twice = [
      { ...persons[0], claim_prefix: ["Ben", "Family"] },
      persons[1],
      { ...persons[2], claim_prefix: "Ben" },
    ];
    const { el } = await mount(
      {
        ...base,
        persons: twice,
        calendars: { "calendar.family": { route_by_prefix: true, strip_prefix: true } },
      },
      { calendars },
    );
    const [ben, mia, family] = cols(el);
    expect(ben).toEqual(["Gym", "conference"]);
    expect(mia).toEqual(["Dentist", "Piano", "Swim"]);
    // the family column claims "Ben" too: the event shows in both
    expect(family).toEqual(["Benno visit", "Dinner", "conference"]);
  });

  it("filters a shared calendar by several flags per person, joint events in both columns", async () => {
    const shared = {
      "calendar.family": [
        at("R: Paket abholen", 7),
        at("R/ Arzt", 8),
        at("R+B: Einkaufen", 9),
        at("B+R: Kino", 10),
        at("B: Sport", 11),
        at("Rita kommt", 12),
        at("Dinner", 13),
      ],
    };
    const { el } = await mount(
      {
        ...base,
        persons: [
          { name: "Zoé", calendar: "calendar.family", title_prefix: "R:; R/; R+B; R/B; B+R" },
          { name: "Bea", calendar: "calendar.family", title_prefix: ["B", "R+B"] },
          { name: "Family", calendar: "calendar.other" },
        ],
      },
      { calendars: shared },
    );
    const [zoe, bea] = cols(el);
    expect(zoe).toEqual(["B+R: Kino", "R+B: Einkaufen", "R/ Arzt", "R: Paket abholen"]);
    expect(bea).toEqual(["B+R: Kino", "B: Sport", "R+B: Einkaufen"]);
  });

  it("on a shared calendar, names work as flags with no setup", async () => {
    const shared = {
      "calendar.family": [
        at("Zoé: Zahnarzt", 7),
        at("Kino (Lina)", 8),
        at("Zoe + Lina: Einkaufen", 9),
        at("Zoés Geburtstag planen", 10),
        at("Dinner", 11),
      ],
    };
    const people = [
      { name: "Zoé", calendar: "calendar.ben" },
      { name: "Lina", calendar: "calendar.mia" },
      { name: "Familie", calendar: "calendar.family" },
    ];
    const plain = await mount({ ...base, persons: people }, { calendars: shared });
    expect(cols(plain.el)[2]).toHaveLength(5); // without the switch nothing moves
    const { el } = await mount(
      { ...base, persons: people, calendars: { "calendar.family": { route_by_prefix: true } } },
      { calendars: shared },
    );
    const [zoe, lina, family] = cols(el);
    expect(zoe).toEqual(["Zoe + Lina: Einkaufen", "Zoé: Zahnarzt"]);
    expect(lina).toEqual(["Kino (Lina)", "Zoe + Lina: Einkaufen"]);
    expect(family).toEqual(["Dinner", "Zoés Geburtstag planen"]);
  });

  it("lets a shared calendar switch names off as flags", async () => {
    const shared = { "calendar.family": [at("Zoé: Zahnarzt", 7), at("R: Arzt", 8)] };
    const people = [
      { name: "Zoé", calendar: "calendar.ben", claim_prefix: "R" },
      { name: "Familie", calendar: "calendar.family" },
    ];
    const { el } = await mount(
      {
        ...base,
        persons: people,
        calendars: { "calendar.family": { route_by_prefix: true, name_flags: false } },
      },
      { calendars: shared },
    );
    const [zoe, family] = cols(el);
    expect(zoe).toEqual(["R: Arzt"]);
    expect(family).toEqual(["Zoé: Zahnarzt"]);
  });

  it("needs only one flag per person: combined flags reach everyone named", async () => {
    const shared = {
      "calendar.family": [
        at("R: Paket abholen", 7),
        at("B/R: Kino", 8),
        at("R & B - Einkaufen", 9),
        at("B: Sport", 10),
        at("Rita kommt", 11),
        at("Dinner", 12),
      ],
    };
    const people = [
      { name: "Zoé", calendar: "calendar.ben", title_prefix: "R" },
      { name: "Lina", calendar: "calendar.mia", title_prefix: "B:" },
      { name: "Family", calendar: "calendar.family" },
    ];
    const { el } = await mount(
      {
        ...base,
        persons: people,
        calendars: { "calendar.family": { route_by_prefix: true, strip_prefix: true } },
      },
      { calendars: shared },
    );
    const [zoe, lina, family] = cols(el);
    expect(zoe).toEqual(["Einkaufen", "Kino", "Paket abholen"]);
    expect(lina).toEqual(["Einkaufen", "Kino", "Sport"]);
    expect(family).toEqual(["Dinner", "Rita kommt"]);
  });

  it("on a shared calendar, a person's title_prefix keeps her events out of every other column", async () => {
    const shared = {
      "calendar.family": [at("B: Sport", 9), at("R: Arzt", 10), at("Dinner", 11)],
    };
    const people = [
      { name: "Zoé", calendar: "calendar.ben", title_prefix: "R:" },
      { name: "Lina", calendar: "calendar.mia", title_prefix: "B:" },
      { name: "Family", calendar: "calendar.family" },
    ];
    const plain = await mount({ ...base, persons: people }, { calendars: shared });
    // without the switch nothing is handed out: the family column keeps all
    expect(cols(plain.el)[2]).toEqual(["B: Sport", "Dinner", "R: Arzt"]);
    const { el } = await mount(
      { ...base, persons: people, calendars: { "calendar.family": { route_by_prefix: true } } },
      { calendars: shared },
    );
    const [zoe, lina, family] = cols(el);
    expect(lina).toEqual(["B: Sport"]);
    expect(zoe).toEqual(["R: Arzt"]);
    expect(family).toEqual(["Dinner"]);
  });

  it("does not run title_prefix over claimed events", async () => {
    const { el } = await mount(
      {
        ...base,
        persons: [{ ...persons[0], title_prefix: "Ben" }, persons[1], persons[2]],
        calendars: { "calendar.family": { route_by_prefix: true, strip_prefix: true } },
      },
      { calendars: { ...calendars, "calendar.ben": [at("Ben gym", 7), at("Other", 8)] } },
    );
    expect(cols(el)[0]).toEqual(["Ben gym", "conference"]);
  });

  it("takes claimed events out of the family band too", async () => {
    const { el } = await mount(
      {
        ...base,
        persons: persons.slice(0, 2),
        family_calendars: ["calendar.family"],
        calendars: { "calendar.family": { route_by_prefix: true } },
      },
      { calendars },
    );
    const band = (el as unknown as { _family: Raw[] })._family.map((r) => r.summary).sort();
    expect(band).toEqual(["Benno visit", "Dinner"]);
    expect(cols(el)[0]).toEqual(["Ben - conference", "Gym"]);
  });
});

describe("flags in the event dialog", () => {
  type Card = HTMLElement & {
    _openCreate(idx: number, day: number, startMin?: number): void;
    _openEvent(e: { ref: unknown }): void;
    _raw: Array<{ summary: string; personIdx: number }>;
    _dialog?: { summary: string };
    updateComplete: Promise<unknown>;
  };
  const ev = (summary: string) => ({
    uid: summary,
    summary,
    start: { dateTime: "2026-09-11T15:00:00" },
    end: { dateTime: "2026-09-11T16:00:00" },
  });

  async function create(
    persons: FamilyBoardConfig["persons"],
    calendars: Partial<FamilyBoardConfig>,
    title: string,
  ) {
    const m = await mount(
      { persons, view: "day", views: ["day"], start_hour: 7, end_hour: 20, ...calendars },
      {
        calendars: { "calendar.family": [], "calendar.anna": [] },
        writable: ["calendar.family", "calendar.anna"],
      },
    );
    const el = m.el as unknown as Card;
    el._openCreate(0, 4, 16 * 60);
    await el.updateComplete;
    const input = m.root.querySelector(".dialog input[type=text]") as HTMLInputElement;
    input.value = title;
    input.dispatchEvent(new Event("input"));
    await el.updateComplete;
    (m.root.querySelector(".dialog button.primary") as HTMLButtonElement).click();
    await vi.advanceTimersByTimeAsync(0);
    const call = m.wsCalls.find((c) => c.type === "calendar/event/create") as {
      event: Record<string, string>;
    };
    return call.event.summary;
  }

  it("puts the person's flag in front of a new event that needs it to show in the column", async () => {
    const lina = { name: "Lina", calendar: "calendar.family", title_prefix: "B:" };
    expect(await create([lina], {}, "Sport")).toBe("B: Sport");
    expect(await create([{ ...lina, title_prefix: "B" }], {}, "Sport")).toBe("B: Sport");
    // already flagged, also as a joint flag: left alone
    expect(await create([lina], {}, "B+R: Kino")).toBe("B+R: Kino");
    // no flag filter on the column: nothing added
    expect(await create([{ name: "Anna", calendar: "calendar.anna" }], {}, "Sport")).toBe("Sport");
    // the shared calendar's own column keeps unflagged events: no "Familie:" in front
    expect(
      await create(
        [{ name: "Familie", calendar: "calendar.family" }],
        { calendars: { "calendar.family": { route_by_prefix: true } } },
        "Grillen",
      ),
    ).toBe("Grillen");
  });

  it("edits the real title, not the shortened or cleaned-up one", async () => {
    const m = await mount(
      {
        persons: [
          { name: "Ben", calendar: "calendar.ben", claim_prefix: "Ben" },
          { name: "Familie", calendar: "calendar.family" },
        ],
        view: "day",
        views: ["day"],
        start_hour: 7,
        end_hour: 20,
        calendars: { "calendar.family": { route_by_prefix: true, strip_prefix: true } },
        replace_patterns: ["Konferenz => Tagung"],
      },
      { calendars: { "calendar.ben": [], "calendar.family": [ev("Ben - Konferenz")] } },
    );
    const el = m.el as unknown as Card;
    const raw = el._raw.find((r) => r.personIdx === 0)!;
    expect(raw.summary).toBe("Tagung"); // shortened and cleaned up on the board
    el._openEvent({ ref: raw });
    await el.updateComplete;
    expect(el._dialog?.summary).toBe("Ben - Konferenz");
  });
});

describe("search (show_search)", () => {
  const ev = (summary: string, h: number, extra: Record<string, string> = {}) => ({
    uid: summary,
    summary,
    start: { dateTime: `2026-09-11T${String(h).padStart(2, "0")}:00:00` },
    end: { dateTime: `2026-09-11T${String(h + 1).padStart(2, "0")}:00:00` },
    ...extra,
  });
  const calendars = {
    "calendar.anna": [
      ev("Zoé: Zahnarzt", 8),
      ev("Einkaufen", 9, { location: "Markthalle" }),
      ev("Treffen", 10, { description: "Unterlagen zum Zahnarzt mitbringen" }),
      ev("Geheim", 11, { description: "Zahnarzt #privat" }),
    ],
    "calendar.ben": [ev("Fußball", 12)],
  };
  const persons = [
    { name: "Anna", calendar: "calendar.anna" },
    { name: "Ben", calendar: "calendar.ben" },
  ];
  const base: Partial<FamilyBoardConfig> = {
    persons,
    view: "agenda",
    views: ["agenda"],
    show_search: true,
    private_patterns: ["#privat"],
  };
  type Card = HTMLElement & { updateComplete: Promise<unknown> };
  const type = async (root: ShadowRoot, el: HTMLElement, text: string) => {
    const input = root.querySelector(".searchbar input") as HTMLInputElement;
    input.value = text;
    input.dispatchEvent(new Event("input"));
    await (el as Card).updateComplete;
  };

  it("adds a search button only when asked", async () => {
    const off = await mount({ ...base, show_search: false }, { calendars });
    expect(off.root.querySelector(".searchbtn")).toBeNull();
    const on = await mount(base, { calendars });
    expect(on.root.querySelector(".searchbtn")?.getAttribute("aria-label")).toBe("Suchen");
  });

  it("finds words in title, place, notes and person, ignoring case and accents", async () => {
    const { el, root, texts } = await mount(base, { calendars });
    (root.querySelector(".searchbtn") as HTMLButtonElement).click();
    await (el as Card).updateComplete;
    await type(root, el, "zahnarzt");
    // title and notes match; the private event never does
    expect(texts(".agenda-row").join(" | ")).toContain("Zahnarzt");
    expect(texts(".agenda-row")).toHaveLength(2);
    expect(root.querySelector(".searchcount")?.textContent).toContain("2 Treffer");
    await type(root, el, "markthalle");
    expect(texts(".agenda-row")).toHaveLength(1);
    await type(root, el, "zoe zahn");
    expect(texts(".agenda-row")).toHaveLength(1);
    await type(root, el, "ben");
    expect(texts(".agenda-row").join(" ")).toContain("Fußball");
    await type(root, el, "geheim");
    expect(texts(".agenda-row")).toHaveLength(0);
    expect(root.querySelector(".searchcount")?.textContent).toContain("Nichts gefunden");
  });

  it("hides the status bar while searching, so nobody looks free by mistake", async () => {
    const { el, root } = await mount({ ...base, show_focus: true }, { calendars });
    expect(root.querySelector(".focus")).not.toBeNull();
    (root.querySelector(".searchbtn") as HTMLButtonElement).click();
    await (el as Card).updateComplete;
    await type(root, el, "fußball");
    expect(root.querySelector(".focus")).toBeNull();
  });

  it("brings everything back with Escape", async () => {
    const { el, root, texts } = await mount(base, { calendars });
    (root.querySelector(".searchbtn") as HTMLButtonElement).click();
    await (el as Card).updateComplete;
    await type(root, el, "fußball");
    expect(texts(".agenda-row")).toHaveLength(1);
    const input = root.querySelector(".searchbar input") as HTMLInputElement;
    input.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
    await (el as Card).updateComplete;
    expect(root.querySelector(".searchbar")).toBeNull();
    expect(texts(".agenda-row")).toHaveLength(5);
  });
});

describe("day offset", () => {
  // 2026-09-11 is a Friday; the tests mount at 10:20 that day.
  const evAt = (day: string, summary: string) => ({
    uid: summary,
    summary,
    start: { dateTime: `${day}T09:00:00` },
    end: { dateTime: `${day}T10:00:00` },
  });
  const calendars = {
    "calendar.anna": [
      evAt("2026-09-10", "Donnerstag"),
      evAt("2026-09-11", "Freitag"),
      evAt("2026-09-12", "Samstag"),
      evAt("2026-09-14", "Montag danach"),
    ],
  };
  const dayView: Partial<FamilyBoardConfig> = {
    persons: [{ name: "Anna", calendar: "calendar.anna" }],
    view: "day",
    views: ["day"],
    start_hour: 7,
    end_hour: 20,
    background_hours: 0,
  };

  it("stands on today without an offset", async () => {
    const { texts } = await mount(dayView, { calendars });
    expect(texts(".event").join(" ")).toContain("Freitag");
  });

  it("starts on tomorrow when asked to", async () => {
    const { texts } = await mount({ ...dayView, day_offset: 1 }, { calendars });
    expect(texts(".event").join(" ")).toContain("Samstag");
    expect(texts(".event").join(" ")).not.toContain("Freitag");
  });

  it("takes a negative offset for yesterday", async () => {
    const { texts } = await mount({ ...dayView, day_offset: -1 }, { calendars });
    expect(texts(".event").join(" ")).toContain("Donnerstag");
  });

  it("carries the offset across the week boundary", async () => {
    // Friday + 3 is Monday, which lives in the *following* week
    const { texts } = await mount({ ...dayView, day_offset: 3 }, { calendars });
    expect(texts(".event").join(" ")).toContain("Montag danach");
  });

  it("returns to the offset day, not to today, after kiosk inactivity", async () => {
    const { el, root, texts } = await mount(
      { ...dayView, day_offset: 1, auto_return: 1 },
      { calendars },
    );
    const settle = async () => {
      await vi.advanceTimersByTimeAsync(0);
      await (el as unknown as { updateComplete: Promise<unknown> }).updateComplete;
    };
    // wander off to another day, then let the kiosk timer bring the card back
    (root.querySelectorAll(".tabs button")[0] as HTMLElement).click();
    await settle();
    await vi.advanceTimersByTimeAsync(2 * 60000);
    await settle();
    expect(texts(".event").join(" ")).toContain("Samstag");
  });
});

describe("slim header", () => {
  const base: Partial<FamilyBoardConfig> = {
    persons: [{ name: "Anna" }],
    view: "day",
    views: ["day"],
    start_hour: 7,
    end_hour: 20,
  };

  it("keeps the weekday buttons on their own line by default", async () => {
    const { el, root } = await mount(base);
    expect(el.hasAttribute("slim")).toBe(false);
    const dayhead = root.querySelector(".dayhead") as HTMLElement;
    expect(dayhead.contains(root.querySelector(".tabs"))).toBe(false);
  });

  it("moves them up onto the navigation line", async () => {
    const { el, root } = await mount({ ...base, slim_header: true });
    expect(el.hasAttribute("slim")).toBe(true);
    const dayhead = root.querySelector(".dayhead") as HTMLElement;
    expect(dayhead.contains(root.querySelector(".tabs"))).toBe(true);
    // exactly one row of weekday buttons, not one per place it could live
    expect(root.querySelectorAll(".tabs")).toHaveLength(1);
  });

  it("does the same in the timeline", async () => {
    const { root } = await mount({
      ...base,
      view: "timeline",
      views: ["timeline"],
      slim_header: true,
    });
    const dayhead = root.querySelector(".dayhead") as HTMLElement;
    expect(dayhead.contains(root.querySelector(".tabs"))).toBe(true);
  });

  it("wraps name and status so they can sit beside the avatar", async () => {
    const { root } = await mount({ ...base, slim_header: true });
    const meta = root.querySelector(".phead .pmeta");
    expect(meta).not.toBeNull();
    expect(meta?.querySelector(".pname")?.textContent).toContain("Anna");
  });
});

describe("due tasks", () => {
  const task = (uid: string, summary: string, due?: string, status = "needs_action") => ({
    uid,
    summary,
    status,
    ...(due ? { due } : {}),
  });
  const dayView: Partial<FamilyBoardConfig> = {
    view: "day",
    views: ["day"],
    start_hour: 7,
    end_hour: 20,
  };

  it("says nothing about tasks and asks Home Assistant nothing when none are configured", async () => {
    const { root, wsCalls } = await mount(
      { ...dayView, persons: [{ name: "Anna", calendar: "calendar.anna" }] },
      {
        calendars: { "calendar.anna": [ev("Sport", "10:00", "11:00")] },
        todos: { "todo.anna": [task("t1", "Müll rausbringen", "2026-09-11")] },
      },
    );
    // a board without configured lists must not even ask for them
    expect(wsCalls.filter((c) => c.type === "todo/item/list")).toHaveLength(0);
    expect(root.querySelectorAll(".taskchip")).toHaveLength(0);
  });

  it("shows a task due today as a chip", async () => {
    const { texts } = await mount(
      { ...dayView, persons: [{ name: "Anna", tasks: "todo.anna" }] },
      { todos: { "todo.anna": [task("t1", "Müll rausbringen", "2026-09-11")] } },
    );
    expect(texts(".taskchip").join(" ")).toContain("Müll rausbringen");
  });

  it("leaves out completed tasks and tasks without a due date", async () => {
    const { root } = await mount(
      { ...dayView, persons: [{ name: "Anna", tasks: "todo.anna" }] },
      {
        todos: {
          "todo.anna": [
            task("t1", "Erledigt", "2026-09-11", "completed"),
            task("t2", "Irgendwann"),
          ],
        },
      },
    );
    expect(root.querySelectorAll(".taskchip")).toHaveLength(0);
  });

  it("marks an overdue task and keeps it on today", async () => {
    const { root, texts } = await mount(
      { ...dayView, persons: [{ name: "Anna", tasks: "todo.anna" }] },
      { todos: { "todo.anna": [task("t1", "Längst fällig", "2026-09-08")] } },
    );
    expect(texts(".taskchip.overdue").join(" ")).toContain("Längst fällig");
    expect(root.querySelectorAll(".taskchip")).toHaveLength(1);
  });

  it("does not carry an overdue task onto other days of the week", async () => {
    const { root } = await mount(
      { ...dayView, persons: [{ name: "Anna", tasks: "todo.anna" }] },
      {
        todos: { "todo.anna": [task("t1", "Längst fällig", "2026-09-08")] },
        now: "2026-09-12T09:00:00",
      },
    );
    // the 12th is today now, so the overdue task moves along with today
    expect(root.querySelectorAll(".taskchip")).toHaveLength(1);
  });

  it("hides the tasks of a person who is switched off", async () => {
    const { el, root } = await mount(
      { ...dayView, persons: [{ name: "Anna", tasks: "todo.anna" }] },
      { todos: { "todo.anna": [task("t1", "Müll rausbringen", "2026-09-11")] } },
    );
    expect(root.querySelectorAll(".taskchip")).toHaveLength(1);
    (root.querySelector(".phead") as HTMLElement).click();
    await vi.advanceTimersByTimeAsync(0);
    await (el as unknown as { updateComplete: Promise<unknown> }).updateComplete;
    expect(root.querySelectorAll(".taskchip")).toHaveLength(0);
  });

  it("lists due tasks in the agenda as well", async () => {
    const { texts } = await mount(
      { view: "agenda", views: ["agenda"], persons: [{ name: "Anna", tasks: "todo.anna" }] },
      { todos: { "todo.anna": [task("t1", "Müll rausbringen", "2026-09-11")] } },
    );
    expect(texts(".agenda-row.task").join(" ")).toContain("Müll rausbringen");
  });

  it("lists an overdue task once, on today, not also on the day it was due", async () => {
    const { texts } = await mount(
      { view: "agenda", views: ["agenda"], persons: [{ name: "Anna", tasks: "todo.anna" }] },
      {
        todos: { "todo.anna": [task("t1", "Längst fällig", "2026-09-08")] },
        now: "2026-09-11T10:20:00",
      },
    );
    expect(texts(".agenda-row.task").filter((t) => t.includes("Längst fällig"))).toHaveLength(1);
  });

  it("survives a list that cannot be read", async () => {
    const el = document.createElement("family-board-card") as HTMLElement & {
      setConfig(c: unknown): void;
      hass: unknown;
      updateComplete: Promise<unknown>;
    };
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-09-11T10:20:00"));
    el.setConfig({
      type: "custom:family-board-card",
      view: "day",
      views: ["day"],
      persons: [{ name: "Anna", tasks: "todo.kaputt" }],
    });
    el.hass = {
      locale: { language: "de" },
      states: { "todo.kaputt": { state: "1", last_changed: "x", attributes: {} } },
      callApi: async () => [],
      callWS: async () => {
        throw new Error("not supported");
      },
    };
    document.body.appendChild(el);
    mounted.push(el);
    for (let i = 0; i < 8; i++) {
      await vi.advanceTimersByTimeAsync(0);
      await el.updateComplete;
    }
    expect((el.shadowRoot as ShadowRoot).textContent).toContain("Familienplan");
  });
});

describe("checking tasks off (task_check) and the overdue counter", () => {
  const task = (uid: string, summary: string, due: string) => ({
    uid,
    summary,
    status: "needs_action",
    due,
  });
  const base: Partial<FamilyBoardConfig> = {
    view: "day",
    views: ["day", "agenda"],
    start_hour: 7,
    end_hour: 20,
    persons: [{ name: "Ben", tasks: "todo.ben" }],
  };
  const todos = {
    "todo.ben": [
      task("t1", "Zimmer aufräumen", "2026-09-10"),
      task("t2", "Hausaufgaben", "2026-09-11"),
    ],
  };
  const settle = async (el: { updateComplete: Promise<unknown> }) => {
    for (let i = 0; i < 4; i++) {
      await vi.advanceTimersByTimeAsync(0);
      await el.updateComplete;
    }
  };

  it("shows no to-dos at all and asks for no list when switched off", async () => {
    const { root, wsCalls, texts } = await mount(
      { ...base, views: ["day", "tasks"], task_check: true, show_overdue: true, show_tasks: false },
      { todos },
    );
    expect(root.querySelectorAll(".taskchip, .taskadd, .overdue-pill")).toHaveLength(0);
    expect(wsCalls.filter((c) => c.type === "todo/item/list")).toHaveLength(0);
    expect(texts(".switch button")).not.toContain("Aufgaben");
  });

  it("keeps the old chip (opens the item, no box) unless switched on", async () => {
    const { root } = await mount(base, { todos });
    expect(root.querySelectorAll(".taskchip")).toHaveLength(2);
    expect(root.querySelector(".taskbox.check")).toBeNull();
    expect(root.querySelector(".overdue-pill")).toBeNull();
  });

  it("checks a task off in its list, hides it at once and offers undo", async () => {
    const { el, root, serviceCalls } = await mount({ ...base, task_check: true }, { todos });
    const boxes = root.querySelectorAll<HTMLButtonElement>(".taskbox.check");
    expect(boxes).toHaveLength(2);
    expect(boxes[0].getAttribute("aria-label")).toBe("Abhaken: Zimmer aufräumen");
    boxes[0].click();
    await settle(el);
    expect(serviceCalls).toContainEqual({
      domain: "todo",
      service: "update_item",
      data: { entity_id: "todo.ben", item: "t1", status: "completed" },
    });
    expect(root.querySelectorAll(".taskchip")).toHaveLength(1);
    expect(root.querySelector(".toast")?.textContent).toContain("Erledigt: Zimmer aufräumen");
    (root.querySelector(".toastbtn") as HTMLButtonElement).click();
    await settle(el);
    expect(serviceCalls[serviceCalls.length - 1]).toEqual({
      domain: "todo",
      service: "update_item",
      data: { entity_id: "todo.ben", item: "t1", status: "needs_action" },
    });
    expect(root.querySelectorAll(".taskchip")).toHaveLength(2);
  });

  it("gives haptic feedback in the app: success when done, failure when refused", async () => {
    const { el, root } = await mount({ ...base, task_check: true }, { todos });
    const felt: string[] = [];
    window.addEventListener("haptic", (e) => felt.push((e as CustomEvent).detail));
    root.querySelector<HTMLButtonElement>(".taskbox.check")!.click();
    await settle(el);
    (el as unknown as { hass: { callService: () => Promise<void> } }).hass.callService =
      async () => {
        throw new Error("nope");
      };
    root.querySelector<HTMLButtonElement>(".taskbox.check")!.click();
    await settle(el);
    expect(felt).toEqual(["success", "failure"]);
  });

  it("brings the task back when Home Assistant refuses", async () => {
    const { el, root } = await mount({ ...base, task_check: true }, { todos });
    (el as unknown as { hass: { callService: () => Promise<void> } }).hass.callService =
      async () => {
        throw new Error("nope");
      };
    root.querySelector<HTMLButtonElement>(".taskbox.check")!.click();
    await settle(el);
    expect(root.querySelectorAll(".taskchip")).toHaveLength(2);
    expect(root.querySelector(".toast")?.textContent).toBe("Speichern fehlgeschlagen.");
  });

  it("opens the item from the text, without checking it off", async () => {
    const { el, root, serviceCalls } = await mount({ ...base, task_check: true }, { todos });
    const opened: string[] = [];
    el.addEventListener("hass-more-info", (e) => opened.push((e as CustomEvent).detail.entityId));
    root.querySelector<HTMLButtonElement>(".taskopen")!.click();
    await settle(el);
    expect(opened).toEqual(["todo.ben"]);
    expect(serviceCalls).toHaveLength(0);
  });

  it("has a box in the agenda too", async () => {
    const { el, root, serviceCalls } = await mount(
      { ...base, view: "agenda", task_check: true },
      { todos },
    );
    root.querySelector<HTMLButtonElement>(".agenda-row.task .taskbox.check")!.click();
    await settle(el);
    expect(serviceCalls[0]?.data.status).toBe("completed");
  });

  const dueList = {
    "todo.ben": {
      state: "2",
      last_changed: "2026-09-11T06:00:00+00:00",
      attributes: { friendly_name: "ben", supported_features: 16 + 1 },
    },
  };

  it("adds a task for the person and the day shown, into a list that keeps due dates", async () => {
    const { el, root, serviceCalls } = await mount(
      { ...base, task_check: true },
      { todos, stateObjs: dueList },
    );
    root.querySelector<HTMLButtonElement>(".taskadd")!.click();
    await settle(el);
    const input = root.querySelector<HTMLInputElement>(".taskform input")!;
    expect(input.getAttribute("aria-label")).toBe("Aufgabe: Ben");
    input.value = "Flöte üben";
    input.dispatchEvent(new Event("input"));
    root
      .querySelector<HTMLFormElement>(".taskform")!
      .dispatchEvent(new Event("submit", { cancelable: true }));
    await settle(el);
    expect(serviceCalls).toContainEqual({
      domain: "todo",
      service: "add_item",
      data: { entity_id: "todo.ben", item: "Flöte üben", due_date: "2026-09-11" },
    });
    expect(root.querySelector(".taskform")).toBeNull();
  });

  it("offers no adder for a list without due dates, or when checking off is off", async () => {
    const plain = await mount({ ...base, task_check: true }, { todos });
    expect(plain.root.querySelector(".taskadd")).toBeNull();
    const off = await mount(base, { todos, stateObjs: dueList });
    expect(off.root.querySelector(".taskadd")).toBeNull();
  });

  it("puts the auto_icons emoji in front of a task", async () => {
    const { texts } = await mount(
      { ...base, task_check: true, auto_icons: true, icon_patterns: ["aufräumen => 🧸"] },
      { todos },
    );
    expect(texts(".taskchip").join(" ")).toContain("🧸 Zimmer aufräumen");
  });

  it("counts overdue tasks next to the title and drops the count when they are done", async () => {
    const { el, root } = await mount({ ...base, task_check: true, show_overdue: true }, { todos });
    expect(root.querySelector(".overdue-pill")?.textContent?.trim()).toBe("1 überfällig");
    root.querySelector<HTMLButtonElement>(".taskchip.overdue .taskbox.check")!.click();
    await settle(el);
    expect(root.querySelector(".overdue-pill")).toBeNull();
  });
});

describe("meal plan (meal_calendars, shopping_list)", () => {
  const meal = {
    uid: "m1",
    summary: "Linsensuppe",
    description: "Für kalte Tage.\nZutaten:\nLinsen\nKarotten\nWürstchen",
    start: { date: "2026-09-11" },
    end: { date: "2026-09-12" },
  };
  const cfg: Partial<FamilyBoardConfig> = {
    view: "day",
    views: ["day"],
    start_hour: 7,
    end_hour: 20,
    persons: [{ name: "Anna" }],
    meal_calendars: "calendar.essen",
    shopping_list: "todo.einkauf",
  };
  const opts = {
    calendars: { "calendar.essen": [meal] },
    todos: { "todo.einkauf": [{ uid: "k", summary: "karotten", status: "needs_action" }] },
  };
  const settle = async (el: { updateComplete: Promise<unknown> }) => {
    for (let i = 0; i < 4; i++) {
      await vi.advanceTimersByTimeAsync(0);
      await el.updateComplete;
    }
  };

  it("shows the meal as a button with the cutlery icon", async () => {
    const { root } = await mount(cfg, opts);
    const chip = root.querySelector("button.famchip.meal");
    expect(chip?.textContent).toContain("Linsensuppe");
    expect((chip?.querySelector("ha-icon") as unknown as { icon: string }).icon).toBe(
      "mdi:silverware-fork-knife",
    );
  });

  it("lists the ingredients and puts only the missing ones on the list", async () => {
    const m = await mount(cfg, opts);
    m.root.querySelector<HTMLButtonElement>("button.famchip.meal")!.click();
    await settle(m.el as unknown as { updateComplete: Promise<unknown> });
    expect(m.texts(".mealing li")).toEqual(["Linsen", "Karotten ✓", "Würstchen"]);
    expect(m.root.querySelector(".mealtext")?.textContent).toBe("Für kalte Tage.");
    const shop = m.root.querySelector<HTMLButtonElement>(".mealshop")!;
    expect(shop.textContent?.replace(/\s+/g, " ").trim()).toBe("🛒 2 auf einkauf setzen");
    shop.click();
    await settle(m.el as unknown as { updateComplete: Promise<unknown> });
    expect(m.serviceCalls.map((c) => c.data.item)).toEqual(["Linsen", "Würstchen"]);
    expect(m.serviceCalls.every((c) => c.data.entity_id === "todo.einkauf")).toBe(true);
    expect(m.root.querySelector(".mealmenu")).toBeNull();
  });

  it("gets the ingredients from Mealie when the description has none", async () => {
    const mealie = { ...meal, description: "Ein herzhafter Eintopf." };
    const m = await mount(
      { ...cfg, mealie_entry: "01MEALIE" },
      { ...opts, calendars: { "calendar.essen": [mealie] } },
    );
    const el = m.el as unknown as {
      hass: { callWS: (msg: Record<string, unknown>) => Promise<unknown> };
      updateComplete: Promise<unknown>;
    };
    const asked: Array<Record<string, unknown>> = [];
    const orig = el.hass.callWS;
    el.hass.callWS = async (msg) => {
      if (msg.type === "call_service" && msg.domain === "mealie") {
        asked.push(msg);
        return msg.service === "get_mealplan"
          ? {
              response: {
                mealplan: [
                  { mealplan_date: "2026-09-11", recipe: { recipe_id: "r1", name: "Linsensuppe" } },
                ],
              },
            }
          : {
              response: {
                recipe: {
                  ingredients: [
                    { food: { name: "Linsen" }, display: "500 g Linsen" },
                    { food: { name: "Karotten" }, display: "2 Karotten" },
                  ],
                },
              },
            };
      }
      return orig(msg);
    };
    m.root.querySelector<HTMLButtonElement>("button.famchip.meal")!.click();
    await settle(el);
    expect(asked.map((a) => [a.service, a.service_data])).toEqual([
      [
        "get_mealplan",
        { config_entry_id: "01MEALIE", start_date: "2026-09-11", end_date: "2026-09-11" },
      ],
      ["get_recipe", { config_entry_id: "01MEALIE", recipe_id: "r1" }],
    ]);
    expect(m.texts(".mealing li")).toEqual(["Linsen", "Karotten ✓"]);
    expect(m.root.querySelector(".mealtext")?.textContent).toBe("Ein herzhafter Eintopf.");
  });

  it("offers no shopping button without a list", async () => {
    const m = await mount({ ...cfg, shopping_list: undefined }, opts);
    m.root.querySelector<HTMLButtonElement>("button.famchip.meal")!.click();
    await settle(m.el as unknown as { updateComplete: Promise<unknown> });
    expect(m.root.querySelector(".mealshop")).toBeNull();
    expect(m.root.querySelectorAll(".mealing li")).toHaveLength(3);
  });
});

describe("dates from a letter (ai_import)", () => {
  const persons = [
    { name: "Mia", calendar: "calendar.mia" },
    { name: "Ben", calendar: "calendar.ben" },
  ];
  const cfg: Partial<FamilyBoardConfig> = {
    persons,
    view: "day",
    views: ["day"],
    start_hour: 7,
    end_hour: 20,
    ai_import: "ai_task.openai",
  };
  const opts = {
    calendars: { "calendar.mia": [], "calendar.ben": [] },
    writable: ["calendar.mia", "calendar.ben"],
  };
  const settle = async (el: { updateComplete: Promise<unknown> }) => {
    for (let i = 0; i < 4; i++) {
      await vi.advanceTimersByTimeAsync(0);
      await el.updateComplete;
    }
  };
  const answer =
    '[{"title":"Wandertag","date":"2026-10-14","person":"Ben"},' +
    '{"title":"Elternabend","date":"2026-09-22","start":"19:30","end":"21:00"}]';

  it("has no button without the option or without a writable calendar", async () => {
    expect(
      (await mount({ ...cfg, ai_import: undefined }, opts)).root.querySelector(".importbtn"),
    ).toBeNull();
    expect(
      (await mount(cfg, { calendars: opts.calendars })).root.querySelector(".importbtn"),
    ).toBeNull();
  });

  it("asks the AI task, shows what it found and saves only what is ticked", async () => {
    const m = await mount(cfg, opts);
    const el = m.el as unknown as {
      hass: { callWS: (msg: Record<string, unknown>) => Promise<unknown> };
      updateComplete: Promise<unknown>;
    };
    const asked: Array<Record<string, unknown>> = [];
    const orig = el.hass.callWS;
    el.hass.callWS = async (msg) => {
      if (msg.type === "call_service" && msg.domain === "ai_task") {
        asked.push(msg);
        return { response: { data: answer } };
      }
      return orig(msg);
    };
    m.root.querySelector<HTMLButtonElement>(".importbtn")!.click();
    await settle(el);
    const ta = m.root.querySelector<HTMLTextAreaElement>(".imptext")!;
    ta.value = "Liebe Eltern, am 14.10. ist Wandertag …";
    ta.dispatchEvent(new Event("input"));
    await settle(el);
    m.root.querySelector<HTMLButtonElement>(".impgo")!.click();
    await settle(el);
    expect(asked).toHaveLength(1);
    expect(asked[0].return_response).toBe(true);
    const data = asked[0].service_data as Record<string, string>;
    expect(data.entity_id).toBe("ai_task.openai");
    expect(data.instructions).toContain("Mia, Ben");
    expect(data.instructions).toContain("Wandertag");
    // sorted by date; Ben's comes with Ben, the other one goes to the first person
    expect(m.texts(".impwhat").map((t) => t.split(/(?=Di|Mi|Do)/)[0])).toEqual([
      "Elternabend",
      "Wandertag",
    ]);
    const selects = m.root.querySelectorAll<HTMLSelectElement>(".improw select");
    expect([...selects].map((s) => s.value)).toEqual(["0", "1"]);
    // untick the first one
    const box = m.root.querySelector<HTMLInputElement>(".improw input")!;
    box.checked = false;
    box.dispatchEvent(new Event("change"));
    await settle(el);
    m.root.querySelector<HTMLButtonElement>(".impgo")!.click();
    await settle(el);
    const creates = m.wsCalls.filter((c) => c.type === "calendar/event/create");
    expect(creates).toEqual([
      {
        type: "calendar/event/create",
        entity_id: "calendar.ben",
        event: { summary: "Wandertag", dtstart: "2026-10-14", dtend: "2026-10-15" },
      },
    ]);
    expect(m.root.querySelector(".toast")?.textContent).toContain("1 Termine gespeichert");
  });

  it("lets an administrator send a photo of the letter, and removes it again afterwards", async () => {
    const m = await mount(cfg, opts);
    const el = m.el as unknown as {
      hass: Record<string, unknown> & {
        callWS: (msg: Record<string, unknown>) => Promise<unknown>;
      };
      updateComplete: Promise<unknown>;
    };
    const orig = el.hass.callWS;
    const asked: Array<Record<string, unknown>> = [];
    const uploads: FormData[] = [];
    el.hass = {
      ...el.hass,
      user: { is_admin: true },
      fetchWithAuth: async (_path: string, init: { body: FormData }) => {
        uploads.push(init.body);
        return {
          ok: true,
          json: async () => ({ media_content_id: "media-source://media_source/local/brief.jpg" }),
        };
      },
      callWS: async (msg: Record<string, unknown>) => {
        if (msg.type === "call_service" || msg.type === "media_source/local_source/remove") {
          asked.push(msg);
          return { response: { data: answer } };
        }
        return orig(msg);
      },
    };
    await settle(el);
    m.root.querySelector<HTMLButtonElement>(".importbtn")!.click();
    await settle(el);
    const input = m.root.querySelector<HTMLInputElement>(".impfile input")!;
    const photo = new File(["x"], "brief.jpg", { type: "image/jpeg" });
    Object.defineProperty(input, "files", { value: [photo] });
    input.dispatchEvent(new Event("change"));
    await settle(el);
    m.root.querySelector<HTMLButtonElement>(".impgo")!.click();
    await settle(el);
    expect(uploads[0].get("media_content_id")).toBe("media-source://media_source/local/.");
    const call = asked.find((a) => a.type === "call_service")!;
    expect((call.service_data as Record<string, unknown>).attachments).toEqual([
      {
        media_content_id: "media-source://media_source/local/brief.jpg",
        media_content_type: "image/jpeg",
      },
    ]);
    expect(asked.some((a) => a.type === "media_source/local_source/remove")).toBe(true);
    expect(m.root.querySelectorAll(".improw")).toHaveLength(2);
  });

  it("offers no photo to users who are not administrators", async () => {
    const m = await mount(cfg, opts);
    m.root.querySelector<HTMLButtonElement>(".importbtn")!.click();
    await settle(m.el as unknown as { updateComplete: Promise<unknown> });
    expect(m.root.querySelector(".impfile")).toBeNull();
  });

  it("says so when the AI fails", async () => {
    const m = await mount(cfg, opts);
    const el = m.el as unknown as {
      hass: { callWS: (msg: Record<string, unknown>) => Promise<unknown> };
      updateComplete: Promise<unknown>;
    };
    el.hass.callWS = async () => {
      throw new Error("no AI task entity");
    };
    m.root.querySelector<HTMLButtonElement>(".importbtn")!.click();
    await settle(el);
    const ta = m.root.querySelector<HTMLTextAreaElement>(".imptext")!;
    ta.value = "Text";
    ta.dispatchEvent(new Event("input"));
    await settle(el);
    m.root.querySelector<HTMLButtonElement>(".impgo")!.click();
    await settle(el);
    expect(m.root.querySelector(".imperr")?.textContent).toContain("no AI task entity");
  });
});

describe("quick add (quick_add)", () => {
  const persons = [
    { name: "Mia", calendar: "calendar.mia" },
    { name: "Ben", calendar: "calendar.ben" },
  ];
  const cfg: Partial<FamilyBoardConfig> = {
    persons,
    view: "day",
    views: ["day"],
    start_hour: 7,
    end_hour: 20,
    quick_add: true,
  };
  const opts = {
    calendars: { "calendar.mia": [], "calendar.ben": [] },
    writable: ["calendar.mia", "calendar.ben"],
  };
  const settle = async (el: { updateComplete: Promise<unknown> }) => {
    for (let i = 0; i < 4; i++) {
      await vi.advanceTimersByTimeAsync(0);
      await el.updateComplete;
    }
  };
  const type = async (m: Awaited<ReturnType<typeof mount>>, text: string) => {
    (m.root.querySelector(".quickbtn") as HTMLButtonElement).click();
    await settle(m.el as unknown as { updateComplete: Promise<unknown> });
    const input = m.root.querySelector<HTMLInputElement>(".quickbar input")!;
    input.value = text;
    input.dispatchEvent(new Event("input"));
    await settle(m.el as unknown as { updateComplete: Promise<unknown> });
  };

  it("has no button without the option or without a writable calendar", async () => {
    const off = await mount({ ...cfg, quick_add: false }, opts);
    expect(off.root.querySelector(".quickbtn")).toBeNull();
    const ro = await mount(cfg, { calendars: opts.calendars });
    expect(ro.root.querySelector(".quickbtn")).toBeNull();
  });

  it("previews what it understood while typing", async () => {
    const m = await mount(cfg, opts);
    await type(m, "Ben Fußball Samstag 11 Uhr");
    expect(m.root.querySelector(".quickpreview")?.textContent).toBe(
      "Ben · Sa., 12. Sept. · 11:00 · Fußball",
    );
  });

  it("opens the new-event dialog filled in, and saves into that person's calendar", async () => {
    const m = await mount(cfg, opts);
    await type(m, "Ben Training jeden Dienstag 18 Uhr");
    m.root
      .querySelector<HTMLFormElement>(".quickbar")!
      .dispatchEvent(new Event("submit", { cancelable: true }));
    await settle(m.el as unknown as { updateComplete: Promise<unknown> });
    expect(m.root.querySelector(".quickbar")).toBeNull();
    expect(m.root.querySelector<HTMLInputElement>(".dialog input[type=text]")!.value).toBe(
      "Training",
    );
    m.root.querySelector<HTMLButtonElement>(".dialog button.primary")!.click();
    await vi.advanceTimersByTimeAsync(0);
    const create = m.wsCalls.find((c) => c.type === "calendar/event/create") as {
      entity_id: string;
      event: Record<string, string>;
    };
    expect(create.entity_id).toBe("calendar.ben");
    expect(create.event.summary).toBe("Training");
    expect(create.event.rrule).toBe("FREQ=WEEKLY");
    expect(new Date(create.event.dtstart).getDay()).toBe(2);
    expect(new Date(create.event.dtstart).getHours()).toBe(18);
  });

  it("keeps the name in the title when that person has no writable calendar", async () => {
    const m = await mount(cfg, { ...opts, writable: ["calendar.mia"] });
    await type(m, "Ben Fußball Samstag 11 Uhr");
    expect(m.root.querySelector(".quickpreview")?.textContent).toBe(
      "Mia · Sa., 12. Sept. · 11:00 · Ben Fußball",
    );
  });

  it("makes an all-day event when no time is given", async () => {
    const m = await mount(cfg, opts);
    await type(m, "Mia Ausflug morgen");
    m.root
      .querySelector<HTMLFormElement>(".quickbar")!
      .dispatchEvent(new Event("submit", { cancelable: true }));
    await settle(m.el as unknown as { updateComplete: Promise<unknown> });
    m.root.querySelector<HTMLButtonElement>(".dialog button.primary")!.click();
    await vi.advanceTimersByTimeAsync(0);
    const create = m.wsCalls.find((c) => c.type === "calendar/event/create") as {
      entity_id: string;
      event: Record<string, string>;
    };
    expect(create.entity_id).toBe("calendar.mia");
    expect(create.event.dtstart).toBe("2026-09-12");
  });
});

describe("tasks view (views: tasks)", () => {
  const cfg: Partial<FamilyBoardConfig> = {
    view: "tasks",
    views: ["day", "tasks"],
    persons: [{ name: "Ben", tasks: "todo.ben" }, { name: "Anna" }],
  };
  const todos = {
    "todo.ben": [
      { uid: "a", summary: "Zimmer aufräumen", status: "needs_action", due: "2026-09-09" },
      { uid: "b", summary: "Hausaufgaben", status: "needs_action", due: "2026-09-11" },
      { uid: "c", summary: "Fahrrad", status: "needs_action", due: "2026-09-14" },
      { uid: "d", summary: "Irgendwann", status: "needs_action" },
      { uid: "e", summary: "Erledigt", status: "completed", due: "2026-09-11" },
    ],
  };
  const settle = async (el: { updateComplete: Promise<unknown> }) => {
    for (let i = 0; i < 4; i++) {
      await vi.advanceTimersByTimeAsync(0);
      await el.updateComplete;
    }
  };

  it("is not there unless asked for", async () => {
    const { texts } = await mount({ ...cfg, view: "day", views: undefined }, { todos });
    expect(texts(".switch button")).not.toContain("Aufgaben");
  });

  it("shows a column per person with lists, grouped by due date", async () => {
    const { texts } = await mount(cfg, { todos });
    expect(texts(".tname")).toEqual(["Ben"]);
    expect(texts(".tcount")).toEqual(["4 offen"]);
    expect(texts(".tglabel")).toEqual(["Überfällig", "Heute", "Demnächst", "Ohne Datum"]);
    expect(texts(".titem .tasktext")).toEqual([
      "Zimmer aufräumen",
      "Hausaufgaben",
      "Fahrrad",
      "Irgendwann",
    ]);
  });

  it("checks off with undo and adds a task", async () => {
    const m = await mount(cfg, { todos });
    m.root.querySelector<HTMLButtonElement>(".titem .taskbox.check")!.click();
    await settle(m.el as unknown as { updateComplete: Promise<unknown> });
    expect(m.serviceCalls[0].data).toEqual({
      entity_id: "todo.ben",
      item: "a",
      status: "completed",
    });
    expect(m.texts(".tglabel")).not.toContain("Überfällig");
    const input = m.root.querySelector<HTMLInputElement>(".tcol .listform input")!;
    input.value = "Müll";
    input.dispatchEvent(new Event("input"));
    m.root
      .querySelector<HTMLFormElement>(".tcol .listform")!
      .dispatchEvent(new Event("submit", { cancelable: true }));
    await settle(m.el as unknown as { updateComplete: Promise<unknown> });
    // the list keeps no due dates here, so the task goes in without one
    expect(m.serviceCalls[m.serviceCalls.length - 1]).toEqual({
      domain: "todo",
      service: "add_item",
      data: { entity_id: "todo.ben", item: "Müll" },
    });
  });

  it("says how to start when nobody has a list", async () => {
    const { text } = await mount({ ...cfg, persons: [{ name: "Anna" }] }, { todos });
    expect(text()).toContain("Noch keine Aufgabenlisten");
  });
});

describe("lists side by side (lists)", () => {
  const cfg: Partial<FamilyBoardConfig> = {
    view: "day",
    views: ["day", "week"],
    start_hour: 7,
    end_hour: 20,
    persons: [{ name: "Anna" }],
    lists: ["todo.einkauf", "todo.haushalt"],
  };
  const todos = {
    "todo.einkauf": [
      { uid: "m", summary: "Milch", status: "needs_action" },
      { uid: "b", summary: "Brot", status: "completed" },
    ],
    "todo.haushalt": [{ uid: "g", summary: "Glühbirne Flur", status: "needs_action" }],
  };
  const settle = async (el: { updateComplete: Promise<unknown> }) => {
    for (let i = 0; i < 4; i++) {
      await vi.advanceTimersByTimeAsync(0);
      await el.updateComplete;
    }
  };

  it("shows each list with its open items only", async () => {
    const { texts } = await mount(cfg, { todos });
    expect(texts(".listname")).toEqual(["einkauf", "haushalt"]);
    expect(texts(".listtext")).toEqual(["Milch", "Glühbirne Flur"]);
  });

  it("checks an item off with undo and adds a new one", async () => {
    const { el, root, serviceCalls, texts } = await mount(cfg, { todos });
    root.querySelector<HTMLButtonElement>(".listitem .taskbox.check")!.click();
    await settle(el);
    expect(serviceCalls[0]).toEqual({
      domain: "todo",
      service: "update_item",
      data: { entity_id: "todo.einkauf", item: "m", status: "completed" },
    });
    expect(texts(".listtext")).toEqual(["Glühbirne Flur"]);
    expect(root.querySelector(".toastbtn")).not.toBeNull();
    const input = root.querySelector<HTMLInputElement>(".listform input")!;
    input.value = "Äpfel";
    input.dispatchEvent(new Event("input"));
    root
      .querySelector<HTMLFormElement>(".listform")!
      .dispatchEvent(new Event("submit", { cancelable: true }));
    await settle(el);
    expect(serviceCalls).toContainEqual({
      domain: "todo",
      service: "add_item",
      data: { entity_id: "todo.einkauf", item: "Äpfel" },
    });
  });

  it("stays away from the week view and from boards without the option", async () => {
    const week = await mount({ ...cfg, view: "week" }, { todos });
    expect(week.root.querySelector(".lists")).toBeNull();
    const none = await mount({ ...cfg, lists: undefined }, { todos });
    expect(none.root.querySelector(".lists")).toBeNull();
    expect(none.wsCalls.filter((c) => c.type === "todo/item/list")).toHaveLength(0);
  });
});

describe("people who are not here (present_*)", () => {
  const base: Partial<FamilyBoardConfig> = {
    view: "day",
    views: ["day", "week"],
    start_hour: 7,
    end_hour: 20,
  };
  const offHeads = (root: ShadowRoot) =>
    [...root.querySelectorAll(".phead")].map((h) => h.classList.contains("off"));

  it("folds a column away while its entity says 'not here', and back when it says 'here'", async () => {
    const m = await mount(
      {
        ...base,
        persons: [{ name: "Anna" }, { name: "Mia", present_entity: "input_boolean.mia_hier" }],
      },
      { states: { "input_boolean.mia_hier": "off" } },
    );
    expect(offHeads(m.root)).toEqual([false, true]);
    const el = m.el as unknown as {
      hass: { states: Record<string, unknown> };
      updateComplete: Promise<unknown>;
    };
    el.hass = {
      ...el.hass,
      states: { ...el.hass.states, "input_boolean.mia_hier": { state: "on", attributes: {} } },
    };
    await vi.advanceTimersByTimeAsync(0);
    await el.updateComplete;
    expect(offHeads(m.root)).toEqual([false, false]);
  });

  it("follows a week rhythm and lets a tap bring the column back", async () => {
    // 2026-09-11 is in the week of Monday 7 Sept; Mia is here in the weeks of 14 and 28 Sept
    const m = await mount({
      ...base,
      persons: [{ name: "Anna" }, { name: "Mia", present_from: "2026-09-14", present_every: 2 }],
    });
    expect(offHeads(m.root)).toEqual([false, true]);
    (m.root.querySelectorAll(".phead")[1] as HTMLElement).click();
    await vi.advanceTimersByTimeAsync(0);
    await (m.el as unknown as { updateComplete: Promise<unknown> }).updateComplete;
    expect(offHeads(m.root)).toEqual([false, false]);
  });

  it("uses own states for the entity", async () => {
    const m = await mount(
      {
        ...base,
        persons: [{ name: "Mia", present_entity: "input_select.bei", present_state: ["Papa"] }],
      },
      { states: { "input_select.bei": "Mama" } },
    );
    expect(offHeads(m.root)).toEqual([true]);
  });
});

describe("QR code in the event dialog (event_qr)", () => {
  const cfg: Partial<FamilyBoardConfig> = {
    view: "day",
    views: ["day"],
    start_hour: 7,
    end_hour: 20,
    persons: [{ name: "Anna", calendar: "calendar.anna" }],
  };
  const opts = {
    calendars: { "calendar.anna": [ev("Zahnarzt", "10:00", "11:00", { location: "Hauptstr. 1" })] },
  };
  const open = async (m: Awaited<ReturnType<typeof mount>>) => {
    (m.root.querySelector(".event") as HTMLElement).click();
    await vi.advanceTimersByTimeAsync(0);
    await (m.el as unknown as { updateComplete: Promise<unknown> }).updateComplete;
  };

  it("is not offered unless asked for", async () => {
    const m = await mount(cfg, opts);
    await open(m);
    expect(m.root.querySelector(".dlg-qr")).toBeNull();
  });

  it("shows the event as a QR code, and the way there when it has a place", async () => {
    const m = await mount({ ...cfg, event_qr: true }, opts);
    await open(m);
    const btns = m.root.querySelectorAll<HTMLButtonElement>(".qrbtns button");
    expect([...btns].map((b) => b.textContent?.trim())).toEqual([
      "📱 Aufs Handy",
      "🧭 Weg dorthin",
    ]);
    expect(m.root.querySelector(".qrcode")).toBeNull();
    btns[0].click();
    await (m.el as unknown as { updateComplete: Promise<unknown> }).updateComplete;
    const svg = m.root.querySelector(".qrcode")!;
    expect(svg.getAttribute("aria-label")).toBe("Aufs Handy");
    expect(svg.querySelector("path")!.getAttribute("d")!.length).toBeGreaterThan(100);
    btns[1].click();
    await (m.el as unknown as { updateComplete: Promise<unknown> }).updateComplete;
    expect(m.root.querySelector(".qrcode")!.getAttribute("aria-label")).toBe("Weg dorthin");
  });
});

describe("own background picture (background_image)", () => {
  const base: Partial<FamilyBoardConfig> = {
    view: "day",
    views: ["day"],
    persons: [{ name: "Anna" }],
  };
  const card = (root: ShadowRoot) => root.querySelector("ha-card") as HTMLElement;

  it("is not there unless asked for", async () => {
    const { root } = await mount(base);
    expect(card(root).classList.contains("hasbg")).toBe(false);
  });

  it("uses a /local/ picture as it is, with the dimming", async () => {
    const { root } = await mount({
      ...base,
      background_image: "/local/wand.jpg",
      background_dim: 60,
    });
    expect(card(root).classList.contains("hasbg")).toBe(true);
    expect(card(root).getAttribute("style")).toBe(
      '--fb-bg-image:url("/local/wand.jpg");--fb-bg-dim:60%',
    );
  });

  it("resolves a picture from the media folder", async () => {
    const { root, wsCalls } = await mount({
      ...base,
      background_image: "media-source://media_source/local/fotos/garten.jpg",
    });
    expect(wsCalls.find((c) => c.type === "media_source/resolve_media")?.media_content_id).toBe(
      "media-source://media_source/local/fotos/garten.jpg",
    );
    expect(card(root).getAttribute("style")).toContain('url("/media/local/garten.jpg?authSig=x")');
    expect(card(root).getAttribute("style")).toContain("--fb-bg-dim:70%");
  });

  it("cannot break out of the CSS with a quote in the address", async () => {
    const { root } = await mount({ ...base, background_image: '/local/a");color:red;("' });
    expect(card(root).getAttribute("style")).not.toContain('a");');
  });
});

describe("simple mode (simple)", () => {
  const cfg: Partial<FamilyBoardConfig> = {
    view: "week",
    views: ["now", "day", "week", "month", "tasks"],
    start_hour: 7,
    end_hour: 20,
    simple: true,
    show_search: true,
    quick_add: true,
    persons: [{ name: "Ben", calendar: "calendar.ben", tasks: "todo.ben" }],
  };
  const opts = {
    calendars: { "calendar.ben": [ev("Fußball", "10:00", "11:00")] },
    writable: ["calendar.ben"],
    todos: {
      "todo.ben": [
        { uid: "a", summary: "Zähne putzen", status: "needs_action", due: "2026-09-11" },
      ],
    },
  };

  it("keeps to the calm views and starts on one of them", async () => {
    const { texts, el } = await mount(cfg, opts);
    expect(texts(".switch button")).toEqual(["Jetzt", "Tag", "Aufgaben"]);
    expect(el.hasAttribute("simple")).toBe(true);
  });

  it("lets nobody edit, but everyone tick off, with icons", async () => {
    const m = await mount({ ...cfg, view: "day" }, opts);
    const el = m.el as unknown as {
      hass: Record<string, unknown>;
      updateComplete: Promise<unknown>;
    };
    el.hass = { ...el.hass, user: { is_admin: true } };
    await vi.advanceTimersByTimeAsync(0);
    await el.updateComplete;
    expect(m.root.querySelector(".event.draggable")).toBeNull();
    expect(m.root.querySelector(".searchbtn, .quickbtn")).toBeNull();
    expect(m.root.querySelector(".taskbox.check")).not.toBeNull();
    expect(m.texts(".taskchip").join(" ")).toContain("🦷 Zähne putzen");
  });

  it("draws short events as a one-line strip so the big title is not cut", async () => {
    const m = await mount(
      { ...cfg, view: "day" },
      { calendars: { "calendar.ben": [ev("Pause", "10:00", "10:20")] } },
    );
    expect(m.root.querySelector(".event")?.classList.contains("slim")).toBe(true);
  });

  it("can still turn icons and ticking off down", async () => {
    const m = await mount({ ...cfg, view: "day", auto_icons: false, task_check: false }, opts);
    expect(m.root.querySelector(".taskbox.check")).toBeNull();
    expect(m.texts(".taskchip").join(" ")).not.toContain("🦷");
  });
});

describe("lock: only admins change things", () => {
  const cfg: Partial<FamilyBoardConfig> = {
    view: "day",
    views: ["day"],
    start_hour: 7,
    end_hour: 20,
    task_check: true,
    persons: [{ name: "Anna", calendar: "calendar.anna", tasks: "todo.anna" }],
  };
  const opts = {
    calendars: { "calendar.anna": [ev("Arzt", "10:00", "11:00")] },
    writable: ["calendar.anna"],
    todos: {
      "todo.anna": [{ uid: "t1", summary: "Müll", status: "needs_action", due: "2026-09-11" }],
    },
  };
  const asUser = async (m: Awaited<ReturnType<typeof mount>>, isAdmin: boolean) => {
    const el = m.el as unknown as {
      hass: Record<string, unknown>;
      updateComplete: Promise<unknown>;
    };
    el.hass = { ...el.hass, user: { is_admin: isAdmin } };
    await vi.advanceTimersByTimeAsync(0);
    await el.updateComplete;
  };

  it("changes nothing without the option", async () => {
    const m = await mount(cfg, opts);
    expect(m.root.querySelector(".event.draggable")).not.toBeNull();
  });

  it("makes the calendar read-only for a non-admin, but keeps checking off", async () => {
    const m = await mount({ ...cfg, lock: true }, opts);
    await asUser(m, false);
    expect(m.root.querySelector(".event.draggable")).toBeNull();
    expect(m.root.querySelector(".taskbox.check")).not.toBeNull();
  });

  it("leaves an admin all rights", async () => {
    const m = await mount({ ...cfg, lock: true }, opts);
    await asUser(m, true);
    expect(m.root.querySelector(".event.draggable")).not.toBeNull();
  });
});

describe("people", () => {
  it("collapses a person on a header click and brings them back", async () => {
    const calendars = { "calendar.anna": [ev("Sport", "10:00", "11:00")] };
    const { el, root, texts } = await mount(
      {
        persons: [{ name: "Anna", calendar: "calendar.anna" }],
        view: "day",
        views: ["day"],
        start_hour: 7,
        end_hour: 20,
        background_hours: 0,
      },
      { calendars },
    );
    const settle = async () => {
      await vi.advanceTimersByTimeAsync(0);
      await (el as unknown as { updateComplete: Promise<unknown> }).updateComplete;
    };
    expect(texts(".event").join(" ")).toContain("Sport");
    (root.querySelector(".phead") as HTMLElement).click();
    await settle();
    expect(texts(".event").join(" ")).not.toContain("Sport");
    (root.querySelector(".phead") as HTMLElement).click();
    await settle();
    expect(texts(".event").join(" ")).toContain("Sport");
  });

  it("starts a person collapsed when hidden is set", async () => {
    const calendars = { "calendar.anna": [ev("Sport", "10:00", "11:00")] };
    const { texts } = await mount(
      {
        persons: [{ name: "Anna", calendar: "calendar.anna", hidden: true }],
        view: "day",
        views: ["day"],
        start_hour: 7,
        end_hour: 20,
      },
      { calendars },
    );
    expect(texts(".event").join(" ")).not.toContain("Sport");
  });
});

describe("all-day events", () => {
  it("lands in the all-day row, not in the time grid", async () => {
    const calendars = { "calendar.anna": [allDay("Ferien")] };
    const { root, texts } = await mount(
      {
        persons: [{ name: "Anna", calendar: "calendar.anna" }],
        view: "day",
        views: ["day"],
        start_hour: 7,
        end_hour: 20,
      },
      { calendars },
    );
    expect(root.querySelector(".allday-row")?.textContent ?? "").toContain("Ferien");
    expect(texts(".event").join(" ")).not.toContain("Ferien");
  });
});

describe("weather", () => {
  const forecast = [
    { datetime: "2026-09-11T10:00:00+00:00", condition: "rainy", temperature: 17.6, templow: 9.2 },
    { datetime: "2026-09-12T10:00:00+00:00", condition: "sunny", temperature: 21, templow: 11 },
  ];
  const base = {
    persons: [{ name: "Anna", calendar: "calendar.anna" }],
    weather_entity: "weather.forecast_home",
    start_hour: 7,
    end_hour: 20,
  };

  it("shows high and low in the day header", async () => {
    const { texts } = await mount({ ...base, view: "day" }, { forecast });
    expect(texts(".dayhead .wx")).toEqual(["18° / 9°"]);
  });

  it("shows the high next to each weekday in the week view", async () => {
    const { all } = await mount({ ...base, view: "week" }, { forecast });
    const chips = all(".wday .wx.short");
    expect(chips.map((c) => (c.textContent ?? "").trim())).toEqual(["18°", "21°"]);
    // the tooltip still carries the full forecast
    expect(chips[0].getAttribute("title")).toBe("rainy · 18° / 9°");
  });

  it("shows only the symbol in month cells", async () => {
    const { all } = await mount({ ...base, view: "month" }, { forecast });
    const chips = all(".mcell .wx.icon");
    expect(chips).toHaveLength(2);
    expect((chips[0].textContent ?? "").trim()).toBe("");
    expect(chips[0].querySelector("ha-icon")?.getAttribute("icon")).toBe("mdi:weather-rainy");
  });

  it("leaves out the low when the provider does not send one", async () => {
    const { texts } = await mount(
      { ...base, view: "day" },
      {
        forecast: [{ datetime: "2026-09-11T10:00:00+00:00", condition: "sunny", temperature: 20 }],
      },
    );
    expect(texts(".dayhead .wx")).toEqual(["20°"]);
  });

  it("shows no weather when show_weather is off", async () => {
    const { all, wsCalls } = await mount(
      { ...base, view: "week", show_weather: false },
      { forecast },
    );
    expect(all(".wx")).toHaveLength(0);
    expect(wsCalls.some((m) => m.service === "get_forecasts")).toBe(false);
  });
});

describe("now view", () => {
  const persons = [
    { name: "Anna", calendar: "calendar.anna" },
    { name: "Mia", calendar: "calendar.mia" },
    { name: "Leon", calendar: "calendar.leon" },
  ];
  const calendars = {
    "calendar.anna": [ev("Büro", "09:00", "17:00"), ev("Abholen", "17:30", "18:00")],
    "calendar.mia": [
      allDay("Projektwoche"),
      ev("Schule", "08:00", "10:00"),
      ev("Schwimmen", "10:45", "11:30"),
    ],
    "calendar.leon": [
      {
        uid: "kita",
        summary: "Kita",
        start: { dateTime: "2026-09-12T08:00:00" },
        end: { dateTime: "2026-09-12T12:00:00" },
      },
    ],
  };

  it("is opt-in: boards without a views list do not get a new tab", async () => {
    const { texts } = await mount({ persons, view: "day" }, { calendars });
    expect(texts(".switch button")).not.toContain("Jetzt");
  });

  it("is switched on by choosing it as the default view", async () => {
    const { root, texts } = await mount({ persons, view: "now" }, { calendars });
    expect(texts(".switch button")[0]).toBe("Jetzt");
    expect(root.querySelector(".now")).not.toBeNull();
  });

  it("shows what everyone is doing now and what comes next", async () => {
    const { texts } = await mount({ persons, view: "now", views: ["now"] }, { calendars });
    const rows = texts(".nrow");
    // Anna: running event with its end time
    expect(rows[0]).toContain("Büro");
    expect(rows[0]).toContain("bis 17:00");
    // more than an hour away: the clock time, not "in 7 h"
    expect(rows[0]).toContain("als Nächstes: Abholen 17:30");
    // Mia: school has ended (10:00), swimming starts in 25 minutes at 10:45
    expect(rows[1]).toContain("frei");
    expect(rows[1]).toMatch(/als Nächstes: Schwimmen in 25 Min/);
    // the all-day event of today is shown as a chip
    expect(texts(".nrow:nth-child(2) .nallday")).toEqual(["Projektwoche"]);
    // Leon: free today, next event tomorrow is named by day and time
    expect(rows[2]).toContain("frei");
    expect(rows[2]).toContain("Morgen 08:00");
  });

  it("shows how far the running event has got", async () => {
    const { root } = await mount({ persons, view: "now", views: ["now"] }, { calendars });
    // 09:00-17:00 at 10:20 -> 80 of 480 minutes
    const bar = root.querySelector(".nrow .nprog");
    expect(bar?.getAttribute("aria-valuenow")).toBe("17");
  });

  it("fetches from today on, so a Sunday night still sees Monday", async () => {
    const { apiPaths } = await mount(
      { persons, view: "now", views: ["now"] },
      { calendars, now: "2026-09-13T21:00:00" },
    );
    // Sunday 13 Sep: the week view would stop at midnight; the now view looks ahead
    const q = new URLSearchParams(apiPaths[0].split("?")[1]);
    expect(new Date(q.get("start") as string).getDate()).toBe(13);
    expect(new Date(q.get("end") as string).getDate()).toBe(21);
  });

  it("hides the focus bar there - the view already is one", async () => {
    const { root } = await mount(
      { persons, view: "now", views: ["now", "day"], show_focus: true },
      { calendars },
    );
    expect(root.querySelector(".focus")).toBeNull();
  });
});

describe("accessibility", () => {
  const persons = [{ name: "Anna", calendar: "calendar.anna" }];
  const calendars = { "calendar.anna": [ev("Abholen", "16:30", "17:00")] };

  it("announces events with title, time and person", async () => {
    const { root } = await mount(
      { persons, view: "day", views: ["day"], start_hour: 7, end_hour: 20 },
      { calendars },
    );
    expect(root.querySelector(".event")?.getAttribute("aria-label")).toBe(
      "Abholen, 16:30–17:00, Anna",
    );
  });

  it("tells whether a person column is shown", async () => {
    const { el, root } = await mount(
      { persons, view: "day", views: ["day"], start_hour: 7, end_hour: 20 },
      { calendars },
    );
    const head = () => root.querySelector(".phead") as HTMLElement;
    expect(head().getAttribute("aria-pressed")).toBe("true");
    head().click();
    await (el as unknown as { updateComplete: Promise<unknown> }).updateComplete;
    expect(head().getAttribute("aria-pressed")).toBe("false");
  });

  it("makes each tab list a single Tab stop, arrows move through it", async () => {
    const { el, root } = await mount({ persons, view: "day" }, { calendars });
    const tabs = () => [...root.querySelectorAll(".switch [role=tab]")] as HTMLElement[];
    expect(tabs().map((t) => t.tabIndex)).toEqual([0, -1, -1, -1, -1]);
    root
      .querySelector(".switch")
      ?.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true }));
    await (el as unknown as { updateComplete: Promise<unknown> }).updateComplete;
    expect(tabs().map((t) => t.tabIndex)).toEqual([-1, 0, -1, -1, -1]);
    expect(tabs()[1].getAttribute("aria-selected")).toBe("true");
  });

  it("reads month cells as a date with their events, not a bare number", async () => {
    const { root } = await mount({ persons, view: "month", views: ["month"] }, { calendars });
    // no aria-label: it would hide the visible text from voice control
    // ("label in name"); the full date is added as screen-reader-only text
    const cells = [...root.querySelectorAll(".mcell")];
    expect(cells.every((c) => !c.hasAttribute("aria-label"))).toBe(true);
    const name = (c: Element) => (c.textContent ?? "").replace(/\s+/g, " ").trim();
    expect(cells.map(name)).toContain("Freitag, 11. September: 11 Abholen");
  });

  it("keeps the visible weekday in its name and adds the date", async () => {
    const { root } = await mount({ persons, view: "week", views: ["week"] }, { calendars });
    const day = root.querySelectorAll(".wday")[4];
    expect(day.hasAttribute("aria-label")).toBe(false);
    expect((day.textContent ?? "").replace(/\s+/g, " ").trim()).toBe("Freitag, 11. September: Fr");
  });

  it("reads month events hidden behind +N at the end", async () => {
    const many = {
      "calendar.anna": ["A", "B", "C", "D", "E"].map((t, i) =>
        ev(t, `0${i + 1}:00`, `0${i + 1}:30`),
      ),
    };
    const { root } = await mount({ persons, view: "month", views: ["month"] }, { calendars: many });
    const cell = [...root.querySelectorAll(".mcell")].find((c) =>
      c.textContent?.includes("Freitag, 11. September"),
    );
    expect(cell?.querySelector(".mmore")?.textContent).toBe("+2");
    expect(cell?.querySelector(".mmore + .sr")?.textContent).toBe("D, E");
  });
});

describe("family calendars", () => {
  const persons = [
    { name: "Anna", calendar: "calendar.anna" },
    { name: "Mia", calendar: "calendar.mia" },
  ];
  const calendars = {
    "calendar.anna": [ev("Büro", "09:00", "17:00")],
    "calendar.mia": [ev("Schule", "08:00", "13:00")],
    "calendar.muell": [allDay("Gelbe Tonne")],
    "calendar.ferien": [allDay("Herbstferien", "2026-09-10", "2026-09-15")],
    "calendar.familie": [ev("Elternabend", "09:30", "10:30")],
  };
  const base = {
    persons,
    family_calendars: ["calendar.muell", "calendar.ferien", "calendar.familie"],
    start_hour: 7,
    end_hour: 20,
  };

  it("shows family events as a band above the people, with the time for timed ones", async () => {
    const { texts, root } = await mount({ ...base, view: "day", views: ["day"] }, { calendars });
    // chronological: the holidays started the day before
    expect(texts(".famband .famchip")).toEqual([
      "Herbstferien",
      "Gelbe Tonne",
      "09:30 Elternabend",
    ]);
    // they belong to nobody: no person column shows them
    const columns = [...root.querySelectorAll(".board .event, .board .band")].map(
      (n) => n.textContent ?? "",
    );
    expect(columns.join(" ")).not.toMatch(/Tonne|Elternabend/);
  });

  it("never counts them as a double booking or for the focus bar", async () => {
    // Anna is free at 10:20 - a leaked family event would be "now" for her
    const { root, texts } = await mount(
      { ...base, view: "day", views: ["day"], show_alerts: true, show_focus: true },
      { calendars: { ...calendars, "calendar.anna": [] } },
    );
    const alerts = [...root.querySelectorAll(".alert")].map((n) => n.textContent ?? "").join(" ");
    expect(alerts).not.toContain("Elternabend");
    expect(texts(".focus").join(" ")).not.toContain("Elternabend");
  });

  it("puts them under each weekday in the week, multi-day ones on every day", async () => {
    const { all } = await mount({ ...base, view: "week", views: ["week"] }, { calendars });
    const perDay = all(".wday").map((d) =>
      [...d.querySelectorAll(".famchip .famtext")].map((c) => c.textContent),
    );
    // Mon 7 .. Sun 13: holidays from Thu 10 on, bin and parents' evening on Fri 11
    expect(perDay[2]).toEqual([]);
    expect(perDay[3]).toEqual(["Herbstferien"]);
    expect(perDay[4]).toEqual(["Herbstferien", "Gelbe Tonne", "Elternabend"]);
    expect(perDay[6]).toEqual(["Herbstferien"]);
  });

  it("shows them in month cells and reads them out", async () => {
    const { root } = await mount({ ...base, view: "month", views: ["month"] }, { calendars });
    const cell = [...root.querySelectorAll(".mcell")].find((c) =>
      c.textContent?.includes("Freitag, 11. September"),
    );
    expect((cell?.textContent ?? "").replace(/\s+/g, " ").trim()).toBe(
      "Freitag, 11. September: 11 Herbstferien Gelbe Tonne 09:30 Elternabend Schule Büro",
    );
    expect(cell?.querySelectorAll(".famchip")).toHaveLength(3);
  });

  it("lists a day in the agenda even when only the family has something", async () => {
    const { texts } = await mount(
      { ...base, view: "agenda", views: ["agenda"] },
      { calendars: { ...calendars, "calendar.anna": [], "calendar.mia": [] } },
    );
    // Thu 10 has nothing but the start of the holidays
    expect(texts(".agenda-date").some((t) => t.startsWith("Gestern"))).toBe(true);
  });

  it("shows today's family events in the now view", async () => {
    const { texts } = await mount({ ...base, view: "now", views: ["now"] }, { calendars });
    expect(texts(".now .famband .famtext")).toEqual(["Herbstferien", "Gelbe Tonne", "Elternabend"]);
  });

  it("stays out of the way when not configured", async () => {
    const { root, apiPaths } = await mount(
      { persons, view: "day", views: ["day"], start_hour: 7, end_hour: 20 },
      { calendars },
    );
    expect(root.querySelector(".famband")).toBeNull();
    expect(apiPaths.some((p) => p.includes("calendar.muell"))).toBe(false);
  });
});

describe("auto icons", () => {
  it("gives a nap the nap icon, even when its German name starts like lunch", async () => {
    const calendars = {
      "calendar.leon": [ev("Mittagessen", "11:30", "12:15"), ev("Mittagsschlaf", "12:15", "14:00")],
    };
    const { texts } = await mount(
      {
        persons: [{ name: "Leon", calendar: "calendar.leon" }],
        view: "agenda",
        views: ["agenda"],
        auto_icons: true,
      },
      { calendars },
    );
    expect(texts(".agenda-title")).toEqual(["🍽️ Mittagessen", "😴 Mittagsschlaf"]);
  });
});

describe("new recurring events", () => {
  type Card = HTMLElement & {
    _openCreate(idx: number, day: number, startMin?: number): void;
    updateComplete: Promise<unknown>;
  };
  const persons = [{ name: "Mia", calendar: "calendar.mia" }];

  async function openDialog(now = "2026-09-11T10:20:00", day = 4) {
    const m = await mount(
      { persons, view: "day", views: ["day"], start_hour: 7, end_hour: 20 },
      { calendars: { "calendar.mia": [] }, writable: ["calendar.mia"], now },
    );
    const el = m.el as unknown as Card;
    el._openCreate(0, day, 16 * 60);
    await el.updateComplete;
    const q = <T extends Element>(sel: string) => m.root.querySelector(sel) as T;
    return { ...m, el, q };
  }

  it("saves a weekly series with its last day", async () => {
    const { el, q, wsCalls } = await openDialog();
    const select = q<HTMLSelectElement>(".dialog select");
    select.value = "WEEKLY";
    select.dispatchEvent(new Event("change"));
    await el.updateComplete;
    const until = q<HTMLInputElement>('.dialog input[type="date"]');
    until.value = "2026-12-18";
    until.dispatchEvent(new Event("input"));
    q<HTMLInputElement>(".dialog input[type=text]").value = "Fußball";
    q<HTMLInputElement>(".dialog input[type=text]").dispatchEvent(new Event("input"));
    await el.updateComplete;
    q<HTMLButtonElement>(".dialog button.primary").click();
    await vi.advanceTimersByTimeAsync(0);
    const create = wsCalls.find((c) => c.type === "calendar/event/create") as {
      event: Record<string, string>;
    };
    // 18 Dec, end of the day in Berlin (CET) = 22:59:59 UTC
    expect(create.event.rrule).toBe("FREQ=WEEKLY;UNTIL=20261218T225959Z");
    expect(create.event.summary).toBe("Fußball");
  });

  it("offers every second week and saves it as a weekly rule with interval 2", async () => {
    const { el, q, wsCalls } = await openDialog();
    const select = q<HTMLSelectElement>(".dialog select");
    const opt = [...select.options].find((o) => o.value === "BIWEEKLY");
    expect(opt?.textContent?.trim()).toBe("Alle 2 Wochen");
    select.value = "BIWEEKLY";
    select.dispatchEvent(new Event("change"));
    q<HTMLInputElement>(".dialog input[type=text]").value = "Müll";
    q<HTMLInputElement>(".dialog input[type=text]").dispatchEvent(new Event("input"));
    await el.updateComplete;
    q<HTMLButtonElement>(".dialog button.primary").click();
    await vi.advanceTimersByTimeAsync(0);
    const create = wsCalls.find((c) => c.type === "calendar/event/create") as {
      event: Record<string, string>;
    };
    expect(create.event.rrule).toBe("FREQ=WEEKLY;INTERVAL=2");
  });

  it("creates a single event when repeat stays on never", async () => {
    const { el, q, wsCalls } = await openDialog();
    q<HTMLButtonElement>(".dialog button.primary").click();
    await vi.advanceTimersByTimeAsync(0);
    await el.updateComplete;
    const create = wsCalls.find((c) => c.type === "calendar/event/create") as {
      event: Record<string, string>;
    };
    expect(create.event.rrule).toBeUndefined();
  });

  it("refuses a series that would end before it starts", async () => {
    const { el, q, wsCalls, text } = await openDialog();
    const select = q<HTMLSelectElement>(".dialog select");
    select.value = "DAILY";
    select.dispatchEvent(new Event("change"));
    await el.updateComplete;
    const until = q<HTMLInputElement>('.dialog input[type="date"]');
    until.value = "2026-09-01";
    until.dispatchEvent(new Event("input"));
    await el.updateComplete;
    q<HTMLButtonElement>(".dialog button.primary").click();
    await el.updateComplete;
    expect(wsCalls.some((c) => c.type === "calendar/event/create")).toBe(false);
    expect(text()).toContain("Die Serie kann nicht vor ihrem Beginn enden.");
  });

  it("proposes the clicked wall-clock time even on the day the clocks go back", async () => {
    // Sunday 25 Oct 2026: 25 hours long; the 16:00 slot must stay 16:00
    const { q } = await openDialog("2026-10-25T10:00:00", 6);
    const start = q<HTMLInputElement>('.dialog input[type="datetime-local"]');
    expect(start.value).toBe("2026-10-25T16:00");
  });
});

describe("swipe to page", () => {
  type Card = HTMLElement & {
    _day: number;
    _weekOffset: number;
    _monthOffset: number;
    updateComplete: Promise<unknown>;
  };
  const persons = [{ name: "Anna", calendar: "calendar.anna" }];
  const calendars = { "calendar.anna": [ev("Büro", "09:00", "17:00")] };

  /**
   * A touch gesture from (x0, y0) to (x1, y1) on the given element; `between`
   * runs while the finger is down (e.g. the browser scrolling something).
   */
  function swipe(
    target: Element,
    x0: number,
    y0: number,
    x1: number,
    y1: number,
    between?: () => void,
  ) {
    const touch = (type: string, x: number, y: number, down: boolean) => {
      const ev = new Event(type, { bubbles: true, composed: true });
      const point = { clientX: x, clientY: y };
      Object.defineProperty(ev, "touches", { value: down ? [point] : [] });
      Object.defineProperty(ev, "changedTouches", { value: [point] });
      target.dispatchEvent(ev);
    };
    touch("touchstart", x0, y0, true);
    between?.();
    touch("touchend", x1, y1, false);
  }

  async function board(extra: Partial<FamilyBoardConfig> = {}) {
    const m = await mount(
      {
        persons,
        view: "day",
        views: ["day", "week", "month"],
        start_hour: 7,
        end_hour: 20,
        swipe: true,
        ...extra,
      },
      { calendars },
    );
    return { ...m, el: m.el as unknown as Card };
  }

  it("pages to the next and previous day in the day view", async () => {
    const { el, root } = await board();
    expect(el._day).toBe(4); // Friday 11 Sep
    swipe(root.querySelector(".col") as Element, 300, 200, 150, 210);
    expect(el._day).toBe(5);
    swipe(root.querySelector(".col") as Element, 150, 200, 300, 190);
    expect(el._day).toBe(4);
  });

  it("skips hidden weekend days into the next week", async () => {
    const { el, root } = await board({ show_weekends: false });
    swipe(root.querySelector(".col") as Element, 300, 200, 150, 200);
    expect([el._weekOffset, el._day]).toEqual([1, 0]); // Monday of next week
  });

  it("pages weeks in the week view and months in the month view", async () => {
    const { el, root } = await board({ view: "week" });
    swipe(root.querySelector(".wcell") as Element, 150, 200, 300, 200);
    expect(el._weekOffset).toBe(-1);
    const m = await board({ view: "month" });
    swipe(m.root.querySelector(".monthgrid") as Element, 300, 200, 100, 200);
    expect(m.el._monthOffset).toBe(1);
  });

  it("does nothing when switched off, for scrolls, taps or a drag on an event", async () => {
    const off = await board({ swipe: false });
    swipe(off.root.querySelector(".col") as Element, 300, 200, 150, 200);
    expect(off.el._day).toBe(4);

    const { el, root } = await board();
    const col = root.querySelector(".col") as Element;
    swipe(col, 300, 200, 200, 500); // 100 px sideways, 300 down: a scroll
    swipe(col, 300, 200, 270, 200); // too short: a tap
    const scroller = root.querySelector(".board") as HTMLElement;
    swipe(col, 300, 200, 100, 200, () => (scroller.scrollLeft = 120)); // the browser scrolled
    expect(el._day).toBe(4);
  });

  it("leaves dragging an event alone, but pages over events that only open on tap", async () => {
    // read-only calendar: the event only opens on tap, so a swipe over it pages
    const ro = await board();
    swipe(ro.root.querySelector(".event, .band") as Element, 300, 200, 100, 200);
    expect(ro.el._day).toBe(5);
    // writable calendar: the event is draggable, the gesture belongs to it
    const m = await mount(
      { persons, view: "day", views: ["day"], start_hour: 7, end_hour: 20, swipe: true },
      {
        calendars: { "calendar.anna": [ev("Arzt", "10:00", "11:00")] },
        writable: ["calendar.anna"],
      },
    );
    const el = m.el as unknown as Card;
    swipe(m.root.querySelector(".event.draggable") as Element, 300, 200, 100, 200);
    expect(el._day).toBe(4);
  });
});

describe("rolling week (first_day: today)", () => {
  const persons = [{ name: "Anna", calendar: "calendar.anna" }];
  const calendars = {
    "calendar.anna": [
      ev("Büro", "09:00", "17:00"),
      {
        uid: "mo",
        summary: "Zahnarzt",
        start: { dateTime: "2026-09-14T10:00:00" },
        end: { dateTime: "2026-09-14T11:00:00" },
      },
    ],
  };
  const name = (n: Element) => (n.textContent ?? "").replace(/\s+/g, " ").trim();

  it("starts the week view today and reaches into next week", async () => {
    const { all, text, apiPaths } = await mount(
      { persons, view: "week", views: ["week"], first_day: "today" },
      { calendars },
    );
    expect(name(all(".wday")[0])).toMatch(/^Freitag, 11\. September/);
    expect(name(all(".wday")[6])).toMatch(/^Donnerstag, 17\. September/);
    // Monday the 14th belongs to next calendar week, but is in the rolling one
    expect(text()).toContain("Zahnarzt");
    const q = new URLSearchParams(apiPaths[0].split("?")[1]);
    expect(new Date(q.get("start") as string).getDate()).toBe(11);
    expect(new Date(q.get("end") as string).getDate()).toBe(18);
  });

  it("shows the date under the weekday only with week_dates", async () => {
    const off = await mount({ persons, view: "week", views: ["week"] }, { calendars });
    expect(off.all(".wday .wdname")).toHaveLength(0);
    const on = await mount(
      { persons, view: "week", views: ["week"], first_day: "today", week_dates: true },
      { calendars },
    );
    const days = on.all(".wday .wdname");
    expect(days).toHaveLength(7);
    expect(days[0].querySelector("b")?.textContent).toBe("Fr");
    expect(days[0].querySelector("small")?.textContent).toBe("11.9.");
    // the rolling week crosses into next week: Thursday is the 17th
    expect(days[6].querySelector("small")?.textContent).toBe("17.9.");
  });

  it("puts today first in the day tabs", async () => {
    const { texts } = await mount(
      { persons, view: "day", views: ["day"], first_day: "today", start_hour: 7, end_hour: 20 },
      { calendars },
    );
    expect(texts(".tabs [role=tab]")).toEqual(["Fr", "Sa", "So", "Mo", "Di", "Mi", "Do"]);
    expect(texts(".tabs [aria-selected=true]")).toEqual(["Fr"]);
  });

  it("keeps the month grid on Monday columns", async () => {
    const { texts } = await mount(
      { persons, view: "month", views: ["month"], first_day: "today" },
      { calendars },
    );
    expect(texts(".mhcell")[0]).toBe("Mo");
  });
});

describe("countdowns (now view)", () => {
  const at = (summary: string, day: string, extra: Record<string, unknown> = {}) => ({
    uid: `${summary}-${day}`,
    summary,
    start: { date: day },
    end: { date: day },
    ...extra,
  });
  const calendars = {
    "calendar.anna": [
      ev("Büro", "09:00", "17:00"),
      at("Urlaub Ostsee", "2026-09-23"),
      at("Urlaub Harz", "2026-09-01"), // already over
      at("Zahnarzt", "2026-09-15"), // no keyword
      at("Urlaub geheim", "2026-09-20"), // hidden by hide_patterns
    ],
    "calendar.familie": [at("Geburtstag Oma", "2026-09-12")],
  };
  const base = {
    persons: [{ name: "Anna", calendar: "calendar.anna" }],
    family_calendars: ["calendar.familie"],
    countdowns: ["urlaub", "geburtstag"],
    hide_patterns: ["geheim"],
  };

  it("shows coming matching events with the days left, soonest first", async () => {
    const { texts } = await mount({ ...base, view: "now", views: ["now"] }, { calendars });
    expect(texts(".cdchip")).toEqual(["🎂Geburtstag Oma morgen", "🏖️Urlaub Ostsee in 12 Tagen"]);
  });

  it("looks ahead countdown_days with a request of its own", async () => {
    const { apiPaths } = await mount(
      { ...base, view: "now", views: ["now"], countdown_days: 30 },
      { calendars },
    );
    const long = apiPaths
      .map((p) => new URLSearchParams(p.split("?")[1]))
      .filter((q) => new Date(q.get("end") as string).getMonth() === 9); // reaches October
    expect(long.length).toBeGreaterThan(0);
    expect(new Date(long[0].get("end") as string).getDate()).toBe(12); // 11 Sep + 31 days
  });

  it("costs nothing outside the now view or without keywords", async () => {
    const day = await mount(
      { ...base, view: "day", views: ["day", "now"], start_hour: 7, end_hour: 20 },
      { calendars },
    );
    expect(day.root.querySelector(".cdchip")).toBeNull();
    const plain = await mount(
      { persons: base.persons, view: "now", views: ["now"] },
      { calendars },
    );
    expect(plain.root.querySelector(".cdband")).toBeNull();
    expect(day.apiPaths.concat(plain.apiPaths).every((p) => !p.includes("2026-10"))).toBe(true);
  });
});

describe("night screen", () => {
  const persons = [{ name: "Anna", calendar: "calendar.anna" }];
  const calendars = {
    "calendar.anna": [
      {
        uid: "fr",
        summary: "Frühdienst",
        start: { dateTime: "2026-09-14T06:00:00" }, // Monday: next week
        end: { dateTime: "2026-09-14T14:00:00" },
      },
    ],
  };
  const base = {
    persons,
    view: "day" as const,
    views: ["day" as const, "week" as const],
    start_hour: 7,
    end_hour: 20,
    night_start: "21:00",
    night_end: "06:30",
  };

  it("shows the calm night screen in the night hours, whatever the view", async () => {
    // Sunday night in the day view: the week ends at midnight, the night screen
    // still has to find Monday's early shift
    const { el, root, text, apiPaths } = await mount(base, {
      calendars,
      now: "2026-09-13T23:00:00",
    });
    // asked from today on, past the end of the week
    const q = new URLSearchParams(apiPaths[apiPaths.length - 1].split("?")[1]);
    expect(new Date(q.get("start") as string).getDate()).toBe(13);
    expect(new Date(q.get("end") as string).getDate()).toBe(21);
    expect(el.hasAttribute("night")).toBe(true);
    expect(root.querySelector(".nightcard .now")).not.toBeNull();
    expect(root.querySelector(".switch")).toBeNull();
    // what comes first tomorrow
    expect(text()).toContain("Frühdienst");
    expect(text()).toContain("Morgen 06:00");
  });

  it("also after midnight, and not during the day", async () => {
    const late = await mount(base, { calendars, now: "2026-09-12T02:00:00" });
    expect(late.el.hasAttribute("night")).toBe(true);
    const day = await mount(base, { calendars, now: "2026-09-11T10:20:00" });
    expect(day.el.hasAttribute("night")).toBe(false);
    expect(day.root.querySelector(".switch")).not.toBeNull();
  });

  it("wakes on a touch and falls asleep again after a while", async () => {
    const { el, root } = await mount(base, { calendars, now: "2026-09-11T23:00:00" });
    const card = el as unknown as { updateComplete: Promise<unknown> };
    el.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true }));
    await card.updateComplete;
    expect(el.hasAttribute("night")).toBe(false);
    expect(root.querySelector(".board")).not.toBeNull();
    await vi.advanceTimersByTimeAsync(3 * 60000); // the minute tick re-checks
    await card.updateComplete;
    expect(el.hasAttribute("night")).toBe(true);
  });

  it("wakes while a motion sensor reports movement, and sleeps again after it stops", async () => {
    const { el } = await mount(
      { ...base, night_wake_entity: "binary_sensor.flur" },
      { calendars, now: "2026-09-11T23:00:00", states: { "binary_sensor.flur": "off" } },
    );
    const card = el as unknown as {
      hass: { states: Record<string, { state: string }> };
      updateComplete: Promise<unknown>;
    };
    const motion = async (state: string) => {
      card.hass = {
        ...card.hass,
        states: { ...card.hass.states, "binary_sensor.flur": { state } },
      };
      await card.updateComplete;
    };
    expect(el.hasAttribute("night")).toBe(true);
    await motion("on");
    expect(el.hasAttribute("night")).toBe(false);
    await vi.advanceTimersByTimeAsync(5 * 60000); // still moving: stays awake
    await card.updateComplete;
    expect(el.hasAttribute("night")).toBe(false);
    await motion("off");
    expect(el.hasAttribute("night")).toBe(false); // a short while longer, like a touch
    await vi.advanceTimersByTimeAsync(3 * 60000);
    await card.updateComplete;
    expect(el.hasAttribute("night")).toBe(true);
  });

  it("ignores motion during the day", async () => {
    const { el, root } = await mount(
      { ...base, night_wake_entity: ["binary_sensor.flur"] },
      { calendars, now: "2026-09-11T10:20:00", states: { "binary_sensor.flur": "on" } },
    );
    expect(el.hasAttribute("night")).toBe(false);
    expect(root.querySelector(".switch")).not.toBeNull();
  });

  it("stays off without both times", async () => {
    const { el } = await mount(
      { ...base, night_end: undefined },
      { calendars, now: "2026-09-11T23:00:00" },
    );
    expect(el.hasAttribute("night")).toBe(false);
  });
});

describe("live updates and instant display", () => {
  const persons = [{ name: "Anna", calendar: "calendar.anna" }];
  const calendars = { "calendar.anna": [ev("Büro", "09:00", "17:00")] };
  const base = { persons, view: "agenda" as const, views: ["agenda" as const] };

  it("subscribes to the shown range and takes pushed changes at once", async () => {
    const { subs, text, el } = await mount(base, { calendars, live: "new" });
    expect(subs).toHaveLength(1);
    expect(subs[0].msg).toMatchObject({
      type: "calendar/event/subscribe",
      entity_id: "calendar.anna",
    });
    expect(new Date(subs[0].msg.start as string).getDate()).toBe(7); // Monday of the week
    // someone adds an appointment on the phone; HA pushes the new list
    subs[0].push([
      {
        summary: "Büro",
        start: "2026-09-11T09:00:00+02:00",
        end: "2026-09-11T17:00:00+02:00",
        all_day: false,
      },
      {
        summary: "Zahnarzt",
        start: "2026-09-11T15:00:00+02:00",
        end: "2026-09-11T16:00:00+02:00",
        all_day: false,
      },
    ]);
    await (el as unknown as { updateComplete: Promise<unknown> }).updateComplete;
    expect(text()).toContain("Zahnarzt");
    expect(text()).toContain("15:00");
  });

  it("keeps the board when a push says the calendar could not be read", async () => {
    const { subs, text, el } = await mount(base, { calendars, live: "new" });
    subs[0].push(null);
    await (el as unknown as { updateComplete: Promise<unknown> }).updateComplete;
    expect(text()).toContain("Büro");
  });

  it("works as before on a Home Assistant without live updates", async () => {
    const { text, subs } = await mount(base, { calendars, live: "old" });
    expect(subs).toHaveLength(0);
    expect(text()).toContain("Büro");
  });

  it("unsubscribes when the board leaves the screen, and when the range changes", async () => {
    const { subs, el, root } = await mount(base, { calendars, live: "new" });
    (root.querySelectorAll("button.nav")[1] as HTMLButtonElement).click(); // next week
    for (let i = 0; i < 4; i++) {
      await vi.advanceTimersByTimeAsync(0);
      await (el as unknown as { updateComplete: Promise<unknown> }).updateComplete;
    }
    expect(subs[0].unsubscribed).toBe(true);
    expect(subs).toHaveLength(2);
    el.remove();
    expect(subs[1].unsubscribed).toBe(true);
  });

  it("shows the last known events at once while the fresh answer is on its way", async () => {
    await mount(base, { calendars }); // a first visit fills the cache
    mounted.splice(0).forEach((n) => n.remove());
    const { text } = await mount(base, { calendars, slowApi: true });
    expect(text()).toContain("Büro");
  });

  it("keeps a cache per board, so two boards on one dashboard both start instantly", async () => {
    const ben = { ...base, persons: [{ name: "Ben", calendar: "calendar.ben" }] };
    const both = { ...calendars, "calendar.ben": [ev("Training", "18:00", "19:30")] };
    await mount(base, { calendars: both });
    await mount(ben, { calendars: both });
    mounted.splice(0).forEach((n) => n.remove());
    const { text } = await mount(base, { calendars: both, slowApi: true });
    expect(text()).toContain("Büro");
  });

  it("does not show cached events of another board", async () => {
    await mount(base, { calendars });
    mounted.splice(0).forEach((n) => n.remove());
    const other = { ...base, persons: [{ name: "Ben", calendar: "calendar.ben" }] };
    const { text } = await mount(other, { calendars: { "calendar.ben": [] }, slowApi: true });
    expect(text()).not.toContain("Büro");
  });
});

describe("still at home (late_warning)", () => {
  const persons = [
    { name: "Anna", person: "person.anna", calendar: "calendar.anna" },
    { name: "Ben", person: "person.ben", calendar: "calendar.ben" },
  ];
  const calendars = {
    "calendar.anna": [ev("Zahnarzt", "10:30", "11:00", { location: "Praxis Dr. Meier" })],
    "calendar.ben": [ev("Training", "10:35", "12:00", { location: "Sporthalle" })],
  };
  const states = { "person.anna": "home", "person.ben": "not_home" };
  const base = {
    persons,
    late_warning: 20,
    start_hour: 7,
    end_hour: 20,
  };

  it("warns in the day view for whoever is still home", async () => {
    const { texts } = await mount({ ...base, view: "day", views: ["day"] }, { calendars, states });
    expect(texts(".alert.a-late")).toEqual(["🚪 Anna noch zuhause – Zahnarzt 10:30"]);
  });

  it("puts the warning into the person's row in the now view", async () => {
    const { texts } = await mount({ ...base, view: "now", views: ["now"] }, { calendars, states });
    expect(texts(".nrow .nlate")).toEqual(["🚪 Zahnarzt 10:30 · noch zuhause"]);
  });

  it("shows nothing without the option, or on another day", async () => {
    const off = await mount(
      { ...base, late_warning: 0, view: "day", views: ["day"] },
      { calendars, states },
    );
    expect(off.root.querySelector(".a-late")).toBeNull();
    const { el, root } = await mount(
      { ...base, view: "day", views: ["day"] },
      { calendars, states },
    );
    const card = el as unknown as { _day: number; updateComplete: Promise<unknown> };
    card._day = 5; // Saturday
    await card.updateComplete;
    expect(root.querySelector(".a-late")).toBeNull();
  });
});

describe("rides (driver)", () => {
  const persons = [
    { name: "Anna", calendar: "calendar.anna", driver: true },
    { name: "Ben", calendar: "calendar.ben", driver: true },
    { name: "Mia", calendar: "calendar.mia" },
  ];
  const calendars = {
    "calendar.anna": [ev("Büro", "09:00", "17:00")],
    "calendar.ben": [ev("Homeoffice", "08:00", "12:00")],
    "calendar.mia": [
      ev("Anna: vom Sport abholen", "16:00", "16:30"),
      ev("Zum Training bringen", "17:00", "17:30"),
      ev("Ben: Musikschule abholen", "18:00", "18:30"),
    ],
  };
  const base = { persons, start_hour: 7, end_hour: 20 };

  it("tags rides with their driver, and warns about missing or busy drivers", async () => {
    const { texts, root } = await mount({ ...base, view: "day", views: ["day"] }, { calendars });
    expect(texts(".eride")).toEqual(["🚗 Anna", "🚗 ?", "🚗 Ben"]);
    expect(root.querySelector(".eride.none")?.textContent).toBe("🚗 ?");
    expect(texts(".alert.a-ride")).toEqual([
      "🚗 Anna ist belegt – Anna: vom Sport abholen 16:00",
      "🚗 Mia Zum Training bringen – kein Fahrer 17:00",
    ]);
    const label = root.querySelector(".event[aria-label*='Training']")?.getAttribute("aria-label");
    expect(label).toContain("kein Fahrer");
  });

  it("shows the driver in the agenda", async () => {
    const { texts } = await mount({ ...base, view: "agenda", views: ["agenda"] }, { calendars });
    expect(texts(".agenda-meta .eride")).toEqual(["🚗 Anna", "🚗 ?", "🚗 Ben"]);
  });

  it("does nothing while nobody is marked as a driver", async () => {
    const plain = persons.map(({ driver: _d, ...p }) => p);
    const { root } = await mount(
      { ...base, persons: plain, view: "day", views: ["day"] },
      { calendars },
    );
    expect(root.querySelector(".eride")).toBeNull();
    expect(root.querySelector(".a-ride")).toBeNull();
  });
});

describe("private events", () => {
  const persons = [
    { name: "Anna", calendar: "calendar.anna" },
    { name: "Ben", calendar: "calendar.ben" },
  ];
  const calendars = {
    "calendar.anna": [
      ev("Therapie", "10:00", "11:00", { location: "Praxis Dr. Meier", description: "#privat" }),
      ev("Büro", "12:00", "17:00"),
    ],
    "calendar.ben": [ev("Bewerbungsgespräch", "14:00", "15:00", { location: "Firma X" })],
  };
  const base = {
    persons,
    private_patterns: ["#privat"],
    calendars: { "calendar.ben": { private: true } },
    start_hour: 7,
    end_hour: 20,
  };

  it("shows only “Private” and the time, never title or place", async () => {
    const { text, texts } = await mount(
      { ...base, view: "agenda", views: ["agenda"] },
      { calendars },
    );
    expect(text()).not.toContain("Therapie");
    expect(text()).not.toContain("Praxis");
    expect(text()).not.toContain("Bewerbung");
    expect(text()).not.toContain("Firma X");
    expect(texts(".agenda-title")).toEqual(["🔒 Privat", "Büro", "🔒 Privat"]);
    expect(text()).toContain("10:00–11:00");
  });

  it("opens no dialog and cannot be dragged", async () => {
    const { root, el } = await mount(
      { ...base, view: "day", views: ["day"] },
      { calendars, writable: ["calendar.anna"] },
    );
    const priv = root.querySelector<HTMLElement>(".event[aria-label^='🔒']")!;
    expect(priv.classList.contains("draggable")).toBe(false);
    priv.click();
    await (el as unknown as { updateComplete: Promise<unknown> }).updateComplete;
    expect(root.querySelector(".dialog")).toBeNull();
    root.querySelector<HTMLElement>("[aria-label*='Büro']")!.click();
    await (el as unknown as { updateComplete: Promise<unknown> }).updateComplete;
    expect(root.querySelector(".dialog")).not.toBeNull();
  });

  it("keeps the details out of the browser cache, and stays private when started from it", async () => {
    await mount({ ...base, view: "agenda", views: ["agenda"] }, { calendars });
    const stored = Object.keys(localStorage)
      .map((k) => localStorage.getItem(k))
      .join(" ");
    expect(stored).toContain("Büro");
    expect(stored).not.toContain("Therapie");
    expect(stored).not.toContain("Praxis");
    expect(stored).not.toContain("Bewerbung");
    mounted.splice(0).forEach((n) => n.remove());
    const { texts } = await mount(
      { ...base, view: "agenda", views: ["agenda"] },
      { calendars, slowApi: true },
    );
    expect(texts(".agenda-title")).toEqual(["🔒 Privat", "Büro", "🔒 Privat"]);
  });
});

describe("photo screensaver", () => {
  const persons = [{ name: "Anna", calendar: "calendar.anna" }];
  const calendars = { "calendar.anna": [ev("Zahnarzt", "10:30", "11:00")] };
  const folder = "media-source://media_source/local/fotos";
  const media = [
    { media_content_id: `${folder}/a.jpg`, media_class: "image" },
    { media_content_id: `${folder}/b.jpg`, media_class: "image" },
    { media_content_id: `${folder}/clip.mp4`, media_class: "video" },
    { media_content_id: `${folder}/urlaub`, media_class: "directory" },
  ];
  const base = {
    persons,
    view: "day" as const,
    views: ["day" as const],
    screensaver_media: folder,
    screensaver_after: 5,
    screensaver_interval: 10,
    start_hour: 7,
    end_hour: 20,
  };
  type Card = { updateComplete: Promise<unknown> };
  const settle = async (el: HTMLElement) => {
    for (let i = 0; i < 4; i++) {
      await vi.advanceTimersByTimeAsync(0);
      await (el as unknown as Card).updateComplete;
    }
  };

  it("starts after the idle time, shows photos with a clock, and moves on", async () => {
    const { el, root, wsCalls } = await mount(base, { calendars, media });
    expect(wsCalls.find((m) => m.type === "media_source/browse_media")).toMatchObject({
      media_content_id: folder,
    });
    expect(root.querySelector(".saver")).toBeNull();
    await vi.advanceTimersByTimeAsync(4 * 60000);
    await settle(el);
    expect(root.querySelector(".saver")).toBeNull(); // not yet
    await vi.advanceTimersByTimeAsync(60000);
    await settle(el);
    expect(root.querySelector(".saver")).not.toBeNull();
    expect(root.querySelector(".board")).toBeNull();
    expect(root.querySelector(".savertime")?.textContent).toBe("10:25");
    const first = root.querySelector<HTMLImageElement>(".saverimg")?.getAttribute("src");
    expect(first).toMatch(/^\/media\/local\/[ab]\.jpg\?authSig=x$/);
    await vi.advanceTimersByTimeAsync(10000);
    await settle(el);
    const second = root.querySelector<HTMLImageElement>(".saverimg")?.getAttribute("src");
    expect(second).not.toBe(first);
    // only photos are shown: two photos, so the third turn is the first again
    const resolved = wsCalls
      .filter((m) => m.type === "media_source/resolve_media")
      .map((m) => String(m.media_content_id).split("/").pop());
    expect(resolved.every((id) => id === "a.jpg" || id === "b.jpg")).toBe(true);
  });

  it("a tap brings the board back without opening what lies below", async () => {
    const { el, root } = await mount(base, { calendars, media });
    await vi.advanceTimersByTimeAsync(5 * 60000);
    await settle(el);
    const saver = root.querySelector<HTMLElement>(".saver")!;
    saver.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, composed: true }));
    await settle(el);
    expect(root.querySelector(".saver")).toBeNull();
    // the click of that same tap lands on the board and must be swallowed
    root.querySelector<HTMLElement>("[aria-label*='Zahnarzt']")!.click();
    await settle(el);
    expect(root.querySelector(".dialog")).toBeNull();
    // the next tap works as usual
    root.querySelector<HTMLElement>("[aria-label*='Zahnarzt']")!.click();
    await settle(el);
    expect(root.querySelector(".dialog")).not.toBeNull();
  });

  it("can be ended with the keyboard", async () => {
    const { el, root } = await mount(base, { calendars, media });
    await vi.advanceTimersByTimeAsync(5 * 60000);
    await settle(el);
    root
      .querySelector<HTMLElement>(".saver")!
      .dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
    await settle(el);
    expect(root.querySelector(".saver")).toBeNull();
  });

  it("stays away without photos, and gives way to the night screen", async () => {
    const empty = await mount(base, { calendars, media: [] });
    await vi.advanceTimersByTimeAsync(10 * 60000);
    await settle(empty.el);
    expect(empty.root.querySelector(".saver")).toBeNull();
    mounted.splice(0).forEach((n) => n.remove());
    const night = await mount(
      { ...base, night_start: "21:00", night_end: "06:30" },
      { calendars, media, now: "2026-09-11T23:00:00" },
    );
    await vi.advanceTimersByTimeAsync(10 * 60000);
    await settle(night.el);
    expect(night.root.querySelector(".saver")).toBeNull();
    expect(night.el.hasAttribute("night")).toBe(true);
    // and no photos are fetched behind the night screen
    expect(night.wsCalls.some((m) => m.type === "media_source/resolve_media")).toBe(false);
  });
});

describe("birthdays with age", () => {
  const persons = [{ name: "Anna", calendar: "calendar.anna" }];
  const calendars = {
    "calendar.anna": [
      {
        uid: "oma",
        summary: "Geburtstag Oma (1946)",
        start: { date: "2026-09-11" },
        end: { date: "2026-09-12" },
      },
      ev("Klassentreffen (1996)", "18:00", "22:00"),
    ],
  };
  const base = { persons, start_hour: 7, end_hour: 20 };

  it("shows the age in the agenda and the now view", async () => {
    const ag = await mount(
      { ...base, birthday_age: true, view: "agenda", views: ["agenda"] },
      { calendars },
    );
    expect(ag.texts(".agenda-title")).toEqual([
      "Geburtstag Oma (wird 80)",
      "Klassentreffen (1996)",
    ]);
    const now = await mount(
      { ...base, birthday_age: true, view: "now", views: ["now"] },
      { calendars },
    );
    expect(now.texts(".nallday")).toEqual(["Geburtstag Oma (wird 80)"]);
  });

  it("keeps the real title for editing", async () => {
    const { root, el } = await mount(
      { ...base, birthday_age: true, view: "agenda", views: ["agenda"] },
      { calendars, writable: ["calendar.anna"] },
    );
    root.querySelector<HTMLElement>(".agenda-row")!.click();
    await (el as unknown as { updateComplete: Promise<unknown> }).updateComplete;
    expect(root.querySelector<HTMLInputElement>(".dialog input[type=text]")?.value).toBe(
      "Geburtstag Oma (1946)",
    );
  });

  it("changes nothing while the option is off", async () => {
    const { texts } = await mount({ ...base, view: "agenda", views: ["agenda"] }, { calendars });
    expect(texts(".agenda-title")[0]).toBe("Geburtstag Oma (1946)");
  });
});

describe("companion app: pin board, status, pings, wall messages, ride push", () => {
  type Card = HTMLElement & {
    hass: { states: Record<string, unknown> };
    updateComplete: Promise<unknown>;
  };
  const settle = async (el: HTMLElement) => {
    for (let i = 0; i < 6; i++) {
      await vi.advanceTimersByTimeAsync(0);
      await (el as Card).updateComplete;
    }
  };
  const now = {
    view: "now" as const,
    views: ["now" as const, "day" as const, "timeline" as const],
  };

  it("shows the pin board as notes, ticks one off and adds a new one", async () => {
    const { el, root, texts, serviceCalls } = await mount(
      { persons: [{ name: "Anna", calendar: "calendar.anna" }], pinboard: "todo.pinnwand", ...now },
      {
        calendars: { "calendar.anna": [] },
        todos: {
          "todo.pinnwand": [
            { uid: "p1", summary: "Oma ruft heute Abend an", status: "needs_action" },
            { uid: "p2", summary: "Alt", status: "completed" },
          ],
        },
      },
    );
    expect(texts(".pin .pintext")).toEqual(["Oma ruft heute Abend an"]);
    root.querySelector<HTMLButtonElement>(".pindone")!.click();
    await settle(el);
    expect(serviceCalls[0]).toEqual({
      domain: "todo",
      service: "update_item",
      data: { entity_id: "todo.pinnwand", item: "p1", status: "completed" },
    });
    root.querySelector<HTMLButtonElement>(".pinadd")!.click();
    await settle(el);
    const input = root.querySelector<HTMLInputElement>(".pininput")!;
    input.value = "Schlüssel beim Nachbarn";
    input.dispatchEvent(new Event("input"));
    root.querySelector<HTMLFormElement>(".pinform")!.dispatchEvent(new Event("submit"));
    await settle(el);
    expect(serviceCalls[serviceCalls.length - 1]).toEqual({
      domain: "todo",
      service: "add_item",
      data: { entity_id: "todo.pinnwand", item: "Schlüssel beim Nachbarn" },
    });
  });

  it("says since when someone is where, and when they will be home", async () => {
    const { texts } = await mount(
      {
        persons: [
          { name: "Mia", person: "person.mia", calendar: "calendar.mia" },
          { name: "Ben", person: "person.ben", calendar: "calendar.ben", eta: "sensor.ben_home" },
        ],
        show_presence: true,
        ...now,
      },
      {
        calendars: { "calendar.mia": [], "calendar.ben": [] },
        stateObjs: {
          "person.mia": { state: "Schule", attributes: {}, last_changed: "2026-09-11T07:52:00" },
          "person.ben": { state: "not_home", attributes: {}, last_changed: "2026-09-10T20:00:00" },
          "sensor.ben_home": { state: "12", attributes: { unit_of_measurement: "min" } },
        },
      },
    );
    // yesterday's change says nothing about today
    expect(texts(".nstat")).toEqual(["Schule · seit 07:52", "unterwegs · in 12 Min. zuhause"]);
  });

  it("draws today's places as a strip in the timeline", async () => {
    const at = (h: number, m = 0) => new Date(2026, 8, 11, h, m).getTime() / 1000;
    const { root, wsCalls } = await mount(
      {
        persons: [{ name: "Mia", person: "person.mia", calendar: "calendar.mia" }],
        show_presence: true,
        view: "timeline",
        views: ["timeline"],
        start_hour: 7,
        end_hour: 20,
      },
      {
        calendars: { "calendar.mia": [] },
        stateObjs: {
          "person.mia": { state: "Schule", attributes: {}, last_changed: "2026-09-11T07:52:00" },
        },
        history: {
          "person.mia": [
            { s: "home", lu: at(0) },
            { s: "Schule", lu: at(7, 52) },
          ],
        },
      },
    );
    expect(wsCalls.find((m) => m.type === "history/history_during_period")).toMatchObject({
      entity_ids: ["person.mia"],
      no_attributes: true,
    });
    const spans = [...root.querySelectorAll<HTMLElement>(".tlpresence span")];
    expect(spans.map((s) => s.title)).toEqual(["zuhause 00:00–07:52", "Schule 07:52–10:20"]);
  });

  it("shows 🔕 while the phone is on do-not-disturb and sends quietly – an urgent topic still rings", async () => {
    const { el, root, texts, serviceCalls } = await mount(
      {
        persons: [
          {
            name: "Ben",
            person: "person.ben",
            calendar: "calendar.ben",
            notify: "mobile_app_bens_pixel",
            dnd_entity: "sensor.bens_pixel_do_not_disturb_sensor",
          },
        ],
        ping_topics: ["🍽️ Essen ist fertig", "! 🆘 Bitte sofort melden"],
        ...now,
      },
      {
        calendars: { "calendar.ben": [] },
        services: { notify: { mobile_app_bens_pixel: {} } },
        states: {
          "person.ben": "home",
          "sensor.bens_pixel_do_not_disturb_sensor": "priority_only",
        },
      },
    );
    expect(root.textContent).toContain("🔕 Nicht stören");
    root.querySelector<HTMLButtonElement>(".pingbtn")!.click();
    await settle(el);
    expect(texts(".pingnote")[0]).toContain("Ben hat „Nicht stören“ an");
    expect(texts(".pingtopic")[1]).toBe("🆘 Bitte sofort melden klingelt auch bei „Nicht stören“");
    root.querySelectorAll<HTMLButtonElement>(".pingtopic")[0].click();
    await settle(el);
    expect((serviceCalls[0].data.data as Record<string, unknown>).push).toEqual({
      "interruption-level": "passive",
    });
    root.querySelector<HTMLButtonElement>(".pingbtn")!.click();
    await settle(el);
    root.querySelectorAll<HTMLButtonElement>(".pingtopic")[1].click();
    await settle(el);
    expect((serviceCalls[1].data.data as Record<string, unknown>).channel).toBe("alarm_stream");
  });

  it("sends a ping to the phone found through the person, with answers when it asks", async () => {
    const { el, root, texts, serviceCalls } = await mount(
      {
        persons: [{ name: "Ben", person: "person.ben", calendar: "calendar.ben", notify: "auto" }],
        ...now,
      },
      {
        calendars: { "calendar.ben": [] },
        services: { notify: { mobile_app_bens_pixel: {} } },
        stateObjs: {
          "person.ben": {
            state: "not_home",
            attributes: { device_trackers: ["device_tracker.bens_pixel"] },
            last_changed: "2026-09-11T08:00:00",
          },
        },
      },
    );
    root.querySelector<HTMLButtonElement>(".pingbtn")!.click();
    await settle(el);
    expect(texts(".pingtopic")).toEqual([
      "🍽️ Essen ist fertig",
      "📞 Ruf bitte an",
      "🛒 Bitte einkaufen",
      "🕐 Wann kommst du? (bittet um Antwort)",
    ]);
    root.querySelectorAll<HTMLButtonElement>(".pingtopic")[3].click();
    await settle(el);
    const call = serviceCalls[0];
    expect(call.domain).toBe("notify");
    expect(call.service).toBe("mobile_app_bens_pixel");
    expect(call.data.message).toBe("🕐 Wann kommst du?");
    expect((call.data.data as { actions: unknown[] }).actions).toHaveLength(3);
    expect(root.querySelector(".pingmenu")).toBeNull();
    expect(root.querySelector(".toast")?.textContent).toBe("Gesendet an Ben");
  });

  it("has no ping button without a phone", async () => {
    const { root } = await mount(
      { persons: [{ name: "Ben", calendar: "calendar.ben", notify: "auto" }], ...now },
      { calendars: { "calendar.ben": [] }, services: { notify: { mobile_app_x: {} } } },
    );
    expect(root.querySelector(".pingbtn")).toBeNull();
  });

  it("shows a fresh wall message big, with who wrote it, and hides it on request", async () => {
    const msg = (state: string, changed: string) => ({
      "input_text.wand": { state, attributes: {}, last_changed: changed },
    });
    const persons = [{ name: "Ben", calendar: "calendar.ben" }];
    const fresh = await mount(
      { persons, message_entity: "input_text.wand", ...now },
      {
        calendars: { "calendar.ben": [] },
        stateObjs: msg("Ben: 18:30, Stau", "2026-09-11T10:05:00"),
      },
    );
    expect(fresh.texts(".wallmsg .walltext")).toEqual(["Ben 18:30, Stau 10:05"]);
    fresh.root.querySelector<HTMLButtonElement>(".wallclose")!.click();
    await settle(fresh.el);
    expect(fresh.serviceCalls[0]).toEqual({
      domain: "input_text",
      service: "set_value",
      data: { entity_id: "input_text.wand", value: "" },
    });
    expect(fresh.root.querySelector(".wallmsg")).toBeNull();
    const old = await mount(
      { persons, message_entity: "input_text.wand", ...now },
      { calendars: { "calendar.ben": [] }, stateObjs: msg("Ben: alt", "2026-09-11T06:00:00") },
    );
    expect(old.root.querySelector(".wallmsg")).toBeNull();
  });

  it("still reminds the driver while a search hides the ride on the board", async () => {
    const persons = [
      { name: "Ben", calendar: "calendar.ben", driver: true, notify: "mobile_app_ben" },
      { name: "Mia", calendar: "calendar.mia" },
    ];
    const { el, serviceCalls } = await mount(
      { persons, ride_push: 15, show_search: true, ...now },
      {
        calendars: {
          "calendar.ben": [],
          "calendar.mia": [ev("Ben: Mia abholen", "10:30", "11:00")],
        },
        services: { notify: { mobile_app_ben: {} } },
      },
    );
    // pretend nothing was sent yet, and someone left "zahnarzt" in the search
    localStorage.removeItem("fb-ride-push");
    serviceCalls.length = 0;
    const card = el as unknown as { _search: string; _rebuild(): void; _raw: unknown[] };
    card._search = "zahnarzt";
    card._rebuild();
    expect(card._raw).toHaveLength(0); // hidden on the board
    expect(serviceCalls.find((c) => c.domain === "notify")?.service).toBe("mobile_app_ben");
  });

  it("reminds the driver before a ride and takes it back when they leave", async () => {
    const persons = [
      {
        name: "Ben",
        person: "person.ben",
        calendar: "calendar.ben",
        driver: true,
        notify: "mobile_app_ben",
      },
      { name: "Mia", calendar: "calendar.mia" },
    ];
    const { el, serviceCalls } = await mount(
      { persons, ride_push: 15, ...now },
      {
        calendars: {
          "calendar.ben": [],
          "calendar.mia": [ev("Ben: Mia abholen", "10:30", "11:00", { location: "Sporthalle" })],
        },
        services: { notify: { mobile_app_ben: {} } },
        stateObjs: {
          "person.ben": { state: "home", attributes: {}, last_changed: "2026-09-11T08:00:00" },
        },
      },
    );
    const push = serviceCalls.find((c) => c.domain === "notify");
    expect(push?.service).toBe("mobile_app_ben");
    expect(push?.data).toMatchObject({
      title: "🚗 Ben: Mia abholen",
      message: "10:30 · Sporthalle",
    });
    expect(push?.data.data).toMatchObject({ chronometer: true });
    const card = el as Card;
    card.hass = {
      ...card.hass,
      states: {
        ...card.hass.states,
        "person.ben": { state: "not_home", attributes: {}, last_changed: "2026-09-11T10:22:00" },
      },
    };
    await settle(el);
    const clear = serviceCalls.find((c) => c.data.message === "clear_notification");
    expect(clear?.service).toBe("mobile_app_ben");
    // once only, even when the board updates again
    expect(serviceCalls.filter((c) => c.data.title === "🚗 Ben: Mia abholen")).toHaveLength(1);
  });
});

describe("look: style, palette and colours", () => {
  const persons = [
    { name: "Anna", calendar: "calendar.anna" },
    { name: "Ben", calendar: "calendar.ben", color: "#123456" },
  ];
  const calendars = {
    "calendar.anna": [ev("Zahnarzt", "10:30", "11:30")],
    "calendar.ben": [ev("Büro", "12:00", "13:00")],
  };
  const base = {
    persons,
    view: "day" as const,
    views: ["day" as const],
    start_hour: 7,
    end_hour: 20,
  };
  const borderOf = (root: ShadowRoot, title: string) =>
    root.querySelector<HTMLElement>(`.event[aria-label*='${title}']`)!.style.borderLeft;

  it("puts the style on the card, and none for Classic or an unknown one", async () => {
    const planner = await mount({ ...base, style: "planner" }, { calendars });
    expect(planner.el.getAttribute("fbstyle")).toBe("planner");
    const classic = await mount({ ...base, style: "classic" }, { calendars });
    expect(classic.el.hasAttribute("fbstyle")).toBe(false);
    const odd = await mount({ ...base, style: "neon" as never }, { calendars });
    expect(odd.el.hasAttribute("fbstyle")).toBe(false);
  });

  it("paints people from the chosen palette, but keeps a colour set by hand", async () => {
    const { root } = await mount({ ...base, palette: "colorblind" }, { calendars });
    expect(borderOf(root, "Zahnarzt")).toContain("#E69F00");
    expect(borderOf(root, "Büro")).toContain("#123456");
  });

  it("the contrast style brings the colour-blind palette unless another is chosen", async () => {
    const contrast = await mount({ ...base, style: "contrast" }, { calendars });
    expect(borderOf(contrast.root, "Zahnarzt")).toContain("#E69F00");
    const vivid = await mount({ ...base, style: "contrast", palette: "vivid" }, { calendars });
    expect(borderOf(vivid.root, "Zahnarzt")).toContain("#7C3AED");
  });

  it("turns the chosen colours into theme variables, with readable text on dark backgrounds", async () => {
    const { el } = await mount(
      { ...base, accent_color: "#7c3aed", now_color: "#22c55e", background_color: "#0f172a" },
      { calendars },
    );
    expect(el.style.getPropertyValue("--primary-color")).toBe("#7c3aed");
    expect(el.style.getPropertyValue("--fb-now-color")).toBe("#22c55e");
    expect(el.style.getPropertyValue("--card-background-color")).toBe("#0f172a");
    expect(el.style.getPropertyValue("--primary-text-color")).toBe("#f1f1f1");
    const light = await mount({ ...base, background_color: "#f8f5ee" }, { calendars });
    expect(light.el.style.getPropertyValue("--primary-text-color")).toBe("#1f1f1f");
  });

  it("leaves the theme alone without colours, and ignores anything that is not a colour", async () => {
    const { el } = await mount({ ...base, accent_color: "red; x: y" }, { calendars });
    expect(el.style.getPropertyValue("--primary-color")).toBe("");
    expect(el.style.getPropertyValue("--card-background-color")).toBe("");
  });
});

describe("phones: pick people, own plans first, a compact head", () => {
  const persons = [
    { name: "Anna", person: "person.anna", calendar: "calendar.anna" },
    { name: "Ben", person: "person.ben", calendar: "calendar.ben" },
    { name: "Mia", person: "person.mia", calendar: "calendar.mia" },
  ];
  const cfg: Partial<FamilyBoardConfig> = {
    view: "day",
    views: ["day", "week", "agenda"],
    start_hour: 7,
    end_hour: 20,
    persons,
  };
  const people = {
    "person.anna": { state: "home", attributes: { friendly_name: "Anna", user_id: "u-anna" } },
    "person.ben": { state: "home", attributes: { friendly_name: "Ben", user_id: "u-ben" } },
    "person.mia": { state: "home", attributes: { friendly_name: "Mia", user_id: "u-mia" } },
  };
  const opts = {
    stateObjs: people,
    calendars: {
      "calendar.anna": [ev("Arzt", "09:00", "10:00")],
      "calendar.ben": [ev("Büro", "09:00", "17:00")],
      "calendar.mia": [ev("Schule", "08:00", "13:00")],
    },
  };
  const asUser = async (m: Awaited<ReturnType<typeof mount>>, id: string) => {
    const el = m.el as unknown as {
      hass: Record<string, unknown>;
      updateComplete: Promise<unknown>;
    };
    el.hass = { ...el.hass, user: { id, is_admin: false } };
    await vi.advanceTimersByTimeAsync(0);
    await el.updateComplete;
  };
  const click = async (m: Awaited<ReturnType<typeof mount>>, sel: string, text: string) => {
    const b = m.all(sel).find((n) => (n.textContent ?? "").includes(text)) as HTMLElement;
    b.click();
    await (m.el as unknown as { updateComplete: Promise<unknown> }).updateComplete;
  };

  it("shows no filter bar unless asked for", async () => {
    const m = await mount(cfg, opts);
    expect(m.root.querySelector(".pfilter")).toBeNull();
    expect(m.texts(".pname")).toEqual(["Anna", "Ben", "Mia"]);
  });

  it("picks one person, adds a second, and 'All' brings everyone back", async () => {
    const m = await mount({ ...cfg, person_filter: true }, opts);
    expect(m.texts(".pfilter button")[0]).toBe("Alle");
    await click(m, ".pfchip", "Mia");
    expect(m.texts(".pname")).toEqual(["Mia"]);
    expect(m.text()).not.toContain("Büro");
    await click(m, ".pfchip", "Ben");
    expect(m.texts(".pname")).toEqual(["Ben", "Mia"]);
    await click(m, ".pfall", "Alle");
    expect(m.texts(".pname")).toEqual(["Anna", "Ben", "Mia"]);
  });

  it("keeps the pick on this device and applies it to the agenda too", async () => {
    const a = await mount({ ...cfg, person_filter: true }, opts);
    await click(a, ".pfchip", "Ben");
    a.el.remove();
    const b = await mount({ ...cfg, view: "agenda", person_filter: true }, opts);
    expect(b.text()).toContain("Büro");
    expect(b.text()).not.toContain("Schule");
    expect(b.all(".pfchip.on").length).toBe(1);
  });

  it("puts the logged-in user's own column first", async () => {
    const m = await mount({ ...cfg, show_me: "first" }, opts);
    await asUser(m, "u-mia");
    expect(m.texts(".pname")).toEqual(["Mia", "Anna", "Ben"]);
  });

  it("shows only one's own column, but everyone on a tablet with its own user", async () => {
    const m = await mount({ ...cfg, show_me: "only", person_filter: true }, opts);
    await asUser(m, "u-ben");
    expect(m.texts(".pname")).toEqual(["Ben"]);
    // the filter bar can still bring everyone back
    await click(m, ".pfall", "Alle");
    expect(m.texts(".pname")).toEqual(["Ben", "Anna", "Mia"]);
    const t = await mount({ ...cfg, show_me: "only" }, opts);
    await asUser(t, "u-kiosk");
    expect(t.texts(".pname")).toEqual(["Anna", "Ben", "Mia"]);
  });

  it("on a phone folds the pin board into one button and leaves the status row out", async () => {
    const mm = window.matchMedia;
    window.matchMedia = ((q: string) => ({ matches: q.includes("max-width: 600px") })) as never;
    try {
      const m = await mount(
        { ...cfg, show_focus: true, pinboard: "todo.pin" },
        {
          ...opts,
          todos: {
            "todo.pin": [
              { uid: "a", summary: "Oma ruft an", status: "needs_action" },
              { uid: "b", summary: "Schlüssel beim Nachbarn", status: "needs_action" },
            ],
          },
        },
      );
      expect(m.root.querySelector(".focus")).toBeNull();
      expect(m.texts(".pinfold")).toEqual(["📌 2 Notizen"]);
      expect(m.text()).not.toContain("Oma ruft an");
      await click(m, ".pinfold", "Notizen");
      expect(m.text()).toContain("Oma ruft an");
    } finally {
      window.matchMedia = mm;
    }
  });

  it("keeps the full head on a wide screen", async () => {
    const m = await mount(
      { ...cfg, show_focus: true, pinboard: "todo.pin" },
      {
        ...opts,
        todos: { "todo.pin": [{ uid: "a", summary: "Oma ruft an", status: "needs_action" }] },
      },
    );
    expect(m.root.querySelector(".focus")).not.toBeNull();
    expect(m.root.querySelector(".pinfold")).toBeNull();
    expect(m.text()).toContain("Oma ruft an");
  });
});

describe("one new event for several people", () => {
  const persons = [
    { name: "Anna", calendar: "calendar.anna" },
    { name: "Ben", calendar: "calendar.ben" },
    { name: "Mia", calendar: "calendar.mia" },
    { name: "Oma", calendar: "calendar.oma" },
  ];
  const cfg: Partial<FamilyBoardConfig> = {
    view: "day",
    views: ["day"],
    start_hour: 7,
    end_hour: 20,
    persons,
  };
  const opts = {
    calendars: { "calendar.anna": [], "calendar.ben": [], "calendar.mia": [], "calendar.oma": [] },
    writable: ["calendar.anna", "calendar.ben", "calendar.mia"],
  };
  type El = {
    _openCreate(i: number, d: number, m?: number): void;
    hass: Record<string, unknown>;
    updateComplete: Promise<unknown>;
  };
  async function open(refuse?: string) {
    const m = await mount(cfg, opts);
    const el = m.el as unknown as El;
    if (refuse) {
      const ws = el.hass.callWS as (msg: Record<string, unknown>) => Promise<unknown>;
      el.hass = {
        ...el.hass,
        callWS: async (msg: Record<string, unknown>) => {
          if (msg.type === "calendar/event/create" && msg.entity_id === refuse) {
            m.wsCalls.push(msg);
            throw new Error("refused");
          }
          return ws(msg);
        },
      };
    }
    el._openCreate(0, 4, 16 * 60);
    await el.updateComplete;
    const input = m.root.querySelector(".dialog input[type=text]") as HTMLInputElement;
    input.value = "Elternabend";
    input.dispatchEvent(new Event("input"));
    await el.updateComplete;
    return { m, el };
  }
  const tick = async (m: Awaited<ReturnType<typeof mount>>, el: El, name: string) => {
    (m.all(".dlg-also .pfchip").find((b) => b.textContent?.includes(name)) as HTMLElement).click();
    await el.updateComplete;
  };
  const save = async (m: Awaited<ReturnType<typeof mount>>, el: El) => {
    (m.root.querySelector(".dialog button.primary") as HTMLButtonElement).click();
    for (let i = 0; i < 4; i++) {
      await vi.advanceTimersByTimeAsync(0);
      await el.updateComplete;
    }
  };
  const created = (m: Awaited<ReturnType<typeof mount>>) =>
    m.wsCalls.filter((c) => c.type === "calendar/event/create").map((c) => c.entity_id);

  it("offers everyone else whose calendar the card may write to", async () => {
    const { m } = await open();
    expect(m.texts(".dlg-also .pfchip")).toEqual(["BE Ben", "MI Mia"]);
  });

  it("puts the event in each ticked person's calendar", async () => {
    const { m, el } = await open();
    await tick(m, el, "Ben");
    await save(m, el);
    expect(created(m)).toEqual(["calendar.anna", "calendar.ben"]);
    expect(m.root.querySelector(".dialog")).toBeNull();
  });

  it("without a tick it stays one event, as before", async () => {
    const { m, el } = await open();
    await save(m, el);
    expect(created(m)).toEqual(["calendar.anna"]);
  });

  it("keeps what went in and names who is missing, and a retry adds only them", async () => {
    const { m, el } = await open("calendar.mia");
    await tick(m, el, "Ben");
    await tick(m, el, "Mia");
    await save(m, el);
    expect(created(m)).toEqual(["calendar.anna", "calendar.ben", "calendar.mia"]);
    expect(m.text()).toContain("Gespeichert, aber nicht für: Mia");
    const before = created(m).length;
    await save(m, el);
    expect(created(m).slice(before)).toEqual(["calendar.mia"]);
  });
});

describe("shared lists handed out by name (lists_by_name)", () => {
  const cfg: Partial<FamilyBoardConfig> = {
    view: "day",
    views: ["day", "tasks"],
    start_hour: 7,
    end_hour: 20,
    task_check: true,
    lists: ["todo.haus"],
    persons: [
      { name: "Ben", calendar: "calendar.ben", tasks: "todo.ben" },
      { name: "Mia", calendar: "calendar.mia", claim_prefix: "M" },
    ],
  };
  const opts = {
    calendars: { "calendar.ben": [], "calendar.mia": [] },
    todos: {
      "todo.ben": [
        { uid: "b1", summary: "Hausaufgaben", status: "needs_action", due: "2026-09-11" },
      ],
      "todo.haus": [
        { uid: "h1", summary: "Mia: Müll rausbringen", status: "needs_action", due: "2026-09-11" },
        { uid: "h2", summary: "Ben: Rasen mähen", status: "needs_action" },
        { uid: "h3", summary: "M: Blumen gießen", status: "needs_action" },
        { uid: "h4", summary: "Fenster putzen", status: "needs_action", due: "2026-09-11" },
        { uid: "h5", summary: "Mia: Zimmer", status: "completed", due: "2026-09-11" },
      ],
    },
  };

  it("leaves shared lists alone unless asked", async () => {
    const m = await mount(cfg, opts);
    expect(m.texts(".taskchip").join(" | ")).not.toContain("Müll");
  });

  it("puts a named item in that person's column, without the name", async () => {
    const m = await mount({ ...cfg, lists_by_name: true }, opts);
    const chips = m.texts(".taskchip").join(" | ");
    expect(chips).toContain("Müll rausbringen");
    expect(chips).not.toContain("Mia: Müll");
    expect(chips).not.toContain("Fenster");
  });

  it("collects them in the tasks view, by name or claim prefix", async () => {
    const m = await mount({ ...cfg, view: "tasks", lists_by_name: true }, opts);
    const cols = m.all(".tcol").map((c) => (c.textContent ?? "").replace(/\s+/g, " "));
    expect(cols).toHaveLength(2);
    expect(cols[0]).toContain("Hausaufgaben");
    expect(cols[0]).toContain("Rasen mähen");
    expect(cols[1]).toContain("Müll rausbringen");
    expect(cols[1]).toContain("Blumen gießen");
    expect(cols[1]).not.toContain("Zimmer");
  });

  it("ticks the item off on the shared list it lives on", async () => {
    const m = await mount({ ...cfg, view: "tasks", lists_by_name: true }, opts);
    const col = m.all(".tcol")[1];
    (col.querySelector(".taskbox.check") as HTMLElement).click();
    await vi.advanceTimersByTimeAsync(0);
    const call = m.serviceCalls.find((c) => c.service === "update_item");
    expect(call?.data).toMatchObject({ entity_id: "todo.haus", item: "h1", status: "completed" });
  });
});
