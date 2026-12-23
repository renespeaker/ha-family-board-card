// @vitest-environment happy-dom
/* ------------------------------------------------------------------ */
/*  Editor tests. `ha-form` is Home Assistant's own element and does   */
/*  not exist here, but the editor hands it its label and helper       */
/*  functions as properties - which is exactly what we want to check.  */
/* ------------------------------------------------------------------ */
import { describe, it, expect, beforeAll, afterEach } from "vitest";
import { FALLBACK_COLORS, PALETTES } from "./ha-family-board-card";

beforeAll(async () => {
  await import("./editor");
});

type Schema = { name: string; type?: string; title?: string; schema?: Schema[] };
type Form = HTMLElement & {
  computeLabel: (s: { name: string }) => string;
  computeHelper: (s: { name: string }) => string | undefined;
  schema: Schema[];
};

const mounted: HTMLElement[] = [];

async function mountEditor(
  config: Record<string, unknown> = {},
  lang = "de",
  services: Record<string, Record<string, unknown>> = {},
) {
  const el = document.createElement("ha-family-board-card-editor") as HTMLElement & {
    setConfig(c: unknown): void;
    hass: unknown;
    updateComplete: Promise<unknown>;
  };
  el.setConfig({
    type: "custom:family-board-card",
    persons: [{ name: "Anna", calendar: "calendar.anna" }],
    ...config,
  });
  el.hass = { locale: { language: lang }, states: {}, services };
  document.body.appendChild(el);
  mounted.push(el);
  await el.updateComplete;
  const root = el.shadowRoot as ShadowRoot;
  const forms = [...root.querySelectorAll("ha-form")] as Form[];
  return {
    el,
    root,
    settings: forms[forms.length - 1],
    text: () => (root.textContent ?? "").replace(/\s+/g, " ").trim(),
    /** Flatten the expandable groups into one list of field names. */
    fields: () => {
      const out: string[] = [];
      const walk = (schema: Schema[]) =>
        schema.forEach((s) => (s.schema ? walk(s.schema) : out.push(s.name)));
      walk(forms[forms.length - 1].schema);
      return out;
    },
    groupTitles: () =>
      forms[forms.length - 1].schema.filter((s) => s.type === "expandable").map((s) => s.title),
  };
}

afterEach(() => {
  mounted.splice(0).forEach((el) => el.remove());
});

describe("editor language", () => {
  it("labels and helper texts follow the Home Assistant language", async () => {
    const de = await mountEditor();
    expect(de.settings.computeLabel({ name: "view" })).toBe("Standardansicht");
    expect(de.settings.computeHelper({ name: "show_focus" })).toContain("Kompakte Leiste");

    const en = await mountEditor({}, "en");
    expect(en.settings.computeLabel({ name: "view" })).toBe("Default view");
    expect(en.settings.computeHelper({ name: "show_focus" })).toContain("Compact bar");
  });

  it("falls back to English for a language we do not ship", async () => {
    const fr = await mountEditor({}, "it");
    expect(fr.settings.computeLabel({ name: "view" })).toBe("Default view");
  });

  it("shows the raw option name rather than nothing for an unknown field", async () => {
    const de = await mountEditor();
    expect(de.settings.computeLabel({ name: "some_future_option" })).toBe("some_future_option");
    expect(de.settings.computeHelper({ name: "some_future_option" })).toBeUndefined();
  });

  it("translates the group titles and the section headings", async () => {
    const de = await mountEditor();
    expect(de.groupTitles().join(" ")).toContain("Ansichten");
    expect(de.text()).toContain("Personen");

    const en = await mountEditor({}, "en");
    expect(en.groupTitles().join(" ")).toContain("Views");
    expect(en.text()).toContain("People");
  });

  it("greets an empty card in the right language", async () => {
    const de = await mountEditor({ persons: [] });
    expect(de.text()).toContain("Willkommen beim Familienplan");
    const en = await mountEditor({ persons: [] }, "en");
    expect(en.text()).toContain("Welcome to the family board");
  });
});

