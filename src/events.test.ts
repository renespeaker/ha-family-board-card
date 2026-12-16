import { describe, it, expect } from "vitest";
import { formatWeekRange } from "./localize";
import type { RawEvent } from "./events";
import {
  afterPrefix,
  afterAnyPrefix,
  afterFlag,
  flagGroup,
  claimsFor,
  prefixList,
  addDays,
  buildRrule,
  daysBetween,
  liveToApiEvent,
  detectDayAlerts,
  detectLate,
  birthdayAge,
  detectRideAlerts,
  findDriver,
  hasWord,
  RIDE_WORDS,
  parseRawEvent,
  splitIntoSegments,
  splitAcrossDays,
  layoutDayColumns,
  dragTimes,
  DAY_MS,
  BoardEvent,
  parseQuickAdd,
  ingredientLines,
  parseAiEvents,
  presentInWeek,
  presentState,
  mealieRecipeId,
  mealieIngredients,
} from "./events";

// A Monday at local midnight for deterministic week math.
const monday = (() => {
  const d = new Date(2024, 0, 1); // 2024-01-01 is a Monday
  d.setHours(0, 0, 0, 0);
  return d;
})();

const seg = (
  day: number,
  startMin: number,
  endMin: number,
  extra: Partial<BoardEvent> = {},
): BoardEvent => ({
  ref: {} as any,
  personIdx: 0,
  day,
  startMin,
  endMin,
  title: "x",
  allDay: false,
  color: "#000",
  continuesBefore: false,
  continuesAfter: false,
  ...extra,
});

describe("parseRawEvent", () => {
  it("parses a timed event", () => {
    const r = parseRawEvent(
      {
        start: { dateTime: "2024-01-01T10:00:00+00:00" },
        end: { dateTime: "2024-01-01T11:00:00+00:00" },
        summary: "Yoga",
      },
      0,
      "calendar.x",
      "#abc",
    )!;
    expect(r.allDay).toBe(false);
    expect(r.summary).toBe("Yoga");
    expect(r.end.getTime() - r.start.getTime()).toBe(60 * 60000);
  });

  it("treats all-day end date as exclusive", () => {
    const r = parseRawEvent(
      { start: { date: "2024-01-01" }, end: { date: "2024-01-02" }, summary: "Feiertag" },
      0,
      "calendar.x",
      "#abc",
    )!;
    expect(r.allDay).toBe(true);
    // exactly one day long
    expect(r.end.getTime() - r.start.getTime()).toBe(DAY_MS);
  });

  it("falls back to a default summary", () => {
    const r = parseRawEvent(
      { start: { dateTime: "2024-01-01T10:00:00Z" }, end: { dateTime: "2024-01-01T11:00:00Z" } },
      0,
      "calendar.x",
      "#abc",
    )!;
    expect(r.summary).toBe("Termin");
  });

  it("returns null for malformed input", () => {
    expect(parseRawEvent({}, 0, "calendar.x", "#abc")).toBeNull();
    expect(
      parseRawEvent({ start: { dateTime: "nope" }, end: { dateTime: "nope" } }, 0, "c", "#abc"),
    ).toBeNull();
  });

  it("passes through recurrence info (rrule / recurrence_id)", () => {
    const r = parseRawEvent(
      {
        start: { dateTime: "2024-01-01T10:00:00Z" },
        end: { dateTime: "2024-01-01T11:00:00Z" },
        rrule: "FREQ=WEEKLY",
        recurrence_id: "2024-01-01T10:00:00",
      },
      0,
      "calendar.x",
      "#abc",
    )!;
    expect(r.rrule).toBe("FREQ=WEEKLY");
    expect(r.recurrence_id).toBe("2024-01-01T10:00:00");
  });
});

describe("splitIntoSegments", () => {
  it("keeps a single-day timed event on its day", () => {
    const raw = parseRawEvent(
      { start: { dateTime: "2024-01-01T10:00:00" }, end: { dateTime: "2024-01-01T11:30:00" } },
      0,
      "calendar.x",
      "#abc",
    )!;
    const segs = splitIntoSegments(raw, monday);
    expect(segs).toHaveLength(1);
    expect(segs[0].day).toBe(0);
    expect(segs[0].startMin).toBe(600);
    expect(segs[0].endMin).toBe(690);
    expect(segs[0].continuesAfter).toBe(false);
  });

  it("splits an event crossing midnight into two days", () => {
    const raw = parseRawEvent(
      { start: { dateTime: "2024-01-01T22:00:00" }, end: { dateTime: "2024-01-02T01:00:00" } },
      0,
      "calendar.x",
      "#abc",
    )!;
    const segs = splitIntoSegments(raw, monday).sort((a, b) => a.day - b.day);
    expect(segs).toHaveLength(2);
    expect(segs[0]).toMatchObject({ day: 0, startMin: 1320, endMin: 1440, continuesAfter: true });
    expect(segs[1]).toMatchObject({ day: 1, startMin: 0, endMin: 60, continuesBefore: true });
  });

  it("spreads a multi-day all-day event across each covered day", () => {
    const raw = parseRawEvent(
      { start: { date: "2024-01-01" }, end: { date: "2024-01-04" } }, // exclusive -> 3 days
      0,
      "calendar.x",
      "#abc",
    )!;
    const segs = splitIntoSegments(raw, monday);
    expect(segs.map((s) => s.day)).toEqual([0, 1, 2]);
    expect(segs.every((s) => s.allDay && s.startMin === 0 && s.endMin === 1440)).toBe(true);
  });

  it("ignores events outside the visible week", () => {
    const raw = parseRawEvent(
      { start: { dateTime: "2024-02-01T10:00:00" }, end: { dateTime: "2024-02-01T11:00:00" } },
      0,
      "calendar.x",
      "#abc",
    )!;
    expect(splitIntoSegments(raw, monday)).toHaveLength(0);
  });

  it("splitAcrossDays spans an arbitrary grid (month)", () => {
    const raw = parseRawEvent(
      { start: { dateTime: "2024-01-10T09:00:00" }, end: { dateTime: "2024-01-10T10:00:00" } },
      0,
      "calendar.x",
      "#abc",
    )!;
    // 2024-01-10 is 9 days after gridStart (2024-01-01)
    const segs = splitAcrossDays(raw, monday, 42);
    expect(segs).toHaveLength(1);
    expect(segs[0].day).toBe(9);
  });
});

