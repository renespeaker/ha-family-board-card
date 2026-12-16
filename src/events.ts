/* ------------------------------------------------------------------ */
/*  Pure calendar-event logic (no DOM / no hass) — unit-testable.      */
/* ------------------------------------------------------------------ */

export const DAY_MS = 86400000;

/**
 * Same clock time, `days` calendar days later. Deliberately not
 * `+ days * DAY_MS`: on the day a daylight-saving change falls, a calendar day
 * is 23 or 25 hours long, and adding a flat 24 hours lands on the wrong date.
 * That is what produced two "25"s in the October 2026 month grid.
 */
export function addDays(date: Date, days: number): Date {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
}

/** Wall-clock minutes since midnight - not elapsed time. */
function minutesOfDay(d: Date): number {
  return d.getHours() * 60 + d.getMinutes();
}

/** Whole calendar days from `from` to `to`, DST-proof (both are floored). */
export function daysBetween(from: Date, to: Date): number {
  const a = new Date(from);
  a.setHours(0, 0, 0, 0);
  const b = new Date(to);
  b.setHours(0, 0, 0, 0);
  // rounding absorbs the 23/25-hour days a plain division would trip over
  return Math.round((b.getTime() - a.getTime()) / DAY_MS);
}

/**
 * Events pushed by `calendar/event/subscribe` carry start/end as plain ISO
 * strings plus `all_day`; the REST API wraps them as {dateTime} / {date}.
 * Bring a pushed event into the REST shape, so one parser serves both.
 */
export function liveToApiEvent(ev: any): any {
  if (!ev || typeof ev.start !== "string") return ev;
  const wrap = (v: string) =>
    ev.all_day === true || /^\d{4}-\d{2}-\d{2}$/.test(v) ? { date: v } : { dateTime: v };
  return {
    ...ev,
    start: wrap(ev.start),
    end: wrap(typeof ev.end === "string" ? ev.end : ev.start),
  };
}

export type RepeatFreq = "" | "DAILY" | "WEEKLY" | "BIWEEKLY" | "MONTHLY" | "YEARLY";

/**
 * RRULE for a new series: "FREQ=WEEKLY", optionally ending on `until`
 * ("BIWEEKLY" is every second week: FREQ=WEEKLY;INTERVAL=2)
 * (a local date, "YYYY-MM-DD", inclusive). RFC 5545 wants UNTIL in the same
 * kind as the start: a plain date for all-day events, otherwise a UTC moment -
 * here the end of that local day, so the last occurrence that day still counts.
 */
export function buildRrule(freq: RepeatFreq, until: string, allDay: boolean): string {
  if (!freq) return "";
  let rule = freq === "BIWEEKLY" ? "FREQ=WEEKLY;INTERVAL=2" : `FREQ=${freq}`;
  if (until) {
    if (allDay) {
      rule += `;UNTIL=${until.replace(/-/g, "")}`;
    } else {
      const [y, m, d] = until.split("-").map(Number);
      const end = new Date(y, m - 1, d, 23, 59, 59);
      rule += `;UNTIL=${end
        .toISOString()
        .replace(/[-:]/g, "")
        .replace(/\.\d{3}/, "")}`;
    }
  }
  return rule;
}

/**
 * Compute new start/end for a drag (move) or resize gesture.
 * `deltaMin` is the raw dragged offset in minutes; the result snaps to the
 * `gridMin` raster (absolute, from midnight of the event's day) and keeps a
 * minimum duration of one grid step.
 */
export function dragTimes(
  origStart: Date,
  origEnd: Date,
  deltaMin: number,
  mode: "move" | "resize",
  gridMin: number,
): { start: Date; end: Date } {
  const grid = Math.max(1, gridMin);
  const midnight = new Date(origStart);
  midnight.setHours(0, 0, 0, 0);
  const base = midnight.getTime();
  const startMin = (origStart.getTime() - base) / 60000;
  const durMin = (origEnd.getTime() - origStart.getTime()) / 60000;
  if (mode === "move") {
    const snapped = Math.round((startMin + deltaMin) / grid) * grid;
    const start = new Date(base + snapped * 60000);
    return { start, end: new Date(start.getTime() + durMin * 60000) };
  }
  // resize: keep start, move the end; floor the duration at one grid step
  let newDur = Math.round((durMin + deltaMin) / grid) * grid;
  if (newDur < grid) newDur = grid;
  return { start: origStart, end: new Date(origStart.getTime() + newDur * 60000) };
}

/** A raw event as returned by HA, kept so we can edit/delete it. */
export interface RawEvent {
  personIdx: number;
  calendar: string;
  uid?: string;
  recurrence_id?: string;
  rrule?: string;
  summary: string;
  source?: string; // the title as the calendar has it, before any clean-up (the dialog edits this)
  description?: string;
  location?: string;
  allDay: boolean;
  start: Date; // absolute start
  end: Date; // absolute end (exclusive)
  color: string;
  tentative?: boolean; // provisional event (dashed styling)
  private?: boolean; // details withheld: title "Private", no place, no dialog
}

/** A per-day display segment derived from a RawEvent. */
export interface BoardEvent {
  ref: RawEvent;
  personIdx: number;
  day: number; // 0 = Monday, within the current week
  startMin: number; // minutes from midnight of `day`
  endMin: number; // minutes from midnight of `day` (1440 = end of day)
  title: string;
  location?: string;
  allDay: boolean;
  color: string;
  continuesBefore: boolean;
  continuesAfter: boolean;
  part?: number; // 1-based day index for multi-day events ("day 2 of 5")
  parts?: number; // total days of a multi-day event; unset when single-day
}