describe("editor colours", () => {
  /**
   * The swatches must be the colours the card actually paints. They used to be
   * a separate palette, so picking a colour in the editor gave a person a hue
   * the card would never assign on its own - and a different one again from the
   * Family Task Card, which shares this palette.
   */
  it("offers exactly the palette the card paints with", async () => {
    const { root } = await mountEditor();
    const swatches = [...root.querySelectorAll(".person .swatch:not(.none)")].map((el) =>
      (el.getAttribute("style") ?? "").replace("background:", "").trim(),
    );
    expect(swatches).toEqual(FALLBACK_COLORS);
  });

  it("previews a person in the colour the card will use", async () => {
    const { root } = await mountEditor({ persons: [{ name: "Anna" }, { name: "Ben" }] });
    const dots = [...root.querySelectorAll(".person .pdot")].map((el) =>
      (el.getAttribute("style") ?? "").replace("background:", "").trim(),
    );
    expect(dots).toEqual([FALLBACK_COLORS[0], FALLBACK_COLORS[1]]);
  });
});

describe("editor schema", () => {
  it("only offers timeline and day settings for the views in use", async () => {
    const dayOnly = await mountEditor({ views: ["day"] });
    expect(dayOnly.fields()).toContain("hour_height");
    expect(dayOnly.fields()).not.toContain("hour_width");

    const timeline = await mountEditor({ views: ["timeline"] });
    expect(timeline.fields()).toContain("hour_width");

    const agenda = await mountEditor({ views: ["agenda"] });
    expect(agenda.fields()).not.toContain("hour_height");
    expect(agenda.fields()).toContain("hide_past");
  });

  it("reveals the gap threshold only once the day check is on", async () => {
    expect((await mountEditor()).fields()).not.toContain("gap_min");
    expect((await mountEditor({ show_alerts: true })).fields()).toContain("gap_min");
  });

  it("reveals the weather switch only once an entity is picked", async () => {
    expect((await mountEditor()).fields()).not.toContain("show_weather");
    expect((await mountEditor({ weather_entity: "weather.home" })).fields()).toContain(
      "show_weather",
    );
  });
});

describe("editor presets", () => {
  const clickPreset = async (label: string, lang = "de") => {
    const { el, root } = await mountEditor({}, lang);
    const changed: unknown[] = [];
    el.addEventListener("config-changed", (e) => changed.push((e as CustomEvent).detail.config));
    const button = [...root.querySelectorAll(".presets button")].find((b) =>
      (b.textContent ?? "").includes(label),
    ) as HTMLButtonElement;
    button.click();
    return changed[0] as Record<string, unknown>;
  };

  it("the wall tablet profile turns on the kiosk settings", async () => {
    const cfg = await clickPreset("Wandtablet");
    expect(cfg).toMatchObject({ view: "day", full_height: true, fit_height: true });
    expect(cfg.persons).toHaveLength(1); // people survive a profile switch
  });

  it("the phone profile starts in the agenda", async () => {
    const cfg = await clickPreset("Handy");
    expect(cfg.view).toBe("agenda");
    expect(cfg.full_height).toBeUndefined();
  });
});

describe("private calendar switch", () => {
  it("writes private: true for a calendar and removes it again", async () => {
    const { el, root } = await mountEditor({
      persons: [{ name: "Anna", calendar: ["calendar.anna", "calendar.work"] }],
    });
    const seen: Array<Record<string, unknown>> = [];
    el.addEventListener("config-changed", (e) =>
      seen.push((e as CustomEvent).detail.config as Record<string, unknown>),
    );
    const boxes = root.querySelectorAll<HTMLInputElement>(".cal-private:not(.cal-route) input");
    expect(boxes).toHaveLength(2);
    expect(root.querySelector(".cal-private")?.textContent).toContain("nur „Privat“");
    boxes[1].checked = true;
    boxes[1].dispatchEvent(new Event("change"));
    expect(seen[seen.length - 1]?.calendars).toEqual({ "calendar.work": { private: true } });
    el.setConfig(seen[seen.length - 1]!);
    await el.updateComplete;
    const again = root.querySelectorAll<HTMLInputElement>(".cal-private:not(.cal-route) input");
    expect(again[1].checked).toBe(true);
    again[1].checked = false;
    again[1].dispatchEvent(new Event("change"));
    expect(seen[seen.length - 1]?.calendars).toBeUndefined();
  });
});