describe("multi-day parts", () => {
  it("tags segments of multi-day events with part/parts", () => {
    const raw = parseRawEvent(
      { summary: "Klassenfahrt", start: { date: "2024-01-02" }, end: { date: "2024-01-05" } },
      0,
      "calendar.test",
      "#123456",
    )!;
    const segs = splitAcrossDays(raw, new Date("2024-01-01T00:00:00"), 7);
    expect(segs.map((s) => s.part)).toEqual([1, 2, 3]);
    expect(segs.every((s) => s.parts === 3)).toBe(true);
  });

  it("leaves single-day events without part info", () => {
    const raw = parseRawEvent(
      {
        summary: "Kurz",
        start: { dateTime: "2024-01-02T10:00:00" },
        end: { dateTime: "2024-01-02T11:00:00" },
      },
      0,
      "calendar.test",
      "#123456",
    )!;
    const segs = splitAcrossDays(raw, new Date("2024-01-01T00:00:00"), 7);
    expect(segs[0].parts).toBeUndefined();
  });
});

describe("layoutDayColumns", () => {
  it("gives non-overlapping events a single column", () => {
    const out = layoutDayColumns([seg(0, 600, 660), seg(0, 700, 760)]);
    expect(out.every((e) => e.cols === 1 && e.col === 0)).toBe(true);
  });

  it("places two overlapping events side by side", () => {
    const out = layoutDayColumns([seg(0, 600, 720), seg(0, 660, 780)]);
    expect(out.every((e) => e.cols === 2)).toBe(true);
    expect(new Set(out.map((e) => e.col))).toEqual(new Set([0, 1]));
  });

  it("reuses a column after the first event ends", () => {
    // A 9-10, B 9-11, C 10-11 -> A and C share col 0, B is col 1; cols=2
    const out = layoutDayColumns([seg(0, 540, 600), seg(0, 540, 660), seg(0, 600, 660)]);
    expect(Math.max(...out.map((e) => e.cols))).toBe(2);
  });

  it("starts a fresh cluster after a gap", () => {
    const out = layoutDayColumns([seg(0, 540, 600), seg(0, 545, 605), seg(0, 700, 760)]);
    const last = out.find((e) => e.startMin === 700)!;
    expect(last.cols).toBe(1);
    expect(last.col).toBe(0);
  });

  it("stretches events into free columns to the right", () => {
    // A 9:00-11:40 col0, B+C 9:00-10:00 col1/col2 (3 columns), then
    // D 10:10-11:00 lands in col1 and may stretch across the free col2.
    const out = layoutDayColumns([
      seg(0, 540, 700),
      seg(0, 540, 600),
      seg(0, 540, 600),
      seg(0, 610, 660),
    ]);
    // sort puts the shorter 9-10 events first: B col0, C col1, A col2, D col0
    const a = out.find((e) => e.endMin === 700)!;
    const d = out.find((e) => e.startMin === 610)!;
    expect(a.col).toBe(2);
    expect(a.span).toBe(1); // last column, nothing to stretch into
    expect(d.col).toBe(0);
    expect(d.cols).toBe(3);
    expect(d.span).toBe(2); // col1 is free during 10:10-11:00, col2 blocked by A
  });

  it("tags overlapping events with a shared cluster id and separates gaps", () => {
    // Two overlapping (one cluster) then a gap event (a new cluster).
    const out = layoutDayColumns([seg(0, 540, 660), seg(0, 600, 720), seg(0, 800, 860)]);
    const overlapping = out.filter((e) => e.startMin < 720);
    const gapEvent = out.find((e) => e.startMin === 800)!;
    expect(new Set(overlapping.map((e) => e.cluster)).size).toBe(1);
    expect(gapEvent.cluster).not.toBe(overlapping[0].cluster);
  });
});

describe("dragTimes", () => {
  const at = (h: number, m = 0) => new Date(2024, 0, 1, h, m, 0, 0);

  it("moves start+end together, snapped to grid", () => {
    const { start, end } = dragTimes(at(9, 0), at(10, 0), 22, "move", 30);
    expect(start.getHours()).toBe(9);
    expect(start.getMinutes()).toBe(30); // +22 min -> snaps to 30
    expect(end.getHours()).toBe(10);
    expect(end.getMinutes()).toBe(30); // duration (60) preserved
  });

  it("snaps an odd start onto the grid when moving", () => {
    const { start } = dragTimes(at(9, 7), at(9, 52), 5, "move", 15);
    // 9:07 + 5 = 9:12 -> nearest 15 -> 9:15
    expect(start.getMinutes()).toBe(15);
  });

  it("resizes the end only and keeps a minimum duration", () => {
    const grown = dragTimes(at(9, 0), at(9, 30), 40, "resize", 30);
    expect(grown.start.getTime()).toBe(at(9, 0).getTime());
    expect(grown.end.getHours()).toBe(10); // 30 + 40 -> 60 (snapped)
    const shrunk = dragTimes(at(9, 0), at(9, 45), -60, "resize", 30);
    expect((shrunk.end.getTime() - shrunk.start.getTime()) / 60000).toBe(30); // floored
  });
});