/** A timed segment with its side-by-side overlap placement. */
export interface LaidOutEvent extends BoardEvent {
  col: number; // 0-based column within an overlap cluster
  cols: number; // total columns in that cluster
  span: number; // how many columns this event may stretch across (>= 1)
  cluster: number; // id of the overlap cluster this event belongs to
}

/** Normalize a HA calendar API item into an absolute-time RawEvent. */
export function parseRawEvent(
  ev: any,
  personIdx: number,
  calendar: string,
  color: string,
): RawEvent | null {
  const allDay = !ev?.start?.dateTime;
  let start: Date;
  let end: Date;
  if (allDay) {
    // All-day: dates are timezone-naive; end is EXCLUSIVE.
    if (!ev?.start?.date) return null;
    start = new Date(`${ev.start.date}T00:00:00`);
    end = ev.end?.date ? new Date(`${ev.end.date}T00:00:00`) : addDays(start, 1);
  } else {
    start = new Date(ev.start.dateTime);
    end = new Date(ev.end?.dateTime ?? ev.start.dateTime);
  }
  if (isNaN(start.getTime()) || isNaN(end.getTime())) return null;
  if (end.getTime() <= start.getTime()) {
    end = allDay ? addDays(start, 1) : new Date(start.getTime() + 60000);
  }
  return {
    personIdx,
    calendar,
    uid: ev.uid,
    recurrence_id: ev.recurrence_id,
    rrule: ev.rrule,
    summary: ev.summary || "Termin",
    source: typeof ev.summary === "string" ? ev.summary : undefined,
    description: ev.description,
    location: ev.location,
    allDay,
    start,
    end,
    color,
    // Tentative is opt-in via `tentative_patterns` only. We deliberately do NOT
    // derive it from the calendar status: some feeds (e.g. school timetables)
    // mark every event TENTATIVE, which would make whole columns look faded.
    tentative: false,
  };
}

/** Split a RawEvent into per-day display segments within the visible week. */
export function splitIntoSegments(raw: RawEvent, monday: Date): BoardEvent[] {
  return splitAcrossDays(raw, monday, 7);
}

/**
 * Split a RawEvent into per-day segments across `numDays` days starting at
 * `gridStart`. `day` is the 0-based offset from `gridStart`. Used by the week
 * views (numDays = 7) and the month grid (numDays = weeks * 7).
 */
export function splitAcrossDays(raw: RawEvent, gridStart: Date, numDays: number): BoardEvent[] {
  const segs: BoardEvent[] = [];
  // "day X of Y" for events that span multiple calendar days
  const firstDay = new Date(raw.start);
  firstDay.setHours(0, 0, 0, 0);
  // an all-day event ends at midnight, so its last day is the day before
  const lastDay = new Date(raw.end.getTime() - 1);
  const totalParts = Math.max(1, daysBetween(firstDay, lastDay) + 1);
  for (let d = 0; d < numDays; d++) {
    const dayStart = addDays(gridStart, d);
    const dayEnd = addDays(dayStart, 1);
    const segStartMs = Math.max(raw.start.getTime(), dayStart.getTime());
    const segEndMs = Math.min(raw.end.getTime(), dayEnd.getTime());
    if (segEndMs <= segStartMs) continue;
    // Position by the wall clock, not by elapsed time: on the day the clocks go
    // back, midnight to 11:00 is twelve hours, and an 11:00 event would
    // otherwise be drawn on the 12:00 line.
    const startMin =
      raw.allDay || segStartMs <= dayStart.getTime() ? 0 : minutesOfDay(new Date(segStartMs));
    const endMin =
      raw.allDay || segEndMs >= dayEnd.getTime() ? 1440 : minutesOfDay(new Date(segEndMs));
    const part = totalParts > 1 ? daysBetween(firstDay, dayStart) + 1 : undefined;
    segs.push({
      part,
      parts: totalParts > 1 ? totalParts : undefined,
      ref: raw,
      personIdx: raw.personIdx,
      day: d,
      startMin,
      endMin: Math.min(endMin, 1440),
      title: raw.summary,
      location: raw.location,
      allDay: raw.allDay,
      color: raw.color,
      continuesBefore: raw.start.getTime() < dayStart.getTime(),
      continuesAfter: raw.end.getTime() > dayEnd.getTime(),
    });
  }
  return segs;
}

/**
 * Assign side-by-side columns to overlapping timed events so they don't
 * stack on top of each other. Events in the same "overlap cluster" share
 * the same `cols` count; each gets its own `col` index.
 */
export function layoutDayColumns(events: BoardEvent[]): LaidOutEvent[] {
  const sorted = [...events].sort((a, b) => a.startMin - b.startMin || a.endMin - b.endMin);
  const result: LaidOutEvent[] = [];
  let cluster: LaidOutEvent[] = [];
  let clusterEnd = -1;
  let clusterId = 0;
  const colEnds: number[] = [];

  const flush = () => {
    if (cluster.length) {
      const cols = Math.max(...cluster.map((e) => e.col)) + 1;
      cluster.forEach((e) => {
        e.cols = cols;
        e.cluster = clusterId;
        // Stretch into free columns to the right until we hit a column used by
        // an event that overlaps in time (Google-Calendar-style expansion).
        let limit = cols;
        for (const o of cluster) {
          if (o !== e && o.col > e.col && o.startMin < e.endMin && o.endMin > e.startMin) {
            limit = Math.min(limit, o.col);
          }
        }
        e.span = Math.max(1, limit - e.col);
      });
      clusterId++;
    }
    cluster = [];
  };

  for (const ev of sorted) {
    if (cluster.length && ev.startMin >= clusterEnd) {
      flush();
      colEnds.length = 0;
    }
    let col = colEnds.findIndex((end) => end <= ev.startMin);
    if (col === -1) {
      col = colEnds.length;
      colEnds.push(ev.endMin);
    } else {
      colEnds[col] = ev.endMin;
    }
    const laid: LaidOutEvent = { ...ev, col, cols: 1, span: 1, cluster: clusterId };
    cluster.push(laid);
    result.push(laid);
    clusterEnd = cluster.length === 1 ? ev.endMin : Math.max(clusterEnd, ev.endMin);
  }
  flush();
  return result;
}