describe("shared calendar routing", () => {
  it("writes route_by_prefix and offers strip_prefix only once routing is on", async () => {
    const { el, root } = await mountEditor({
      persons: [
        { name: "Anna", calendar: ["calendar.anna"] },
        { name: "Family", calendar: ["calendar.family"] },
      ],
    });
    const seen: Array<Record<string, unknown>> = [];
    el.addEventListener("config-changed", (e) =>
      seen.push((e as CustomEvent).detail.config as Record<string, unknown>),
    );
    let boxes = root.querySelectorAll<HTMLInputElement>(".cal-route input");
    expect(boxes).toHaveLength(2); // one per calendar
    boxes[1].checked = true;
    boxes[1].dispatchEvent(new Event("change"));
    expect(seen[seen.length - 1]?.calendars).toEqual({
      "calendar.family": { route_by_prefix: true },
    });
    el.setConfig(seen[seen.length - 1]!);
    await el.updateComplete;
    boxes = root.querySelectorAll<HTMLInputElement>(".cal-route input");
    expect(boxes).toHaveLength(4); // + strip_prefix and name_flags for the routed one
    expect(boxes[3].checked).toBe(true); // names count by default
    boxes[2].checked = true;
    boxes[2].dispatchEvent(new Event("change"));
    expect(seen[seen.length - 1]?.calendars).toEqual({
      "calendar.family": { route_by_prefix: true, strip_prefix: true },
    });
    el.setConfig(seen[seen.length - 1]!);
    await el.updateComplete;
    boxes = root.querySelectorAll<HTMLInputElement>(".cal-route input");
    boxes[3].checked = false;
    boxes[3].dispatchEvent(new Event("change"));
    expect(seen[seen.length - 1]?.calendars).toEqual({
      "calendar.family": { route_by_prefix: true, strip_prefix: true, name_flags: false },
    });
  });
});

describe("phone and pin board settings", () => {
  it("offers the companion-app phones Home Assistant knows, plus finding them automatically", async () => {
    const { root } = await mountEditor({}, "de", {
      notify: {
        mobile_app_bens_pixel: {},
        mobile_app_annas_iphone: {},
        persistent_notification: {},
      },
    });
    const form = root.querySelector(".person ha-form") as HTMLElement & {
      schema: Array<{ name: string; selector: any }>;
    };
    const notify = form.schema.find((f) => f.name === "notify")!;
    expect(notify.selector.select.options).toEqual([
      { value: "auto", label: "Automatisch finden (über die Person)" },
      { value: "mobile_app_annas_iphone", label: "annas_iphone" },
      { value: "mobile_app_bens_pixel", label: "bens_pixel" },
    ]);
    expect(form.schema.some((f) => f.name === "eta")).toBe(true);
  });

  it("groups pin board, wall messages, presence, topics and ride reminders", async () => {
    const { fields, groupTitles } = await mountEditor({ message_entity: "input_text.wand" });
    expect(groupTitles()).toContain("📱 Handy & Pinnwand");
    for (const f of [
      "pinboard",
      "message_entity",
      "message_hours",
      "show_presence",
      "ping_topics",
      "ride_push",
    ])
      expect(fields()).toContain(f);
  });
});

describe("title flags", () => {
  it("shows prefix lists as one text and drops emptied fields", async () => {
    const { el, root } = await mountEditor({
      persons: [
        {
          name: "René",
          calendar: "calendar.family",
          title_prefix: ["R:", "R/", "R+B"],
          claim_prefix: "R",
        },
      ],
    });
    const form = root.querySelector(".person ha-form") as HTMLElement & {
      data: Record<string, unknown>;
      computeHelper: (s: { name: string }) => string | undefined;
    };
    expect(form.data.title_prefix).toBe("R:; R/; R+B");
    expect(form.computeHelper({ name: "title_prefix" })).toContain("R+B");
    const seen: Array<Record<string, any>> = [];
    el.addEventListener("config-changed", (e) =>
      seen.push((e as CustomEvent).detail.config as Record<string, any>),
    );
    form.dispatchEvent(
      new CustomEvent("value-changed", {
        detail: { value: { ...form.data, title_prefix: "R:; B+R", claim_prefix: "" } },
      }),
    );
    const person = seen[seen.length - 1].persons[0];
    expect(person.title_prefix).toBe("R:; B+R");
    expect("claim_prefix" in person).toBe(false);
  });
});