describe("detectDayAlerts", () => {
  const seg = (personIdx: number, startMin: number, endMin: number, title = "T") =>
    ({
      personIdx,
      startMin,
      endMin,
      title,
      day: 0,
      allDay: false,
      color: "#000",
      continuesBefore: false,
      continuesAfter: false,
      ref: {} as never,
    }) as never;

  it("flags two events of the same person that overlap", () => {
    const out = detectDayAlerts([seg(0, 600, 720, "Sport"), seg(0, 660, 780, "Arzt")], {
      persons: [0],
      gapMin: 0,
    });
    expect(out).toHaveLength(1);
    expect(out[0].kind).toBe("conflict");
    expect(out[0].startMin).toBe(660); // the overlapping window only
    expect(out[0].endMin).toBe(720);
    expect(out[0].titles).toEqual(["Sport", "Arzt"]);
  });

  it("does not flag events that merely touch", () => {
    const out = detectDayAlerts([seg(0, 600, 660), seg(0, 660, 720)], { persons: [0], gapMin: 0 });
    expect(out).toEqual([]);
  });

  it("flags a gap between two events once it reaches the threshold", () => {
    const evs = [seg(0, 480, 600, "Schule"), seg(0, 720, 780, "Turnen")];
    expect(detectDayAlerts(evs, { persons: [0], gapMin: 60 })).toMatchObject([
      { kind: "gap", startMin: 600, endMin: 720, personIdx: 0 },
    ]);
    // a higher threshold stays quiet, and 0 turns the check off entirely
    expect(detectDayAlerts(evs, { persons: [0], gapMin: 180 })).toEqual([]);
    expect(detectDayAlerts(evs, { persons: [0], gapMin: 0 })).toEqual([]);
  });

  it("measures a gap from the latest end, not from the previous event", () => {
    // a long event swallows a short one; the gap starts when the long one ends
    const out = detectDayAlerts(
      [seg(0, 480, 720, "OGS"), seg(0, 540, 570, "Pause"), seg(0, 840, 900, "Turnen")],
      { persons: [0], gapMin: 60 },
    );
    const gap = out.filter((a) => a.kind === "gap");
    expect(gap).toMatchObject([{ startMin: 720, endMin: 840 }]);
  });

  it("reports the window in which every person is out", () => {
    const out = detectDayAlerts([seg(0, 540, 720), seg(1, 600, 780)], {
      persons: [0, 1],
      gapMin: 0,
    });
    expect(out).toMatchObject([{ kind: "empty", startMin: 600, endMin: 720 }]);
  });

  it("merges adjoining nobody-home stretches into one window", () => {
    // person 1 hands over from one event to the next without a break
    const out = detectDayAlerts([seg(0, 540, 780), seg(1, 600, 660), seg(1, 660, 720)], {
      persons: [0, 1],
      gapMin: 0,
    });
    expect(out.filter((a) => a.kind === "empty")).toMatchObject([{ startMin: 600, endMin: 720 }]);
  });

  it("stays silent about nobody-home for a single person", () => {
    expect(detectDayAlerts([seg(0, 540, 720)], { persons: [0], gapMin: 0 })).toEqual([]);
  });

  it("drops windows that are already over", () => {
    const evs = [seg(0, 480, 540), seg(0, 660, 720), seg(0, 900, 960)];
    const all = detectDayAlerts(evs, { persons: [0], gapMin: 60 });
    expect(all).toHaveLength(2);
    const later = detectDayAlerts(evs, { persons: [0], gapMin: 60, nowMin: 780 });
    expect(later).toMatchObject([{ startMin: 720, endMin: 900 }]);
  });

  it("ignores all-day events", () => {
    const allDay = { ...(seg(0, 0, 1440, "Ferien") as object), allDay: true } as never;
    expect(detectDayAlerts([allDay, seg(0, 600, 660)], { persons: [0], gapMin: 60 })).toEqual([]);
  });
});

describe("daylight saving time", () => {
  // The suite runs in Europe/Berlin. 2026-10-25 is the day the clocks go back:
  // that calendar day is 25 hours long, 2026-03-29 is 23 hours long.
  const DST_BACK = new Date(2026, 9, 25);
  const DST_FORWARD = new Date(2026, 2, 29);

  it("steps a whole calendar day even when that day is 25 hours", () => {
    expect(addDays(new Date(2026, 9, 24), 1).getDate()).toBe(25);
    expect(addDays(DST_BACK, 1).getDate()).toBe(26);
    expect(addDays(DST_BACK, 1).getHours()).toBe(0);
  });

  it("steps a whole calendar day even when that day is 23 hours", () => {
    expect(addDays(DST_FORWARD, 1).getDate()).toBe(30);
    expect(addDays(DST_FORWARD, 1).getHours()).toBe(0);
  });

  it("counts calendar days across a switch, not 24-hour blocks", () => {
    expect(daysBetween(new Date(2026, 9, 24), new Date(2026, 9, 26))).toBe(2);
    expect(daysBetween(new Date(2026, 2, 28), new Date(2026, 2, 30))).toBe(2);
    expect(daysBetween(DST_BACK, DST_BACK)).toBe(0);
  });

  it("builds a month grid without a repeated day (#62)", () => {
    // the October 2026 grid starts Monday 28 September
    const gridStart = new Date(2026, 8, 28);
    const days = Array.from({ length: 35 }, (_, d) => addDays(gridStart, d).getDate());
    // the switch falls on the 25th; the day after it must be the 26th
    const i = days.indexOf(25);
    expect(days[i + 1]).toBe(26);
    // and every column keeps its weekday
    Array.from({ length: 35 }, (_, d) => addDays(gridStart, d)).forEach((date, d) => {
      expect(date.getDay()).toBe((1 + d) % 7); // grid starts on a Monday
    });
  });

  it("puts an event on the switch day into the right bucket", () => {
    const raw = {
      personIdx: 0,
      calendar: "calendar.a",
      summary: "Brunch",
      allDay: false,
      start: new Date(2026, 9, 25, 11, 0),
      end: new Date(2026, 9, 25, 13, 0),
      color: "#000",
    } as never;
    // grid of the week containing the switch, starting Monday 19 October
    const segs = splitAcrossDays(raw, new Date(2026, 9, 19), 7);
    expect(segs).toHaveLength(1);
    expect(segs[0].day).toBe(6); // Sunday the 25th
    expect(segs[0].startMin).toBe(660);
  });

  it("does not turn a single 25-hour day into a two-day event", () => {
    const raw = {
      personIdx: 0,
      calendar: "calendar.a",
      summary: "Ferientag",
      allDay: true,
      start: new Date(2026, 9, 25),
      end: new Date(2026, 9, 26), // all-day ends exclusive
      color: "#000",
    } as never;
    const segs = splitAcrossDays(raw, new Date(2026, 9, 19), 7);
    expect(segs).toHaveLength(1);
    expect(segs[0].parts).toBeUndefined(); // one day, so no "(1/2)"
  });

  it("ends an all-day event without an end date at the next midnight, also on a 25-hour day", () => {
    const raw = parseRawEvent({ summary: "Ferien", start: { date: "2026-10-25" } }, 0, "c", "#000");
    expect(raw?.end).toEqual(new Date(2026, 9, 26));
  });

  it("does the same when the end date is not after the start", () => {
    const raw = parseRawEvent(
      { summary: "Ferien", start: { date: "2026-10-25" }, end: { date: "2026-10-25" } },
      0,
      "c",
      "#000",
    );
    expect(raw?.end).toEqual(new Date(2026, 9, 26));
  });

  it("labels a week starting on the Sunday of the change with its real last day", () => {
    const hass = { locale: { language: "de" } };
    // Sunday 25 Oct + 6 days is Saturday 31 Oct (6 × 24 h would end on Friday 30 Oct, 23:00)
    expect(formatWeekRange(hass, DST_BACK)).toBe(
      new Intl.DateTimeFormat("de", { day: "numeric", month: "short" }).format(DST_BACK) +
        " – " +
        new Intl.DateTimeFormat("de", { day: "numeric", month: "short" }).format(
          new Date(2026, 9, 31),
        ),
    );
  });
});