/** A problem worth flagging for one day of the board. */
/** Someone who should be on their way (see detectLate). */
export interface LateWarning {
  personIdx: number;
  title: string;
  location: string;
  start: Date;
}

/** Places that are home anyway: an event there needs no leaving. */
const AT_HOME = /^(zu ?hause|daheim|home|at home)$/i;

/**
 * People who should be on their way: their next timed event with a place
 * starts within `leadMin` minutes (or started up to 10 minutes ago) and their
 * person entity still says they are at home. One warning per person, the
 * soonest event.
 */
export function detectLate(
  raws: RawEvent[],
  states: Array<string | undefined>,
  now: Date,
  leadMin: number,
): LateWarning[] {
  if (!(leadMin > 0)) return [];
  const t = now.getTime();
  const out: LateWarning[] = [];
  states.forEach((state, idx) => {
    if (state !== "home") return;
    const next = raws
      .filter((r) => {
        const place = (r.location ?? "").trim();
        if (r.personIdx !== idx || r.allDay || !place || AT_HOME.test(place)) return false;
        const s = r.start.getTime();
        return s - leadMin * 60000 <= t && t < s + 10 * 60000;
      })
      .sort((a, b) => a.start.getTime() - b.start.getTime())[0];
    if (next) {
      out.push({
        personIdx: idx,
        title: next.summary,
        location: next.location!.trim(),
        start: next.start,
      });
    }
  });
  return out;
}

/** Words that mark a ride: someone has to drive a person somewhere or fetch them. */
export const RIDE_WORDS = [
  "abholen",
  "abholung",
  "bringen",
  "hinbringen",
  "fahrdienst",
  "fahrt",
  "pick up",
  "pick-up",
  "pickup",
  "drop off",
  "drop-off",
  "ride",
];

const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Whole-word, case-insensitive match - "bringen" must not fire on "rausbringen". */
export function hasWord(text: string, words: string[]): boolean {
  const list = words.map((w) => w.trim()).filter(Boolean);
  if (!text || list.length === 0) return false;
  const re = new RegExp(
    `(^|[^\\p{L}\\p{N}])(${list.map(escapeRe).join("|")})($|[^\\p{L}\\p{N}])`,
    "iu",
  );
  return re.test(text);
}

export interface Driver {
  idx: number;
  name: string;
}

/**
 * Who drives? A driver named in the title or description wins ("Ben: Mia
 * abholen"); otherwise the owner of the calendar, if they drive themselves.
 * Undefined when nobody is set - that is exactly what the day check warns about.
 */
export function findDriver(raw: RawEvent, drivers: Driver[]): number | undefined {
  const text = `${raw.summary} ${raw.description ?? ""}`;
  const named = drivers.find((d) => d.name && hasWord(text, [d.name]));
  if (named) return named.idx;
  return drivers.some((d) => d.idx === raw.personIdx) ? raw.personIdx : undefined;
}

export interface RideAlert {
  kind: "no_driver" | "driver_busy";
  personIdx: number; // whose calendar the ride is in
  driverIdx?: number;
  title: string;
  start: Date;
  busyWith?: string; // the driver's other event (driver_busy)
}

/**
 * Rides on one day that need attention: no driver at all, or a driver who is
 * already booked at that time. `from`/`to` bound the day; rides that are over
 * by `now` are dropped.
 */
export function detectRideAlerts(
  raws: RawEvent[],
  opts: { words: string[]; drivers: Driver[]; from: Date; to: Date; now?: Date },
): RideAlert[] {
  const out: RideAlert[] = [];
  const now = opts.now?.getTime();
  for (const r of raws) {
    if (r.allDay || !hasWord(r.summary, opts.words)) continue;
    if (r.start >= opts.to || r.end <= opts.from) continue;
    if (now !== undefined && r.end.getTime() <= now) continue;
    const driverIdx = findDriver(r, opts.drivers);
    if (driverIdx === undefined) {
      out.push({ kind: "no_driver", personIdx: r.personIdx, title: r.summary, start: r.start });
      continue;
    }
    const clash = raws.find(
      (o) =>
        o !== r &&
        !o.allDay &&
        o.personIdx === driverIdx &&
        o.start < r.end &&
        r.start < o.end &&
        !(hasWord(o.summary, opts.words) && findDriver(o, opts.drivers) !== driverIdx),
    );
    if (clash) {
      out.push({
        kind: "driver_busy",
        personIdx: r.personIdx,
        driverIdx,
        title: r.summary,
        start: r.start,
        busyWith: clash.summary,
      });
    }
  }
  return out.sort((a, b) => a.start.getTime() - b.start.getTime());
}

const BIRTHDAY = /geburtstag|birthday|b-?day|🎂/iu;
const BORN_IN = /\s*\(\s*\*?\s*((?:18|19|20)\d{2})\s*\)|\s*\*\s*((?:18|19|20)\d{2})\b/u;

/**
 * A birthday with the year of birth in its title - "Grandma's birthday (1946)",
 * "Geburtstag Oma *1946", "🎂 Max (2019)" - gives the title without the year and
 * the age reached on `on`. A year in brackets counts only for birthday titles;
 * "*1946" is clear enough on its own. Null when there is nothing to say.
 */