describe("look: style, palette and colours", () => {
  type Ed = HTMLElement & { setConfig(c: unknown): void; updateComplete: Promise<unknown> };
  const changes = (el: HTMLElement) => {
    const seen: Array<Record<string, unknown>> = [];
    el.addEventListener("config-changed", (e) =>
      seen.push((e as CustomEvent).detail.config as Record<string, unknown>),
    );
    return seen;
  };
  const dotColors = (root: ShadowRoot, sel: string) =>
    [...root.querySelectorAll(sel)].map((el) =>
      (el.getAttribute("style") ?? "").replace("background:", "").trim(),
    );

  it("offers every style and writes the chosen one; Classic removes it again", async () => {
    const { el, root } = await mountEditor();
    const seen = changes(el);
    const tiles = [...root.querySelectorAll<HTMLButtonElement>(".look")];
    expect(tiles.map((t) => t.dataset.style)).toEqual([
      "classic",
      "planner",
      "blueprint",
      "aurora",
      "concrete",
      "night",
      "contrast",
      "clear",
    ]);
    expect(tiles.map((t) => t.textContent!.trim())).toEqual([
      "Klassisch",
      "Planer",
      "Bauplan",
      "Aurora",
      "Beton & Holz",
      "Nachthimmel",
      "Hoher Kontrast",
      "Klar",
    ]);
    tiles[2].click();
    expect(seen[seen.length - 1].style).toBe("blueprint");
    (el as Ed).setConfig(seen[seen.length - 1]);
    await (el as Ed).updateComplete;
    expect(root.querySelector(".look.on")?.getAttribute("data-style")).toBe("blueprint");
    root.querySelector<HTMLButtonElement>('.look[data-style="classic"]')!.click();
    expect("style" in seen[seen.length - 1]).toBe(false);
  });

  it("offers the installed Home Assistant themes and writes ha_theme", async () => {
    const { el, root } = await mountEditor();
    const seen = changes(el);
    const form = root.querySelector<HTMLElement & { schema: unknown; data: unknown }>(
      "ha-form.ha-theme",
    )!;
    expect(form.schema).toEqual([{ name: "ha_theme", selector: { theme: {} } }]);
    const pick = (value: string) =>
      form.dispatchEvent(
        new CustomEvent("value-changed", { detail: { value: { ha_theme: value } } }),
      );
    pick("Sunset");
    expect(seen[seen.length - 1].ha_theme).toBe("Sunset");
    (el as Ed).setConfig(seen[seen.length - 1]);
    await (el as Ed).updateComplete;
    expect(form.data).toEqual({ ha_theme: "Sunset" });
    pick("");
    expect("ha_theme" in seen[seen.length - 1]).toBe(false);
  });

  it("shows switches that are on by default as on, and keeps them out of the YAML", async () => {
    const { el, settings } = await mountEditor({ show_tasks: false });
    const data = (settings as unknown as { data: Record<string, unknown> }).data;
    expect([
      data.drag_drop,
      data.show_now_line,
      data.show_progress,
      data.dim_past,
      data.show_tasks,
    ]).toEqual([true, true, true, true, false]);
    const seen = changes(el);
    settings.dispatchEvent(
      new CustomEvent("value-changed", {
        detail: { value: { ...data, show_tasks: true, drag_drop: false } },
      }),
    );
    const last = seen[seen.length - 1];
    expect("show_tasks" in last).toBe(false); // back on = back to the default
    expect(last.drag_drop).toBe(false);
    expect("show_now_line" in last).toBe(false);
  });

  it("groups to-dos, lists and meals, with the to-do switch first", async () => {
    const { el, settings } = await mountEditor({
      persons: [{ name: "Anna", calendar: "calendar.anna", tasks: "todo.anna" }],
    });
    const group = (settings.schema as Schema[]).find(
      (g) => g.title === "✅ To-dos, Listen & Essen",
    )!;
    expect(group.schema!.map((f) => f.name)).toEqual([
      "show_tasks",
      "task_check",
      "show_overdue",
      "lists",
      "meal_calendars",
    ]);
    (el as Ed).setConfig({
      type: "custom:family-board-card",
      persons: [{ name: "Anna", calendar: "calendar.anna", tasks: "todo.anna" }],
      show_tasks: false,
    });
    await (el as Ed).updateComplete;
    const off = (settings.schema as Schema[]).find((g) => g.title === "✅ To-dos, Listen & Essen")!;
    expect(off.schema!.map((f) => f.name)).toEqual(["show_tasks", "lists", "meal_calendars"]);
  });

  it("offers every card, person and calendar option somewhere in the visual editor", async () => {
    // the sources as text (Vite's ?raw), to compare the option lists with the editor
    const src = (await import("./card-config.ts?raw")).default;
    const ed = (await import("./editor.ts?raw")).default;
    const block = (start: string) => {
      const i = src.indexOf(start);
      return src.slice(i, src.indexOf("\n}\n", i));
    };
    const keys = (text: string) => [...text.matchAll(/^\s{2,6}([a-z_]+)\??:/gm)].map((m) => m[1]);
    const card = keys(block("export interface FamilyBoardConfig"));
    const person = keys(block("export interface PersonConfig"));
    // the test must have found the option lists, or it would pass without checking anything
    expect(card.length).toBeGreaterThan(50);
    expect(person.length).toBeGreaterThan(10);
    const missing = [...card, ...person].filter((k) => !new RegExp(`["\\.]${k}["\\s:,)]`).test(ed));
    // persons and calendars have their own editors; everything else must be reachable without YAML
    expect(missing.filter((k) => !["persons", "type"].includes(k))).toEqual([]);
  });

  it("writes the background picture with its dimming, and removes both together", async () => {
    const { el, root } = await mountEditor();
    const seen = changes(el);
    const form = () =>
      root.querySelector<HTMLElement & { schema: Array<{ name: string }> }>("ha-form.bg-image")!;
    expect(form().schema.map((s) => s.name)).toEqual(["background_image"]);
    form().dispatchEvent(
      new CustomEvent("value-changed", {
        detail: { value: { background_image: " /local/wand.jpg ", background_dim: 60 } },
      }),
    );
    const last = seen[seen.length - 1];
    expect([last.background_image, last.background_dim]).toEqual(["/local/wand.jpg", 60]);
    (el as Ed).setConfig(last);
    await (el as Ed).updateComplete;
    expect(form().schema.map((s) => s.name)).toEqual(["background_image", "background_dim"]);
    form().dispatchEvent(
      new CustomEvent("value-changed", {
        detail: { value: { background_image: "", background_dim: 60 } },
      }),
    );
    const cleared = seen[seen.length - 1];
    expect("background_image" in cleared || "background_dim" in cleared).toBe(false);
  });

  it("a palette changes the person dots and the colours offered per person", async () => {
    const { el, root } = await mountEditor({
      persons: [{ name: "Anna" }, { name: "Ben" }],
      palette: "colorblind",
    });
    expect(dotColors(root, ".person .pdot")).toEqual(PALETTES.colorblind.slice(0, 2));
    expect(dotColors(root, ".person:first-child .swatch:not(.none)")).toEqual(PALETTES.colorblind);
    const seen = changes(el);
    root.querySelector<HTMLButtonElement>(".pal")!.click(); // Standard
    expect("palette" in seen[seen.length - 1]).toBe(false);
  });

  it("sets and clears the theme colours", async () => {
    const { el, root } = await mountEditor();
    const seen = changes(el);
    const row = (key: string) =>
      [...root.querySelectorAll(".color-row")].find((r) =>
        r.querySelector(".swatch")?.getAttribute("aria-label")?.startsWith(key),
      )!;
    row("Hintergrund").querySelector<HTMLButtonElement>(".swatch")!.click();
    expect(seen[seen.length - 1].background_color).toBe("#ffffff");
    row("Akzentfarbe").querySelectorAll<HTMLButtonElement>(".swatch")[2].click();
    expect(seen[seen.length - 1].accent_color).toBe("#7c3aed");
    (el as Ed).setConfig(seen[seen.length - 1]);
    await (el as Ed).updateComplete;
    row("Akzentfarbe").querySelector<HTMLButtonElement>(".swatch.none")!.click();
    expect("accent_color" in seen[seen.length - 1]).toBe(false);
  });
});