describe("buildRrule", () => {
  it("is empty for a single event", () => {
    expect(buildRrule("", "2026-12-18", false)).toBe("");
  });
  it("repeats without end when no last day is given", () => {
    expect(buildRrule("WEEKLY", "", false)).toBe("FREQ=WEEKLY");
    expect(buildRrule("BIWEEKLY", "", false)).toBe("FREQ=WEEKLY;INTERVAL=2");
    expect(buildRrule("BIWEEKLY", "2030-05-01", true)).toBe(
      "FREQ=WEEKLY;INTERVAL=2;UNTIL=20300501",
    );
  });
  it("ends an all-day series on a plain date", () => {
    expect(buildRrule("YEARLY", "2030-05-01", true)).toBe("FREQ=YEARLY;UNTIL=20300501");
  });
  it("ends a timed series at the end of that local day, in UTC", () => {
    // Berlin: winter UTC+1, summer UTC+2
    expect(buildRrule("DAILY", "2026-12-18", false)).toBe("FREQ=DAILY;UNTIL=20261218T225959Z");
    expect(buildRrule("DAILY", "2026-07-01", false)).toBe("FREQ=DAILY;UNTIL=20260701T215959Z");
  });
});

describe("liveToApiEvent", () => {
  it("wraps pushed start/end like the REST API does", () => {
    expect(
      liveToApiEvent({
        summary: "A",
        start: "2026-09-11T09:00:00+02:00",
        end: "2026-09-11T10:00:00+02:00",
        all_day: false,
      }),
    ).toMatchObject({
      start: { dateTime: "2026-09-11T09:00:00+02:00" },
      end: { dateTime: "2026-09-11T10:00:00+02:00" },
    });
    expect(
      liveToApiEvent({ summary: "B", start: "2026-09-11", end: "2026-09-12", all_day: true }),
    ).toMatchObject({
      start: { date: "2026-09-11" },
      end: { date: "2026-09-12" },
    });
  });
  it("leaves an event already in REST shape alone", () => {
    const ev = { summary: "C", start: { date: "2026-09-11" }, end: { date: "2026-09-12" } };
    expect(liveToApiEvent(ev)).toBe(ev);
  });
});

describe("detectLate", () => {
  const now = new Date(2026, 8, 11, 10, 20);
  const at = (summary: string, h: number, m: number, location?: string, personIdx = 0) =>
    ({
      personIdx,
      calendar: "c",
      summary,
      location,
      allDay: false,
      start: new Date(2026, 8, 11, h, m),
      end: new Date(2026, 8, 11, h + 1, m),
      color: "",
    }) as RawEvent;

  it("warns when an event with a place is close and the person is still home", () => {
    const w = detectLate([at("Zahnarzt", 10, 30, "Praxis Dr. Meier")], ["home"], now, 20);
    expect(w).toHaveLength(1);
    expect(w[0]).toMatchObject({ personIdx: 0, title: "Zahnarzt", location: "Praxis Dr. Meier" });
  });

  it("stays quiet when the person is away, or the event has no place or is at home", () => {
    expect(detectLate([at("Zahnarzt", 10, 30, "Praxis")], ["not_home"], now, 20)).toEqual([]);
    expect(detectLate([at("Zahnarzt", 10, 30, "Praxis")], ["Arbeit"], now, 20)).toEqual([]);
    expect(detectLate([at("Telefonat", 10, 30)], ["home"], now, 20)).toEqual([]);
    expect(detectLate([at("Homeoffice", 10, 30, "Zuhause")], ["home"], now, 20)).toEqual([]);
  });

  it("respects the lead time and a short grace after the start", () => {
    const ev = [at("Training", 11, 0, "Halle")];
    expect(detectLate(ev, ["home"], now, 20)).toEqual([]); // 40 min ahead
    expect(detectLate(ev, ["home"], now, 45)).toHaveLength(1);
    expect(detectLate([at("Kurs", 10, 15, "VHS")], ["home"], now, 20)).toHaveLength(1); // 5 min late
    expect(detectLate([at("Kurs", 10, 5, "VHS")], ["home"], now, 20)).toEqual([]); // long gone
  });

  it("names the soonest event, once per person", () => {
    const w = detectLate(
      [at("B", 10, 35, "Ort B"), at("A", 10, 25, "Ort A"), at("X", 10, 30, "Ort X", 1)],
      ["home", "home"],
      now,
      20,
    );
    expect(w.map((x) => [x.personIdx, x.title])).toEqual([
      [0, "A"],
      [1, "X"],
    ]);
  });

  it("is off with 0", () => {
    expect(detectLate([at("Zahnarzt", 10, 15, "Praxis")], ["home"], now, 0)).toEqual([]);
  });
});