export function birthdayAge(title: string, on: Date): { title: string; age: number } | null {
  const m = BORN_IN.exec(title);
  if (!m) return null;
  const starred = m[2] !== undefined;
  if (!starred && !BIRTHDAY.test(title)) return null;
  const age = on.getFullYear() - Number(m[1] ?? m[2]);
  if (age < 1 || age > 130) return null;
  const rest = (title.slice(0, m.index) + title.slice(m.index + m[0].length))
    .replace(/\s{2,}/g, " ")
    .trim();
  return { title: rest || title, age };
}

export interface DayAlert {
  kind: "conflict" | "gap" | "empty";
  personIdx?: number; // unset for "empty" (nobody home), which spans everyone
  startMin: number;
  endMin: number;
  titles: string[];
}

/**
 * Find the three situations a family board should warn about on a given day:
 *
 * - `conflict` – one person has two events running at the same time
 * - `gap` – one person has an unsupervised window of at least `gapMin`
 *   minutes between two of their own events (the classic pick-up gap)
 * - `empty` – every person is out at the same time ("nobody home"); only
 *   reported for two or more people, since a single column says nothing
 *   about the household
 *
 * `segments` must already be limited to one day and to the persons that are
 * actually visible. When `nowMin` is given, windows that are already over are
 * dropped — a gap at 09:00 is noise at 15:00.
 */
export function detectDayAlerts(
  segments: BoardEvent[],
  opts: { persons: number[]; gapMin: number; nowMin?: number },
): DayAlert[] {
  const timed = segments.filter((e) => !e.allDay && e.endMin > e.startMin);
  const alerts: DayAlert[] = [];

  for (const personIdx of opts.persons) {
    const mine = timed
      .filter((e) => e.personIdx === personIdx)
      .sort((a, b) => a.startMin - b.startMin || a.endMin - b.endMin);

    // conflicts: compare each event with the ones that started before it
    for (let i = 0; i < mine.length; i++) {
      for (let j = i + 1; j < mine.length; j++) {
        const a = mine[i];
        const b = mine[j];
        if (b.startMin >= a.endMin) break; // sorted: nothing later can overlap
        alerts.push({
          kind: "conflict",
          personIdx,
          startMin: Math.max(a.startMin, b.startMin),
          endMin: Math.min(a.endMin, b.endMin),
          titles: [a.title, b.title],
        });
      }
    }

    // gaps: walk the merged busy blocks and look at the holes between them
    if (opts.gapMin > 0) {
      let cursor = -1;
      let prevTitle = "";
      for (const e of mine) {
        if (cursor >= 0 && e.startMin - cursor >= opts.gapMin) {
          alerts.push({
            kind: "gap",
            personIdx,
            startMin: cursor,
            endMin: e.startMin,
            titles: [prevTitle, e.title],
          });
        }
        if (e.endMin > cursor) {
          cursor = e.endMin;
          prevTitle = e.title;
        }
      }
    }
  }

  // nobody home: sweep the timeline and keep the stretches where every person
  // has something running
  if (opts.persons.length > 1) {
    const bounds = new Set<number>();
    for (const e of timed) {
      bounds.add(e.startMin);
      bounds.add(e.endMin);
    }
    const marks = [...bounds].sort((a, b) => a - b);
    let open: DayAlert | null = null;
    for (let i = 0; i < marks.length - 1; i++) {
      const from = marks[i];
      const to = marks[i + 1];
      const busy = opts.persons.filter((p) =>
        timed.some((e) => e.personIdx === p && e.startMin <= from && e.endMin >= to),
      );
      if (busy.length === opts.persons.length) {
        if (open && open.endMin === from) open.endMin = to;
        else {
          open = { kind: "empty", startMin: from, endMin: to, titles: [] };
          alerts.push(open);
        }
      } else {
        open = null;
      }
    }
  }

  const now = opts.nowMin;
  return alerts
    .filter((a) => a.endMin > a.startMin && (now === undefined || a.endMin > now))
    .sort((a, b) => a.startMin - b.startMin || a.endMin - b.endMin);
}

/**
 * The rest of `title` after `prefix`, or null when the title does not start
 * with it. Case-insensitive; the prefix must end at a word boundary ("Ben"
 * matches "Ben - gym" and "Ben: gym", not "Benno"). Separators right after
 * the prefix (" - ", ": ", " | ") are dropped from the rest.
 */
export function afterPrefix(title: string, prefix: string): string | null {
  const p = foldFlag(prefix.trim());
  if (!p) return null;
  const t = title.trimStart();
  if (!foldFlag(t).startsWith(p)) return null;
  const rest = t.slice(p.length);
  if (/^[\p{L}\p{N}_]/u.test(rest)) return null;
  return rest.replace(/^[\s\-–—:|/,.]+/u, "");
}

/**
 * Lower case without accents, one character for one ("Zoé" -> "zoe"), so
 * positions found in the folded text are positions in the original too.
 */
export function foldFlag(s: string): string {
  let out = "";
  for (const ch of s) {
    const f = ch
      .normalize("NFD")
      .replace(/\p{M}+/gu, "")
      .toLowerCase();
    out += f.length === ch.length ? f : ch;
  }
  return out;
}

/*
 * Flags in a title. Families write them in many ways; all of these name
 * R (and B):
 *   "R: …"  "R/ …"  "R - …"                    one flag in front (afterPrefix)
 *   "R+B: …"  "B/R - …"  "R & B …"  "R, B: …"  several in front
 *   "R und B: …" / and / en / et / y           the word "and" in the card's languages
 *   "[R] …"  "(R+B) …"  "… (R)"  "… [R/B]"     in brackets, in front or at the end
 * A flag is a word (letters, digits, inner ' . -) or an emoji.
 */
const FLAG_TOKEN =
  "(?:[\\p{L}\\p{N}_]+(?:['’.\\-][\\p{L}\\p{N}_]+)*|\\p{Extended_Pictographic}\\uFE0F?)";