describe("new calendar or list right from the editor", () => {
  async function withHass(
    admin: boolean,
    answer: Record<string, unknown> = { type: "create_entry", result: { entry_id: "e1" } },
  ) {
    const m = await mountEditor({ persons: [{ name: "Mia", calendar: "calendar.mia" }] });
    const calls: Array<{ path: string; body: Record<string, unknown> }> = [];
    const el = m.el as unknown as {
      hass: Record<string, unknown>;
      updateComplete: Promise<unknown>;
    };
    el.hass = {
      ...el.hass,
      user: { is_admin: admin },
      callApi: async (_m: string, path: string, body: Record<string, unknown>) => {
        calls.push({ path, body });
        return path.endsWith("/flow") ? { flow_id: "f1", type: "form" } : answer;
      },
      callWS: async () => [
        { entity_id: "sensor.other", config_entry_id: "x" },
        { entity_id: "todo.mia_aufgaben", config_entry_id: "e1" },
        { entity_id: "calendar.mia_2", config_entry_id: "e1" },
      ],
    };
    await el.updateComplete;
    const seen: Array<Record<string, unknown>> = [];
    m.el.addEventListener("config-changed", (e) =>
      seen.push((e as CustomEvent).detail.config as Record<string, unknown>),
    );
    return { ...m, calls, seen, el };
  }
  const btn = (root: ShadowRoot, text: string) =>
    [...root.querySelectorAll<HTMLButtonElement>("button.mk")].find((b) =>
      (b.textContent ?? "").includes(text),
    )!;
  const settle = async (el: { updateComplete: Promise<unknown> }) => {
    for (let i = 0; i < 6; i++) {
      await new Promise((ok) => setTimeout(ok, 0));
      await el.updateComplete;
    }
  };

  it("is offered to administrators only", async () => {
    expect((await withHass(false)).root.querySelector(".mkrow")).toBeNull();
    expect((await withHass(true)).root.querySelector(".mkrow")).not.toBeNull();
  });

  it("creates a Local To-do list with the person's name and puts it on the person", async () => {
    const m = await withHass(true);
    btn(m.root, "Aufgabenliste").click();
    await m.el.updateComplete;
    expect(m.root.querySelector<HTMLInputElement>(".mkform input")!.value).toBe("Mia Aufgaben");
    m.root.querySelector<HTMLFormElement>(".mkform")!.dispatchEvent(new Event("submit"));
    await settle(m.el);
    expect(m.calls[0]).toEqual({
      path: "config/config_entries/flow",
      body: { handler: "local_todo", show_advanced_options: false },
    });
    expect(m.calls[1]).toEqual({
      path: "config/config_entries/flow/f1",
      body: { todo_list_name: "Mia Aufgaben" },
    });
    const persons = m.seen[m.seen.length - 1]?.persons as Array<Record<string, unknown>>;
    expect(persons[0].tasks).toBe("todo.mia_aufgaben");
  });

  it("adds a new Local Calendar next to the person's calendar", async () => {
    const m = await withHass(true);
    btn(m.root, "Kalender").click();
    await m.el.updateComplete;
    m.root.querySelector<HTMLFormElement>(".mkform")!.dispatchEvent(new Event("submit"));
    await settle(m.el);
    expect(m.calls[1].body).toEqual({ calendar_name: "Mia" });
    const persons = m.seen[m.seen.length - 1]?.persons as Array<Record<string, unknown>>;
    expect(persons[0].calendar).toEqual(["calendar.mia", "calendar.mia_2"]);
  });

  it("says so when the name is taken, and changes nothing", async () => {
    const m = await withHass(true, { type: "abort", reason: "already_configured" });
    btn(m.root, "Kalender").click();
    await m.el.updateComplete;
    m.root.querySelector<HTMLFormElement>(".mkform")!.dispatchEvent(new Event("submit"));
    await settle(m.el);
    expect(m.root.querySelector(".mkerr")?.textContent).toContain("gibt es schon");
    expect(m.seen).toHaveLength(0);
  });
});