describe("rides", () => {
  const ride = (summary: string, personIdx: number, h: number, m = 0, description?: string) =>
    ({
      personIdx,
      calendar: "c",
      summary,
      description,
      allDay: false,
      start: new Date(2026, 8, 11, h, m),
      end: new Date(2026, 8, 11, h, m + 30),
      color: "",
    }) as RawEvent;
  const drivers = [
    { idx: 0, name: "Anna" },
    { idx: 1, name: "Ben" },
  ];
  const opts = {
    words: RIDE_WORDS,
    drivers,
    from: new Date(2026, 8, 11),
    to: new Date(2026, 8, 12),
  };

  it("matches whole words only", () => {
    expect(hasWord("Mia abholen", RIDE_WORDS)).toBe(true);
    expect(hasWord("Pick up Leon", RIDE_WORDS)).toBe(true);
    expect(hasWord("Müll rausbringen", RIDE_WORDS)).toBe(false);
    expect(hasWord("Klassenfahrt", RIDE_WORDS)).toBe(false);
    expect(hasWord("Riders club", RIDE_WORDS)).toBe(false);
  });

  it("takes the driver named in the event, else the owner if they drive", () => {
    expect(findDriver(ride("Ben: Mia abholen", 2, 16), drivers)).toBe(1);
    expect(findDriver(ride("Mia abholen", 2, 16, 0, "fährt Anna"), drivers)).toBe(0);
    expect(findDriver(ride("Mia abholen", 0, 16), drivers)).toBe(0);
    expect(findDriver(ride("Abholen", 2, 16), drivers)).toBeUndefined();
  });

  it("warns about a ride nobody drives", () => {
    const a = detectRideAlerts([ride("Abholen", 2, 16)], opts);
    expect(a).toMatchObject([{ kind: "no_driver", personIdx: 2, title: "Abholen" }]);
  });

  it("warns when the driver is busy, and names the clash", () => {
    const busy = { ...ride("Zahnarzt", 1, 16), end: new Date(2026, 8, 11, 17) };
    const a = detectRideAlerts([ride("Ben: Mia abholen", 2, 16, 15), busy], opts);
    expect(a).toMatchObject([{ kind: "driver_busy", driverIdx: 1, busyWith: "Zahnarzt" }]);
  });

  it("stays quiet when the driver is free, and ignores other days, past rides and all-day events", () => {
    const free = ride("Ben: Mia abholen", 2, 16);
    const later = { ...ride("Zahnarzt", 1, 17), end: new Date(2026, 8, 11, 18) };
    expect(detectRideAlerts([free, later], opts)).toEqual([]);
    const tomorrow = {
      ...ride("Abholen", 2, 16),
      start: new Date(2026, 8, 12, 16),
      end: new Date(2026, 8, 12, 17),
    };
    expect(detectRideAlerts([tomorrow], opts)).toEqual([]);
    expect(
      detectRideAlerts([ride("Abholen", 2, 9)], { ...opts, now: new Date(2026, 8, 11, 12) }),
    ).toEqual([]);
    expect(detectRideAlerts([{ ...ride("Abholen", 2, 0), allDay: true }], opts)).toEqual([]);
  });

  it("does not count a ride that someone else drives as the owner being busy", () => {
    const annaDrives = ride("Anna: Ben abholen", 1, 16);
    const benDrives = ride("Ben: Mia abholen", 2, 16);
    expect(detectRideAlerts([annaDrives, benDrives], opts)).toEqual([]);
  });

  it("uses custom words", () => {
    expect(detectRideAlerts([ride("Taxi Mia", 2, 16)], { ...opts, words: ["taxi"] })).toHaveLength(
      1,
    );
    expect(detectRideAlerts([ride("Mia abholen", 2, 16)], { ...opts, words: ["taxi"] })).toEqual(
      [],
    );
  });
});

describe("birthdayAge", () => {
  const on = new Date(2026, 9, 16);
  it("reads the year of birth and drops it from the title", () => {
    expect(birthdayAge("Geburtstag Oma (1946)", on)).toEqual({ title: "Geburtstag Oma", age: 80 });
    expect(birthdayAge("Grandma's birthday ( *1946 )", on)).toEqual({
      title: "Grandma's birthday",
      age: 80,
    });
    expect(birthdayAge("🎂 Max (2019)", on)).toEqual({ title: "🎂 Max", age: 7 });
    expect(birthdayAge("Max *2019", on)).toEqual({ title: "Max", age: 7 });
  });

  it("leaves other years and implausible ages alone", () => {
    expect(birthdayAge("Klassentreffen (1996)", on)).toBeNull(); // no birthday
    expect(birthdayAge("Geburtstag Oma", on)).toBeNull(); // no year
    expect(birthdayAge("Geburtstag Ida (2026)", on)).toBeNull(); // born this year
    expect(birthdayAge("Geburtstag (2031)", on)).toBeNull(); // future
    expect(birthdayAge("Birthday (1850)", on)).toBeNull(); // 176
  });

  it("counts the age in the year of the event, not today", () => {
    expect(birthdayAge("Geburtstag Oma (1946)", new Date(2027, 0, 3))?.age).toBe(81);
  });
});