// "+ / &" join without spaces ("B/R") or with a space on both sides ("R / B");
// "R/ doctor" keeps "/" as the end of a single flag
const FLAG_SEP_SYMBOL = "[+/&]|\\s+[+/&]\\s+";
// a comma or the word "and" also turns up in plain sentences ("Mia, please
// call grandma", "Juan y María van …"): those need a clear ending (":" / " - ")
const FLAG_SEP = `${FLAG_SEP_SYMBOL}|\\s*,\\s*|\\s+(?:und|and|u\\.|en|et|y)\\s+`;
const FLAG_LIST = `${FLAG_TOKEN}(?:(?:${FLAG_SEP})${FLAG_TOKEN})*`;
const FLAG_GROUP = new RegExp(
  `^\\s*(${FLAG_TOKEN}(?:(?:${FLAG_SEP})${FLAG_TOKEN})+)(?:\\s*[:|–—-]\\s*|$)`,
  "iu",
);
const FLAG_GROUP_SYMBOL = new RegExp(
  `^\\s*(${FLAG_TOKEN}(?:(?:${FLAG_SEP_SYMBOL})${FLAG_TOKEN})+)(?:\\s*[:|–—-]\\s*|\\s+|$)`,
  "iu",
);
const FLAG_BRACKET_FRONT = new RegExp(
  `^\\s*[([]\\s*(${FLAG_LIST})\\s*[)\\]]\\s*(?:[:|–—-]\\s*)?`,
  "iu",
);
const FLAG_BRACKET_END = new RegExp(`\\s*[([]\\s*(${FLAG_LIST})\\s*[)\\]]\\s*$`, "iu");
const splitFlags = (list: string) =>
  list
    .split(new RegExp(FLAG_SEP, "iu"))
    .map((f) => foldFlag(f.trim()))
    .filter(Boolean);

/**
 * The flags a title carries in a group or in brackets ("R+B: shopping",
 * "B/R - cinema", "[R] dentist", "Paket (R)"), with the rest of the title;
 * null when there are none. A single flag in front without brackets
 * ("R: …") is left to afterPrefix, so multi-word prefixes keep working.
 */
export function flagGroup(title: string): { flags: string[]; rest: string } | null {
  let m = FLAG_BRACKET_FRONT.exec(title);
  if (m) return { flags: splitFlags(m[1]), rest: title.slice(m[0].length).trim() };
  m = FLAG_BRACKET_END.exec(title);
  if (m && m.index > 0) return { flags: splitFlags(m[1]), rest: title.slice(0, m.index).trim() };
  m = FLAG_GROUP.exec(title) ?? FLAG_GROUP_SYMBOL.exec(title);
  if (m) return { flags: splitFlags(m[1]), rest: title.slice(m[0].length).trim() };
  return null;
}

/**
 * The rest of `title` when it carries `flag` (in any of the ways above), or
 * null. Case and accents do not matter ("zoe" finds "Zoé: …"); a flag
 * typed with its punctuation ("R:", "R/") counts the same as the bare one.
 */
export function afterFlag(title: string, flag: string): string | null {
  const bare = foldFlag(flag.trim().replace(/[\s:|/,.–—-]+$/u, ""));
  const group = flagGroup(title);
  if (group && bare && group.flags.includes(bare)) return group.rest;
  const exact = afterPrefix(title, flag);
  if (exact !== null || !bare) return exact;
  // "R:" typed, "R/ …" written: the bare flag counts when a flag ending follows
  const t = title.trimStart();
  const head = foldFlag(t.slice(0, bare.length));
  const tail = t.slice(bare.length);
  return head === bare && /^\s*(?:[:|/]|\s[–—-]\s)/u.test(tail) ? afterPrefix(title, bare) : null;
}

/**
 * `title_prefix` / `claim_prefix` as a list: a string may hold several,
 * separated by ";" or "," ("R:; R/; R+B").
 */
export function prefixList(value: string | string[] | undefined): string[] {
  const list = Array.isArray(value) ? value : typeof value === "string" ? value.split(/[;,]/) : [];
  return list.map((v) => String(v).trim()).filter(Boolean);
}

/**
 * The rest of `title` after the first of several prefixes that matches
 * (see afterPrefix), or null when none does. The longest prefix is tried
 * first, so "R+B" wins over "R" and the rest drops the whole flag.
 */
export function afterAnyPrefix(
  title: string,
  prefixes: string | string[] | undefined,
): string | null {
  const list = prefixList(prefixes).sort((a, b) => b.length - a.length);
  for (const prefix of list) {
    const rest = afterFlag(title, prefix);
    if (rest !== null) return rest;
  }
  return null;
}

/**
 * Every person who claims a title by prefix (in `persons` order), each with
 * the title without the prefix: "R+B: shopping" can belong to two people.
 */
export function claimsFor(
  title: string,
  persons: Array<{ claim_prefix?: string | string[] }>,
): Array<{ idx: number; rest: string }> {
  const out: Array<{ idx: number; rest: string }> = [];
  persons.forEach((p, idx) => {
    const rest = afterAnyPrefix(title, p.claim_prefix);
    if (rest !== null) out.push({ idx, rest });
  });
  return out;
}

/**
 * Whether a search query finds something in the given texts: every word of
 * the query must appear somewhere (in any order), case and accents ignored
 * ("zahn zoe" finds "Zoé: Zahnarzt").
 */
export function matchesQuery(query: string, texts: Array<string | undefined>): boolean {
  const words = foldFlag(query).split(/\s+/).filter(Boolean);
  if (!words.length) return true;
  const hay = foldFlag(texts.filter(Boolean).join(" \n "));
  return words.every((w) => hay.includes(w));
}

/* ---- quick add: "Ben Fußball Samstag 11 Uhr" ------------------------- */