describe("afterPrefix / claimsFor", () => {
  it("matches case-insensitively at a word boundary and drops the separator", () => {
    expect(afterPrefix("Ben - conference", "ben")).toBe("conference");
    expect(afterPrefix("  BEN: dentist", "Ben")).toBe("dentist");
    expect(afterPrefix("Ben|gym", "Ben ")).toBe("gym");
    expect(afterPrefix("Ben", "Ben")).toBe("");
    expect(afterPrefix("Benno visit", "Ben")).toBeNull();
    expect(afterPrefix("Visit Ben", "Ben")).toBeNull();
    expect(afterPrefix("Ben - x", "  ")).toBeNull();
  });

  it("reads prefixes from a list or a comma-separated string", () => {
    expect(prefixList(["Mia", " Mía "])).toEqual(["Mia", "Mía"]);
    expect(prefixList("Mia, Mía,")).toEqual(["Mia", "Mía"]);
    expect(prefixList(undefined)).toEqual([]);
  });

  it("gives a title to every person whose prefix matches", () => {
    const persons = [{}, { claim_prefix: "Mia" }, { claim_prefix: ["Ben", "Mia"] }];
    expect(claimsFor("Mia: swim", persons)).toEqual([
      { idx: 1, rest: "swim" },
      { idx: 2, rest: "swim" },
    ]);
    expect(claimsFor("ben - gym", persons)).toEqual([{ idx: 2, rest: "gym" }]);
    expect(claimsFor("Dinner", persons)).toEqual([]);
  });

  it("splits several people's flags at the start of a title", () => {
    expect(flagGroup("R+B: Einkaufen")).toEqual({ flags: ["r", "b"], rest: "Einkaufen" });
    expect(flagGroup("B/R - Kino")).toEqual({ flags: ["b", "r"], rest: "Kino" });
    expect(flagGroup("R & B Essen")).toEqual({ flags: ["r", "b"], rest: "Essen" });
    expect(flagGroup("R / B: Arzt")).toEqual({ flags: ["r", "b"], rest: "Arzt" });
    expect(flagGroup("Lea, Noah: Kino")).toEqual({ flags: ["lea", "noah"], rest: "Kino" });
    expect(flagGroup("Zoé und Lina: Urlaub")).toEqual({
      flags: ["zoe", "lina"],
      rest: "Urlaub",
    });
    // one flag, or "/" ending a single flag, is no group
    expect(flagGroup("R: Paket / Brief abholen")).toBeNull();
    expect(flagGroup("R/ Arzt")).toBeNull();
    expect(flagGroup("Dinner")).toBeNull();
  });

  it("works for the ways families write flags, in every language of the card", () => {
    // brackets in front or at the end
    expect(flagGroup("[R] Zahnarzt")).toEqual({ flags: ["r"], rest: "Zahnarzt" });
    expect(flagGroup("(R+B): Einkaufen")).toEqual({ flags: ["r", "b"], rest: "Einkaufen" });
    expect(flagGroup("Paket abholen (R)")).toEqual({ flags: ["r"], rest: "Paket abholen" });
    expect(flagGroup("Kino [B/R]")).toEqual({ flags: ["b", "r"], rest: "Kino" });
    // "and" in the card's languages
    for (const and of ["und", "and", "en", "et", "y"])
      expect(flagGroup(`Ana ${and} Tom: Kino`)?.flags).toEqual(["ana", "tom"]);
    // names with hyphen or apostrophe, emoji as flags
    expect(flagGroup("Anna-Lena+Tom: Kino")?.flags).toEqual(["anna-lena", "tom"]);
    expect(flagGroup("O'Brien & Mia - Zoo")?.flags).toEqual(["o'brien", "mia"]);
    expect(flagGroup("👩+👨: Elternabend")?.flags).toEqual(["👩", "👨"]);
    // a bracket that is part of the text is not a flag on its own
    expect(flagGroup("(Opa)")).toEqual({ flags: ["opa"], rest: "" });
    expect(flagGroup("Arzt (Dr. Weber, Raum 3)")).toBeNull();
    // a comma or "and" in a plain sentence is no flag group: it needs ":" or " - "
    expect(flagGroup("Mia, bitte Oma anrufen")).toBeNull();
    expect(flagGroup("Juan y María van al cine")).toBeNull();
    expect(flagGroup("Mia, Tom - Kino")?.flags).toEqual(["mia", "tom"]);
    expect(flagGroup("R & B Essen")?.flags).toEqual(["r", "b"]);
  });

  it("ignores case and accents", () => {
    expect(afterFlag("Zoé: Arzt", "zoe")).toBe("Arzt");
    expect(afterFlag("Zoe: Arzt", "Zoé")).toBe("Arzt");
    expect(afterFlag("ZOË & Tom: Kino", "zoe")).toBe("Kino");
    expect(afterFlag("Kino (Zoé)", "Zoe")).toBe("Kino");
  });

  it("finds a person's bare flag alone or in a group, typed with or without punctuation", () => {
    for (const flag of ["R", "R:", "r/"]) {
      expect(afterFlag("R: Paket abholen", flag)).toBe("Paket abholen");
      expect(afterFlag("R/ Arzt", flag)).toBe("Arzt");
      expect(afterFlag("B+R: Kino", flag)).toBe("Kino");
      expect(afterFlag("R & B - Essen", flag)).toBe("Essen");
    }
    expect(afterFlag("B: Sport", "R")).toBeNull();
    expect(afterFlag("Rita kommt", "R")).toBeNull();
    expect(afterFlag("RB: Termin", "R")).toBeNull();
    // a typed "R:" does not catch words that merely start with R
    expect(afterFlag("R-Klasse Elternabend", "R:")).toBeNull();
    expect(afterFlag("R - Elternabend", "R:")).toBe("Elternabend");
    expect(afterFlag("Lea, Noah: Kino", "Noah")).toBe("Kino");
  });

  it("reads several flags separated by ; or , and tries the longest first", () => {
    expect(prefixList("R:; R/; R+B; R/B; B+R")).toEqual(["R:", "R/", "R+B", "R/B", "B+R"]);
    const flags = "R:; R/; R+B; R/B; B+R";
    expect(afterAnyPrefix("R: Paket abholen", flags)).toBe("Paket abholen");
    expect(afterAnyPrefix("R/ Arzt", flags)).toBe("Arzt");
    expect(afterAnyPrefix("B+R: Kino", flags)).toBe("Kino");
    // "R+B" is longer than a plain "R" and is taken whole
    expect(afterAnyPrefix("R+B: Einkaufen", "R; R+B")).toBe("Einkaufen");
    expect(afterAnyPrefix("B: Sport", flags)).toBeNull();
    expect(afterAnyPrefix("Rita kommt", "R")).toBeNull();
    expect(afterAnyPrefix("anything", undefined)).toBeNull();
  });
});

describe("parseQuickAdd", () => {
  const names = ["Zoé", "Lina", "Ben", "Mia"];
  const fri = new Date(2026, 8, 11, 10, 20); // Friday
  const day = (d: Date | undefined) =>
    d
      ? `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`
      : "";
  const q = (t: string) => {
    const r = parseQuickAdd(t, names, fri);
    return { ...r, date: day(r.date) };
  };

  it("reads person, weekday and time", () => {
    expect(q("Ben Fußball Samstag 11 Uhr")).toEqual({
      person: 2,
      title: "Fußball",
      date: "2026-09-12",
      startMin: 660,
      repeat: "",
    });
  });

  it("knows heute, morgen and übermorgen, and today/tomorrow", () => {
    expect(q("Zahnarzt heute 9:15").date).toBe("2026-09-11");
    expect(q("Mia Schwimmen morgen 17:30")).toMatchObject({
      person: 3,
      date: "2026-09-12",
      startMin: 1050,
    });
    expect(q("Oma übermorgen").date).toBe("2026-09-13");
    expect(q("dentist tomorrow at 3pm")).toMatchObject({
      title: "Dentist",
      date: "2026-09-12",
      startMin: 900,
    });
  });

  it("takes the weekday from today on, and next week for 'nächsten'", () => {
    expect(q("Markt Freitag").date).toBe("2026-09-11");
    expect(q("Markt nächsten Freitag").date).toBe("2026-09-18");
    expect(q("Elternabend Montag 19:30").date).toBe("2026-09-14");
  });

  it("reads dates, rolling a past one into next year", () => {
    expect(q("Zoé Zahnarzt 8.1. 9:15")).toMatchObject({
      person: 0,
      date: "2027-01-08",
      startMin: 555,
    });
    expect(q("Fest 24.12.2026").date).toBe("2026-12-24");
    expect(q("Fest 2026-10-03").date).toBe("2026-10-03");
    expect(q("Quatsch 31.2.").date).toBe("");
  });

  it("reads repeats", () => {
    expect(q("Mia Schwimmen jeden Dienstag 17:30")).toMatchObject({
      title: "Schwimmen",
      repeat: "WEEKLY",
      date: "2026-09-15",
    });
    expect(q("Müll alle 2 Wochen Freitag")).toMatchObject({ title: "Müll", repeat: "BIWEEKLY" });
    expect(q("bins every other week")).toMatchObject({ title: "Bins", repeat: "BIWEEKLY" });
    expect(q("Ben Training dienstags 18 Uhr")).toMatchObject({
      repeat: "WEEKLY",
      date: "2026-09-15",
    });
    expect(q("Tabletten täglich 8 Uhr").repeat).toBe("DAILY");
  });

  it("keeps a second name in the title", () => {
    expect(q("Lina und Zoé Kino morgen 20 Uhr")).toMatchObject({ person: 1, title: "Zoé Kino" });
  });

  it("does not take ordinary words for weekdays or times", () => {
    // "do" (Thursday) and "so" are German words; a bare number is no time
    expect(q("So ein Tag")).toMatchObject({ title: "So ein Tag", date: "" });
    expect(q("3 Kuchen backen").title).toBe("3 Kuchen backen");
    expect(q("3 Kuchen backen").startMin).toBeUndefined();
    expect(q("Arzt am Do 10 Uhr")).toMatchObject({
      title: "Arzt",
      date: "2026-09-17",
      startMin: 600,
    });
  });

  it("is all-day without a time, and has no date without a day", () => {
    expect(q("Ben Ausflug Samstag").date).toBe("2026-09-12");
    expect(q("Ben Ausflug Samstag").startMin).toBeUndefined();
    expect(q("Ben irgendwas")).toMatchObject({ person: 2, title: "Irgendwas", date: "" });
  });
});

describe("ingredientLines", () => {
  it("takes bullet lines", () => {
    expect(ingredientLines("Lecker!\n- 500 g Linsen\n• 2 Karotten\n* Würstchen")).toEqual([
      "500 g Linsen",
      "2 Karotten",
      "Würstchen",
    ]);
  });
  it("takes the lines below a heading up to an empty line", () => {
    expect(ingredientLines("Zutaten:\nMehl\nEier\n\nAlles verrühren.")).toEqual(["Mehl", "Eier"]);
    expect(ingredientLines("Ingredients\n1. flour\n2. milk")).toEqual(["flour", "milk"]);
  });
  it("gives nothing for plain prose or no description", () => {
    expect(ingredientLines("Ein herzhafter Eintopf für kalte Tage.")).toEqual([]);
    expect(ingredientLines(undefined)).toEqual([]);
  });
});