export interface QuickAdd {
  /** Index into `names` of the first person mentioned, if any. */
  person?: number;
  title: string;
  /** The day, at midnight; undefined when the sentence names none. */
  date?: Date;
  /** Start in wall-clock minutes; undefined = all-day. */
  startMin?: number;
  repeat: RepeatFreq;
}

const QA_WEEKDAYS: Array<[RegExp, number]> = [
  [/^(sonntag|sonntags|so|sunday|sundays|sun)$/, 0],
  [/^(montag|montags|mo|monday|mondays|mon)$/, 1],
  [/^(dienstag|dienstags|di|tuesday|tuesdays|tue|tues)$/, 2],
  [/^(mittwoch|mittwochs|mi|wednesday|wednesdays|wed)$/, 3],
  [/^(donnerstag|donnerstags|do|thursday|thursdays|thu|thurs)$/, 4],
  [/^(freitag|freitags|fr|friday|fridays|fri)$/, 5],
  [/^(samstag|samstags|sa|sonnabend|saturday|saturdays|sat)$/, 6],
];
/** Short forms ("so", "do", "mo") are ordinary words too; only count them after "am"/"on"/"jeden". */
const QA_SHORT = new Set([
  "so",
  "mo",
  "di",
  "mi",
  "do",
  "fr",
  "sa",
  "sun",
  "mon",
  "tue",
  "wed",
  "thu",
  "fri",
  "sat",
]);
const QA_FILLER = new Set([
  "um",
  "am",
  "an",
  "ab",
  "at",
  "on",
  "the",
  "der",
  "den",
  "die",
  "das",
  "von",
  "from",
  "for",
]);

function qaWeekday(word: string): number | undefined {
  for (const [re, d] of QA_WEEKDAYS) if (re.test(word)) return d;
  return undefined;
}

/**
 * Read a short sentence into a new event: a person from `names`, a day
 * (heute / morgen / übermorgen, today / tomorrow, a weekday, "8.1." or
 * "2027-01-08"), a time ("11 Uhr", "11:30", "3pm", "15h") and a repeat
 * ("jeden Dienstag", "alle 2 Wochen", "täglich", "every other week" …).
 * Whatever is left is the title. Pure: `now` decides what "morgen" means.
 * German and English words; nothing leaves the board.
 */