describe("parseAiEvents", () => {
  const show = (t: unknown) =>
    parseAiEvents(t).map(
      (e) =>
        `${e.date.getFullYear()}-${e.date.getMonth() + 1}-${e.date.getDate()} ${e.startMin ?? "-"}-${e.endMin ?? "-"} ${e.title}${e.person ? ` (${e.person})` : ""}`,
    );

  it("reads a JSON array, even wrapped in prose and a code fence", () => {
    const answer =
      'Here you go:\n```json\n[{"title":"Wandertag","date":"2027-01-14","person":"Mia"},' +
      '{"title":"Basar","date":"2026-12-18","start":"16:00"}]\n```';
    expect(show(answer)).toEqual(["2026-12-18 960-- Basar", "2027-1-14 --- Wandertag (Mia)"]);
  });

  it("takes an object with an events list, also already parsed", () => {
    expect(
      show({
        events: [{ title: "Elternsprechtag", date: "2027-01-22", start: "14:00", end: "18:00" }],
      }),
    ).toEqual(["2027-1-22 840-1080 Elternsprechtag"]);
    expect(show('{"events":[{"summary":"Fest","date":"2027-06-01"}]}')).toEqual([
      "2027-6-1 --- Fest",
    ]);
  });

  it("drops what is not a real event and ignores a bad end", () => {
    expect(
      show([
        { title: "", date: "2027-01-01" },
        { title: "Kein Datum" },
        { title: "Quatsch", date: "2027-02-31" },
        { title: "Ende vor Anfang", date: "2027-03-01", start: "10:00", end: "09:00" },
        "text",
      ]),
    ).toEqual(["2027-3-1 600-- Ende vor Anfang"]);
  });

  it("gives nothing for an answer without JSON", () => {
    expect(parseAiEvents("I could not find any dates.")).toEqual([]);
    expect(parseAiEvents(undefined)).toEqual([]);
  });
});

describe("presentInWeek", () => {
  const mon = (d: string) => new Date(`${d}T00:00:00`);
  it("alternates every second week from the given one", () => {
    expect(presentInWeek("2026-09-07", 2, mon("2026-09-07"))).toBe(true);
    expect(presentInWeek("2026-09-07", 2, mon("2026-09-14"))).toBe(false);
    expect(presentInWeek("2026-09-07", 2, mon("2026-09-21"))).toBe(true);
    expect(presentInWeek("2026-09-07", 2, mon("2026-08-31"))).toBe(false); // before the anchor too
  });
  it("takes any day of the anchor week, and keeps counting over DST and the new year", () => {
    expect(presentInWeek("2026-09-10", 2, mon("2026-09-07"))).toBe(true);
    expect(presentInWeek("2026-09-07", 2, mon("2026-11-02"))).toBe(true); // after the clocks change
    expect(presentInWeek("2026-09-07", 2, mon("2026-10-26"))).toBe(false);
    expect(presentInWeek("2026-12-28", 2, mon("2027-01-11"))).toBe(true); // ISO week 53 would break parity
  });
  it("works with a Sunday week start and other rhythms", () => {
    expect(presentInWeek("2026-09-07", 2, mon("2026-09-06"))).toBe(true);
    expect(presentInWeek("2026-09-07", 3, mon("2026-09-28"))).toBe(true);
    expect(presentInWeek("2026-09-07", 3, mon("2026-09-21"))).toBe(false);
  });
  it("stays visible when the setting makes no sense", () => {
    expect(presentInWeek("bald", 2, mon("2026-09-14"))).toBe(true);
    expect(presentInWeek("2026-09-07", 0, mon("2026-09-14"))).toBe(true);
  });
});

describe("presentState", () => {
  it("knows the usual 'here' states", () => {
    for (const s of ["on", "home", "true", "yes", "1", "2"]) expect(presentState(s)).toBe(true);
    for (const s of ["off", "not_home", "false", "0", "away"]) expect(presentState(s)).toBe(false);
  });
  it("uses the wanted states when given", () => {
    expect(presentState("Papa", ["Mama", "Papa"])).toBe(true);
    expect(presentState("Mama", "papa")).toBe(false);
  });
  it("keeps the person visible while the entity is unknown", () => {
    expect(presentState(undefined)).toBe(true);
    expect(presentState("unavailable")).toBe(true);
  });
});

describe("Mealie answers", () => {
  const plan = {
    mealplan: [
      {
        mealplan_date: "2026-12-16",
        entry_type: "dinner",
        recipe: { recipe_id: "r1", name: "Linsensuppe" },
      },
      {
        mealplan_date: "2026-12-16",
        entry_type: "lunch",
        recipe: { recipe_id: "r2", name: "Pfannkuchen" },
      },
      {
        mealplan_date: "2026-12-17",
        entry_type: "dinner",
        recipe: { recipe_id: "r3", name: "Pizza" },
      },
      { mealplan_date: "2026-12-18", entry_type: "dinner", title: "Reste", recipe: null },
    ],
  };
  it("finds the recipe of the meal by day and name", () => {
    expect(mealieRecipeId(plan, "2026-12-16", "Linsensuppe")).toBe("r1");
    expect(mealieRecipeId(plan, "2026-12-16", "pfannkuchen")).toBe("r2");
    expect(mealieRecipeId(plan, "2026-12-17", "Something else")).toBe("r3"); // the only one that day
    expect(mealieRecipeId(plan, "2026-12-16", "Something else")).toBeUndefined(); // two, none fits
    expect(mealieRecipeId(plan, "2026-12-18", "Reste")).toBeUndefined(); // a note, no recipe
    expect(mealieRecipeId(undefined, "2026-12-16", "x")).toBeUndefined();
  });
  it("turns ingredients into shopping-list lines", () => {
    const recipe = {
      recipe: {
        ingredients: [
          { food: { name: "Linsen" }, display: "500 g Linsen", note: "" },
          { food: null, display: "2 Karotten", note: "" },
          { food: null, display: null, original_text: "1 Prise Salz", note: "" },
          { food: { name: "linsen" }, display: "100 g Linsen", note: "" },
          { food: null, display: "", note: "" },
        ],
      },
    };
    expect(mealieIngredients(recipe)).toEqual(["Linsen", "2 Karotten", "1 Prise Salz"]);
    expect(mealieIngredients({})).toEqual([]);
  });
});