export function parseQuickAdd(text: string, names: string[], now: Date): QuickAdd {
  const today = new Date(now);
  today.setHours(0, 0, 0, 0);
  const out: QuickAdd = { title: "", repeat: "" };
  // tokens keep their original spelling for the title; matching uses the folded form
  const toks = text.trim().split(/\s+/).filter(Boolean);
  const fold = (w: string) => foldFlag(w).replace(/[.,;:!?]+$/, "");
  const drop = new Set<number>();

  // people: the first name mentioned decides the column. In "Lina und Zoé
  // Kino" the "und" goes and the second name stays in the title ("Zoé Kino").
  const folded = names.map((n) => foldFlag(n.trim()));
  for (let i = 0; i < toks.length && out.person === undefined; i++) {
    const k = folded.findIndex((n) => n && n === fold(toks[i]).replace(/['’]s$/, ""));
    if (k < 0) continue;
    out.person = k;
    drop.add(i);
    if (/^(und|and|&|\+)$/.test(fold(toks[i + 1] ?? ""))) drop.add(i + 1);
  }

  const take = (i: number, n = 1) => {
    for (let k = 0; k < n; k++) drop.add(i + k);
  };
  let weekday: number | undefined;
  let next = false;

  for (let i = 0; i < toks.length; i++) {
    if (drop.has(i) || !toks[i]) continue;
    const w = fold(toks[i]);
    const w1 = toks[i + 1] ? fold(toks[i + 1]) : "";
    const w2 = toks[i + 2] ? fold(toks[i + 2]) : "";

    // repeat
    if (
      (w === "alle" || w === "every") &&
      /^(2|zwei|two)$/.test(w1) &&
      /^(wochen|weeks)$/.test(w2)
    ) {
      out.repeat = "BIWEEKLY";
      take(i, 3);
      continue;
    }
    if (w === "every" && w1 === "other" && w2 === "week") {
      out.repeat = "BIWEEKLY";
      take(i, 3);
      continue;
    }
    if (w === "alle" && w1 === "14" && w2 === "tage") {
      out.repeat = "BIWEEKLY";
      take(i, 3);
      continue;
    }
    if (
      /^(taglich|daily)$/.test(w) ||
      ((w === "jeden" || w === "every") && /^(tag|day)$/.test(w1))
    ) {
      out.repeat = "DAILY";
      take(i, w === "jeden" || w === "every" ? 2 : 1);
      continue;
    }
    if (
      /^(wochentlich|weekly)$/.test(w) ||
      ((w === "jede" || w === "every") && /^(woche|week)$/.test(w1))
    ) {
      out.repeat = "WEEKLY";
      take(i, w === "jede" || w === "every" ? 2 : 1);
      continue;
    }
    if (
      /^(monatlich|monthly)$/.test(w) ||
      ((w === "jeden" || w === "every") && /^(monat|month)$/.test(w1))
    ) {
      out.repeat = "MONTHLY";
      take(i, w === "jeden" || w === "every" ? 2 : 1);
      continue;
    }
    if (
      /^(jahrlich|yearly|annually)$/.test(w) ||
      ((w === "jedes" || w === "every") && /^(jahr|year)$/.test(w1))
    ) {
      out.repeat = "YEARLY";
      take(i, w === "jedes" || w === "every" ? 2 : 1);
      continue;
    }
    if ((w === "jeden" || w === "every") && qaWeekday(w1) !== undefined) {
      if (out.repeat === "") out.repeat = "WEEKLY";
      weekday = qaWeekday(w1);
      take(i, 2);
      continue;
    }
    // "dienstags" alone also means every Tuesday
    if (/^(montags|dienstags|mittwochs|donnerstags|freitags|samstags|sonntags)$/.test(w)) {
      if (out.repeat === "") out.repeat = "WEEKLY";
      weekday = qaWeekday(w);
      take(i);
      continue;
    }

    // day
    if (w === "heute" || w === "today") {
      out.date = new Date(today);
      take(i);
      continue;
    }
    if (w === "ubermorgen" || (w === "day" && w1 === "after" && w2 === "tomorrow")) {
      out.date = addDays(today, 2);
      take(i, w === "day" ? 3 : 1);
      continue;
    }
    if (w === "morgen" || w === "tomorrow") {
      // "morgen früh" is still tomorrow
      out.date = addDays(today, 1);
      take(i);
      continue;
    }
    if (
      (w === "nachsten" || w === "nachste" || w === "next" || w === "kommenden") &&
      qaWeekday(w1) !== undefined
    ) {
      weekday = qaWeekday(w1);
      next = true;
      take(i, 2);
      continue;
    }
    const wd = qaWeekday(w);
    const prev = i > 0 ? fold(toks[i - 1]) : "";
    if (wd !== undefined && (!QA_SHORT.has(w) || prev === "am" || prev === "on")) {
      weekday = wd;
      take(i);
      continue;
    }
    let m = w.match(/^(\d{1,2})\.(\d{1,2})\.?(\d{2,4})?$/);
    if (m) {
      const y = m[3]
        ? m[3].length === 2
          ? 2000 + Number(m[3])
          : Number(m[3])
        : today.getFullYear();
      let d = new Date(y, Number(m[2]) - 1, Number(m[1]));
      if (!m[3] && d < today) d = new Date(y + 1, Number(m[2]) - 1, Number(m[1]));
      if (d.getMonth() === Number(m[2]) - 1) {
        out.date = d;
        take(i);
        continue;
      }
    }
    m = w.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (m) {
      out.date = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
      take(i);
      continue;
    }

    // time
    m = w.match(/^(\d{1,2})(?:[:.](\d{2}))?(am|pm|h)?$/);
    const unit = w1 === "uhr" || w1 === "h" || w1 === "am" || w1 === "pm" || w1 === "o'clock";
    if (m && (m[2] || m[3] || unit || prev === "um" || prev === "at")) {
      let h = Number(m[1]);
      const min = Number(m[2] ?? 0);
      const ampm = m[3] === "am" || m[3] === "pm" ? m[3] : w1 === "am" || w1 === "pm" ? w1 : "";
      if (ampm === "pm" && h < 12) h += 12;
      if (ampm === "am" && h === 12) h = 0;
      if (h < 24 && min < 60) {
        out.startMin = h * 60 + min;
        take(i, unit ? 2 : 1);
        continue;
      }
    }
  }

  if (weekday !== undefined && !out.date) {
    let ahead = (weekday - today.getDay() + 7) % 7;
    if (next && ahead === 0) ahead = 7;
    out.date = addDays(today, ahead);
  }
  if (!out.date && (out.startMin !== undefined || out.repeat)) out.date = new Date(today);

  const rest = toks.filter((t, i) => t && !drop.has(i));
  // filler words at the edges ("um", "am", "at") are left-overs, not title
  while (rest.length && QA_FILLER.has(fold(rest[rest.length - 1]))) rest.pop();
  while (rest.length && QA_FILLER.has(fold(rest[0]))) rest.shift();
  out.title = rest
    .filter(
      (t, i, a) =>
        !(QA_FILLER.has(fold(t)) && i > 0 && i < a.length - 1 && /^(um|at|ab)$/.test(fold(t))),
    )
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();
  if (out.title) out.title = out.title[0].toUpperCase() + out.title.slice(1);
  return out;
}

/**
 * Ingredients from a meal's description: the bullet lines ("- 500 g Mehl",
 * "• Eier"), or every line after a "Zutaten:" / "Ingredients:" heading up to
 * the next empty line. Plain prose without either gives nothing - a recipe
 * description is not a shopping list.
 */
export function ingredientLines(description: string | undefined): string[] {
  if (!description) return [];
  const lines = description.split(/\r?\n/).map((l) => l.trim());
  const out: string[] = [];
  let inList = false;
  for (const line of lines) {
    if (/^(zutaten|ingredients|einkauf|shopping)\s*:?\s*$/i.test(line)) {
      inList = true;
      continue;
    }
    const bullet = line.match(/^(?:[-*•–·]|\d+[.)])\s+(.+)$/);
    if (bullet) {
      out.push(bullet[1].trim());
      continue;
    }
    if (!line) {
      inList = false;
      continue;
    }
    if (inList) out.push(line);
  }
  return out.filter(Boolean);
}

/** One event the AI found in a letter, checked and ready to show. */
export interface FoundEvent {
  title: string;
  /** Day at midnight. */
  date: Date;
  /** Wall-clock minutes; both undefined = all-day. */
  startMin?: number;
  endMin?: number;
  /** A name as the letter (or the model) gave it; matched to a person later. */
  person?: string;
}

const hhmm = (v: unknown): number | undefined => {
  const m = typeof v === "string" ? v.trim().match(/^(\d{1,2})[:.](\d{2})$/) : null;
  if (!m) return undefined;
  const h = Number(m[1]);
  const min = Number(m[2]);
  return h < 24 && min < 60 ? h * 60 + min : undefined;
};

/**
 * The events in an AI answer. The model is asked for a JSON array of
 * {title, date "YYYY-MM-DD", start "HH:MM", end "HH:MM", person}; it may wrap
 * it in prose or a code fence, hand over an object with an "events" list, or
 * get a field wrong. Anything that is not a real date or has no title is
 * dropped - the family checks the rest before anything is saved.
 */
export function parseAiEvents(answer: unknown): FoundEvent[] {
  let data: unknown = answer;
  if (typeof data === "string") {
    const s = data;
    const a = s.indexOf("[");
    const b = s.lastIndexOf("]");
    const o = s.indexOf("{");
    const c = s.lastIndexOf("}");
    const tryParse = (t: string) => {
      try {
        return JSON.parse(t);
      } catch (_e) {
        return undefined;
      }
    };
    data =
      (a >= 0 && b > a ? tryParse(s.slice(a, b + 1)) : undefined) ??
      (o >= 0 && c > o ? tryParse(s.slice(o, c + 1)) : undefined);
  }
  if (data && !Array.isArray(data) && typeof data === "object") {
    const inner = (data as Record<string, unknown>).events;
    if (typeof inner === "string") return parseAiEvents(inner);
    data = inner;
  }
  if (!Array.isArray(data)) return [];
  const out: FoundEvent[] = [];
  for (const item of data) {
    if (!item || typeof item !== "object") continue;
    const r = item as Record<string, unknown>;
    const title = String(r.title ?? r.summary ?? "").trim();
    const m = typeof r.date === "string" ? r.date.trim().match(/^(\d{4})-(\d{2})-(\d{2})/) : null;
    if (!title || !m) continue;
    const date = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
    if (date.getMonth() !== Number(m[2]) - 1) continue; // 31 February
    const startMin = hhmm(r.start ?? r.time);
    let endMin = startMin === undefined ? undefined : hhmm(r.end);
    if (endMin !== undefined && startMin !== undefined && endMin <= startMin) endMin = undefined;
    const person = typeof r.person === "string" && r.person.trim() ? r.person.trim() : undefined;
    out.push({ title: title.slice(0, 200), date, startMin, endMin, person });
  }
  return out.sort(
    (x, y) => x.date.getTime() - y.date.getTime() || (x.startMin ?? -1) - (y.startMin ?? -1),
  );
}

/**
 * Whether someone who lives here every `every`-th week (alternating care,
 * custody, a weekly commuter) is here in the week that starts on `weekStart`.
 * `from` is any day of a week they are here ("YYYY-MM-DD"); weeks are counted
 * in calendar days, so daylight saving changes cannot shift them.
 */
export function presentInWeek(from: string, every: number, weekStart: Date): boolean {
  const m = from.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!m || !(every >= 1)) return true;
  const anchor = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  if (isNaN(anchor.getTime())) return true;
  // the start of the anchor's week, on the same weekday as weekStart
  const back = (anchor.getDay() - weekStart.getDay() + 7) % 7;
  const anchorWeek = addDays(anchor, -back);
  const weeks = Math.floor(daysBetween(anchorWeek, weekStart) / 7);
  const n = Math.round(every);
  return ((weeks % n) + n) % n === 0;
}

/** States that mean "here" for a present_entity: on, home, true, yes, or a number above 0. */
export function presentState(state: string | undefined, wanted?: string | string[]): boolean {
  if (state === undefined || state === "unavailable" || state === "unknown") return true;
  const s = state.trim().toLowerCase();
  if (wanted !== undefined) {
    const list = (Array.isArray(wanted) ? wanted : [wanted]).map((w) =>
      String(w).trim().toLowerCase(),
    );
    return list.includes(s);
  }
  if (["on", "home", "true", "yes", "open"].includes(s)) return true;
  const n = Number(s);
  return !isNaN(n) && s !== "" && n > 0;
}

/* ---- Mealie: ingredients through Home Assistant's mealie services ---- */

/**
 * The recipe id of a meal in the answer of `mealie.get_mealplan`
 * ({mealplan: [{mealplan_date, recipe: {recipe_id, name}}]}): the entry of
 * that day whose recipe has the meal's name, or else the only one that day.
 */
export function mealieRecipeId(answer: unknown, day: string, name: string): string | undefined {
  const plans = (answer as { mealplan?: unknown })?.mealplan;
  if (!Array.isArray(plans)) return undefined;
  const that = plans.filter(
    (p) =>
      p &&
      typeof p === "object" &&
      String((p as Record<string, unknown>).mealplan_date ?? "").startsWith(day),
  ) as Array<{ recipe?: { recipe_id?: string; name?: string } | null }>;
  const withRecipe = that.filter((p) => p.recipe?.recipe_id);
  const wanted = foldFlag(name.trim());
  const hit = withRecipe.find((p) => foldFlag(String(p.recipe?.name ?? "").trim()) === wanted);
  return (hit ?? (withRecipe.length === 1 ? withRecipe[0] : undefined))?.recipe?.recipe_id;
}

/**
 * Shopping-list lines from the answer of `mealie.get_recipe`
 * ({recipe: {ingredients: [{food: {name}, display, note, original_text}]}}):
 * the food's name where Mealie knows it – that is what a shopping list holds –
 * otherwise the ingredient as written. Headings and duplicates are dropped.
 */
export function mealieIngredients(answer: unknown): string[] {
  const list = (answer as { recipe?: { ingredients?: unknown } })?.recipe?.ingredients;
  if (!Array.isArray(list)) return [];
  const out: string[] = [];
  for (const i of list) {
    if (!i || typeof i !== "object") continue;
    const r = i as Record<string, unknown>;
    const food = (r.food as { name?: unknown } | null)?.name;
    const text = [food, r.display, r.original_text, r.note]
      .map((v) => (typeof v === "string" ? v.trim() : ""))
      .find(Boolean);
    if (text && !out.some((o) => foldFlag(o) === foldFlag(text))) out.push(text);
  }
  return out;
}
