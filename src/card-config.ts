/* ------------------------------------------------------------------ */
/*  Config types, constants and small helpers of the card. Pure: no    */
/*  Lit element in here, so the editor and the tests can import it.    */
/* ------------------------------------------------------------------ */
import { PERSON_PALETTE } from "./shared/person-palette";
import type { HomeAssistant, LovelaceCardConfig } from "custom-card-helpers";
import type { RepeatFreq } from "./events";

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */
export type ViewName = "now" | "day" | "week" | "month" | "agenda" | "timeline" | "tasks";
/** Canonical toggle order. */
export const ALL_VIEWS: ViewName[] = ["now", "day", "timeline", "week", "month", "agenda", "tasks"];
/** Views shown when `views` is not configured. "now" is opt-in, so existing boards stay as they are. */
export const DEFAULT_VIEWS: ViewName[] = ["day", "timeline", "week", "month", "agenda"];
/** The scroll areas `full_height` stretches, one per view. */
export const FULL_HEIGHT_BOXES = ".board, .tlwrap, .weekwrap, .monthwrap, .agenda";

export interface PersonConfig {
  name?: string;
  person?: string; // person.* entity -> avatar (entity_picture) + live status
  calendar?: string | string[];
  title_prefix?: string | string[]; // literal, case-insensitive prefixes ("R:; R+B"), each followed by a word boundary
  claim_prefix?: string | string[]; // take events with this title prefix from route_by_prefix calendars
  tasks?: string | string[]; // todo.* list(s) whose due items show on the board // calendar.* entity/entities -> events
  color?: string; // optional override; default falls back to a palette
  badges?: string[]; // extra entities shown as chips under the person header
  hidden?: boolean; // start collapsed (person toggle can bring them back)
  driver?: boolean; // can drive: rides (pick-up, drop-off) get assigned to them
  notify?: string; // notify.mobile_app_* of this person's phone: pings and ride pushes
  eta?: string; // travel-time sensor (minutes to home): "home in 12 min" while away
  dnd_entity?: string; // the phone's do-not-disturb / focus sensor: 🔕 on the board, pings arrive quietly
  present_entity?: string; // column only while this entity says "here" (on, home, a number > 0 …)
  present_state?: string | string[]; // the states of present_entity that mean "here"
  present_from?: string; // "YYYY-MM-DD" of a week this person is here (alternating weeks)
  present_every?: number; // … and then every N weeks (default 2)
}

export interface FamilyBoardConfig extends LovelaceCardConfig {
  persons: PersonConfig[];
  title?: string;
  view?: ViewName;
  views?: ViewName[]; // which views appear in the toggle. default: all
  time_grid?: 15 | 30 | 60;
  start_hour?: number;
  end_hour?: number;
  show_weekends?: boolean;
  show_now_line?: boolean;
  color_by?: "person" | "location" | "calendar";
  dim_past?: boolean; // fade events that already ended. default true
  hide_patterns?: string[]; // hide events whose title matches any pattern
  show_patterns?: string[]; // allow-list: only show events whose title matches
  replace_patterns?: string[]; // clean up titles: "search => replacement" (or "search" to strip)
  filter_duplicates?: boolean; // drop identical events (title/start/end) per person + in agenda
  hide_past?: boolean; // agenda: skip days before today in the current week. default false
  calendars?: Record<
    string,
    {
      color?: string;
      label?: string;
      icon?: string;
      title_field?: string;
      private?: boolean;
      route_by_prefix?: boolean; // events titled "<claim_prefix> …" go to that person's column
      strip_prefix?: boolean; // …and lose the prefix there
      name_flags?: boolean; // people's names count as flags there. default true
    }
  >; // per-calendar color/label/icon and which field supplies the title
  tentative_patterns?: string[]; // mark events tentative when title matches
  birthday_age?: boolean; // "Geburtstag Oma (1946)" shows as "Geburtstag Oma (wird 80)"
  private_patterns?: string[]; // events whose title/description matches show only "Private" and the time
  auto_icons?: boolean; // prefix events with a matching emoji by keyword. default false
  icon_patterns?: string[]; // custom icon rules: "keyword => 🎂"
  show_focus?: boolean; // show a "now / next" focus bar per person above the views
  show_alerts?: boolean; // warn about double bookings, care gaps and "nobody home"
  gap_min?: number; // minutes a care gap must reach to be flagged. default 60, 0 = off
  ride_patterns?: string[]; // words that mark a ride; default RIDE_WORDS
  pinboard?: string; // todo.* list shown as sticky notes on the wall
  message_entity?: string; // input_text.*: "Name: text" from the phone, shown big on the wall
  message_hours?: number; // how long a wall message stays. default 3
  show_presence?: boolean; // "since 17:10" in the status, and where everyone really was in the timeline
  lists_by_name?: boolean; // "Mia: take out the bins" on a shared list shows as Mia's task
  person_filter?: boolean; // avatars above the board pick whose plans are shown; each device keeps its pick
  show_me?: "first" | "only"; // the logged-in Home Assistant user's own person comes first, or alone
  ping_topics?: string[]; // "🍽️ Dinner's ready", "? 🕐 When are you home?" (? = asks for an answer)
  ride_push?: number; // minutes before a ride: push to the driver's phone (countdown on Android). 0 = off
  late_warning?: number; // warn N minutes before an event with a place when that person is still home
  drag_drop?: boolean; // drag to move / resize events in the day view. default true
  compact?: boolean; // denser spacing + smaller fonts in one switch
  simple?: boolean; // one switch for grandparents and kids: big type, few views, look and tick off only
  style?: StyleName; // ready-made look: classic (default), planner, blueprint, aurora, concrete, night, contrast, clear
  ha_theme?: string; // an installed Home Assistant theme for this card only
  show_search?: boolean; // a search button: show only events matching a text. default false
  show_tasks?: boolean; // the people's todo lists on the board (chips, tasks view, counter). default true
  task_check?: boolean; // tasks get a box to check them off right on the board. default false
  show_overdue?: boolean; // "3 overdue" next to the title while tasks are overdue. default false
  meal_calendars?: string | string[]; // calendar.* with the meal plan (Mealie, a local one …): shown first, with 🍽
  shopping_list?: string;
  mealie_entry?: string; // config entry id of the Mealie integration: ingredients come from the recipe // todo.* list that a meal's ingredients go into
  ai_import?: boolean | string; // paste a letter, Home Assistant's AI Task finds the dates. true or an ai_task.* entity
  quick_add?: boolean; // a "new event" field that reads "Ben football Saturday 11am". default false
  lists?: string | string[]; // todo.* lists shown side by side below the day view (shopping, chores …)
  lock?: boolean; // only admins may create, edit, move or delete; everyone can still check off. default false
  palette?: string; // person colours: default, pastel, vivid, earth, colorblind
  accent_color?: string; // highlight colour (selected tab, today); default: the theme's
  now_color?: string; // colour of the now line; default: the theme's error colour
  background_color?: string; // card background; text switches to dark or light to stay readable
  background_image?: string; // own picture behind the board: /local/… or media-source://…
  background_dim?: number; // % of the card colour laid over the picture so text stays readable. default 70
  event_qr?: boolean; // a QR code in the event dialog: add it to your own phone, or the way there
  map_url?: string; // location link template, {location} is replaced (URL-encoded)
  show_progress?: boolean; // progress bar on running events. default true
  family_calendars?: string | string[]; // calendar.* for everyone (holidays, bin collection …), shown above the people
  countdowns?: string[]; // now view: "in 12 days" chips for coming events whose title matches
  countdown_days?: number; // how far ahead countdowns look. default 60
  weather_entity?: string; // weather.* entity for the daily forecast
  show_weather?: boolean; // show weather in headers. default true when entity set
  refresh_interval?: number; // seconds; 0 disables. default 300
  hour_height?: number; // px per hour in the day view. default 64
  hour_width?: number; // px per hour in the timeline view. default 96
  fit_height?: boolean; // shrink the day view so start..end fits without scroll
  full_height?: boolean; // stretch the board to the bottom of the screen (wall tablet)
  col_min_width?: number; // min px per person column before horizontal scroll. default 120
  event_size?: number; // event title font size in px (editor slider -> --fb-event-size)
  radius?: number; // corner radius of event blocks in px (-> --fb-radius)
  past_opacity?: number; // opacity of past events in percent (-> --fb-past-opacity)
  hide_empty_persons?: boolean; // week view: skip persons without events that week
  week_dates?: boolean; // week view: date under the weekday ("Mo / 26.11."). default false
  auto_return?: number; // kiosk: minutes of inactivity before returning to the default view. 0=off
  day_offset?: number; // start the day/timeline view N days from today (1 = tomorrow, -1 = yesterday)
  slim_header?: boolean; // weekday tabs on the nav line, avatar beside the name
  trim_hours?: boolean; // day view: cut empty edge hours so events get the full height. default true
  background_hours?: number; // timed events >= this many hours become a faint band. default 3, 0=off
  max_columns?: number; // max side-by-side columns per person/day. default 3
  first_day?: "monday" | "sunday" | "today"; // week start; "today" = a rolling week. default monday
  scroll_to_now?: boolean; // auto-scroll day view to current time. default true
  swipe?: boolean; // touch: swipe left/right to page days, weeks or months. default false
  screensaver_media?: string; // media-source://… folder: photo slideshow when nobody touches the board
  screensaver_after?: number; // minutes without touch before the slideshow starts. default 10
  screensaver_interval?: number; // seconds per photo. default 20
  night_wake_entity?: string | string[]; // motion/presence sensors: "on" wakes the night screen
  night_start?: string; // "21:00": from here a calm, dimmed night screen (clock + next events)
  night_end?: string; // "06:30": ... until here. Both needed; a tap wakes the board for a while
}

/** A collapsed "+N more" marker for dense overlap clusters in the day view. */
export interface Overflow {
  col: number;
  cols: number;
  startMin: number;
  endMin: number;
  count: number;
}

/** State of the create/edit dialog. */
export interface DialogState {
  mode: "create" | "edit";
  personIdx: number;
  calendar: string;
  uid?: string;
  recurrence_id?: string;
  canUpdate: boolean;
  canDelete: boolean;
  summary: string;
  location: string;
  description: string;
  allDay: boolean;
  start: string; // datetime-local ("YYYY-MM-DDTHH:mm") or date ("YYYY-MM-DD")
  end: string;
  recurring?: boolean; // event is part of a recurring series
  recurrenceRange: "" | "THISANDFUTURE"; // scope for edit/delete of a series
  repeat: RepeatFreq; // new events only: make it a series ("" = once)
  repeatUntil: string; // last day of the series ("YYYY-MM-DD"), "" = open-ended
  calendarOptions?: string[]; // when a person has several writable calendars
  also?: number[]; // new events: more people the same event goes to (their own calendars)
  busy?: boolean;
  error?: string;
}

/* ------------------------------------------------------------------ */
/*  Constants                                                          */
/* ------------------------------------------------------------------ */
/**
 * The person palette. Exported so the editor offers exactly the colours the
 * card actually paints, and mirrored in the Family Task Card so the same
 * person looks the same on both cards of a dashboard - see the file it comes
 * from.
 */
export const FALLBACK_COLORS = PERSON_PALETTE;

/** Ready-made looks; each one only sets the card's style tokens, colours still follow the theme. */
export const STYLES = [
  "classic",
  "planner",
  "blueprint",
  "aurora",
  "concrete",
  "night",
  "contrast",
  "clear",
] as const;
export type StyleName = (typeof STYLES)[number];

/** Person colour sets. "default" is the palette shared with the Family Task Card. */
export const PALETTES: Record<string, string[]> = {
  default: PERSON_PALETTE,
  pastel: [
    "#B8A9FA",
    "#8EE5C3",
    "#FCD98A",
    "#FDA4AF",
    "#8FE3F0",
    "#D8B4FE",
    "#C7EE8C",
    "#FDBA8C",
    "#F9A8D4",
    "#A5C8FB",
  ],
  vivid: [
    "#7C3AED",
    "#059669",
    "#D97706",
    "#E11D48",
    "#0891B2",
    "#9333EA",
    "#65A30D",
    "#EA580C",
    "#DB2777",
    "#2563EB",
  ],
  earth: [
    "#8D6E63",
    "#6B8E23",
    "#C49A6C",
    "#B5651D",
    "#5F9EA0",
    "#9C7A97",
    "#A0A060",
    "#CD853F",
    "#B07A7A",
    "#708090",
  ],
  // bright system colours, as phones use them (light variants)
  system: [
    "#0088FF",
    "#34C759",
    "#FF8D28",
    "#B02FC2", // purple in its increased-contrast tone: initials stay readable
    "#FF2D55",
    "#00C3D0",
    "#6155F5",
    "#FF383C",
    "#00C8B3",
    "#AC7F5E",
  ],
  // Okabe-Ito and Tol: told apart with every common kind of colour blindness
  colorblind: [
    "#E69F00",
    "#56B4E9",
    "#009E73",
    "#F0E442",
    "#0072B2",
    "#D55E00",
    "#CC79A7",
    "#999999",
    "#882255",
    "#44AA99",
  ],
};

/** Relative luminance (WCAG) of a #rrggbb colour, 0 = black, 1 = white. */
export function luminance(hex: string): number {
  const ch = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const lin = ch.map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2];
}

/**
 * Initials ink for a coloured avatar: white or near-black, whichever reads
 * better on that colour (WCAG contrast). Non-hex colours keep the dark ink.
 */
export function initialsInk(bg: string): string {
  if (!/^#[0-9a-f]{6}$/i.test(bg)) return "#11181f";
  const l = luminance(bg);
  const onWhite = 1.05 / (l + 0.05);
  const onDark = (l + 0.05) / (luminance("#11181f") + 0.05);
  return onWhite > onDark ? "#ffffff" : "#11181f";
}

/** The palette a config asks for; the contrast style brings the colour-blind one along. */
export function paletteOf(cfg: { palette?: string; style?: string } | undefined): string[] {
  const named = cfg?.palette && PALETTES[cfg.palette];
  if (named) return named;
  if (cfg?.style === "clear") return PALETTES.system;
  return cfg?.style === "contrast" ? PALETTES.colorblind : PERSON_PALETTE;
}

export const DEFAULT_HOUR_HEIGHT = 64; // px per hour in the day view
export const HOUR_HEIGHT_MIN = 40;
export const HOUR_HEIGHT_MAX = 96;

// HA weather condition -> mdi icon
export const WEATHER_ICON: Record<string, string> = {
  "clear-night": "weather-night",
  cloudy: "weather-cloudy",
  fog: "weather-fog",
  hail: "weather-hail",
  lightning: "weather-lightning",
  "lightning-rainy": "weather-lightning-rainy",
  partlycloudy: "weather-partly-cloudy",
  pouring: "weather-pouring",
  rainy: "weather-rainy",
  snowy: "weather-snowy",
  "snowy-rainy": "weather-snowy-rainy",
  sunny: "weather-sunny",
  windy: "weather-windy",
  "windy-variant": "weather-windy-variant",
  exceptional: "weather-cloudy-alert",
};

// CalendarEntityFeature bitmask (home-assistant/core)
export const FEAT_CREATE = 1;
export const FEAT_DELETE = 2;
export const FEAT_UPDATE = 4;

/** Built-in keyword -> emoji map for auto_icons (DE + EN). First match wins. */
export const ICON_MAP: Array<[RegExp, string]> = [
  [/zahnarzt|dentist|kieferortho|zähne|zaehne|teeth|zahnputz/i, "🦷"],
  [/hausaufgab|homework/i, "📚"],
  [/ranzen|schultasche|school ?bag/i, "🎒"],
  [/aufräum|aufraeum|tidy/i, "🧸"],
  [/arzt|doctor|doktor|klinik|hospital|therapie|physio|impf/i, "🩺"],
  [/geburtstag|geb\.|birthday|jubiläum|jubilaeum|anniversary/i, "🎂"],
  [/schwimm|swim|hallenbad|baden/i, "🏊"],
  [/fußball|fussball|soccer|football|training/i, "⚽"],
  [/sport|gym|fitness|turnen|joggen|laufen|workout/i, "🏃"],
  [/reit|pferd|pony|horse/i, "🐴"],
  [/tanz|ballett|dance/i, "🩰"],
  [/klavier|gitarre|musik|music|chor|singen|band|orchester|instrument/i, "🎵"],
  [
    /schule|unterricht|klasse|klassenverbund|school|nachhilfe|lernen|prüfung|pruefung|klausur/i,
    "🎒",
  ],
  [/kita|kindergarten|krippe|hort/i, "🧸"],
  [/frühstück|fruehstueck|breakfast/i, "🥐"],
  // before the meals: "Mittagsschlaf" (nap) contains "Mittag" (lunch)
  [/schlaf|nap|ruhezeit|mittagsschlaf/i, "😴"],
  [/mittag|lunch|abendessen|dinner|essen|kochen|restaurant|brunch/i, "🍽️"],
  [/kaffee|coffee|café|cafe/i, "☕"],
  [/urlaub|ferien|vacation|holiday|reise|trip|strand|beach/i, "🏖️"],
  [/flug|flight|airport|flughafen/i, "✈️"],
  [/zug|bahn|train|abfahrt|ankunft/i, "🚆"],
  [/kino|film|movie|cinema/i, "🎬"],
  [/party|feier|fest|celebration/i, "🎉"],
  [/einkauf|shopping|supermarkt|einkaufen|besorgung/i, "🛒"],
  [/putz|reinig|cleaning|wäsche|waesche|müll|muell|garbage|trash/i, "🧹"],
  [/spiel|freispiel|play|angebotszeit/i, "🧸"],
  [/meeting|besprechung|termin|call|konferenz|conference|office|büro|buero|arbeit|work/i, "💼"],
  [/friseur|haircut|hairdresser|frisör|frisoer/i, "💇"],
  [/kirche|church|gottesdienst|messe|religion/i, "⛪"],
  [/pause|hofpause|break/i, "⏸️"],
];

// Test for an emoji already present in a title (avoid adding a second one).
export const HAS_EMOJI = /\p{Extended_Pictographic}/u;

/** One item of a `todo.*` list, as `todo/item/list` returns it. */
export interface TodoItem {
  uid: string;
  summary: string;
  status: "needs_action" | "completed";
  due?: string; // "YYYY-MM-DD" or an ISO datetime
}

/** An open task pinned to the person whose list it came from. */
export interface BoardTask {
  personIdx: number;
  entity: string;
  uid: string;
  summary: string;
  due: Date;
  allDayDue: boolean; // due is a plain date, so it belongs to the whole day
  overdue: boolean;
}

/** End of the moment a task is still in time for. */
export const taskDeadline = (due: string): Date =>
  new Date(due.length <= 10 ? `${due}T23:59:59` : due);

export const pad = (n: number) => String(n).padStart(2, "0");

/** local Date -> "YYYY-MM-DDTHH:mm" for <input type=datetime-local> */
export const toLocalInput = (d: Date) =>
  new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
/** local Date -> "YYYY-MM-DD" for <input type=date> */
export const toLocalDate = (d: Date) =>
  new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
/** midnight (local) of the given date */
export const startOfDay = (d: Date) => {
  const x = new Date(d);
  x.setHours(0, 0, 0, 0);
  return x;
};

export const personColor = (p: PersonConfig, idx: number, palette: string[] = FALLBACK_COLORS) =>
  p.color || palette[idx % palette.length];

/** Deterministic palette color from a string (for location/calendar coloring). */
export const hashColor = (s: string): string => {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return FALLBACK_COLORS[h % FALLBACK_COLORS.length];
};

/**
 * Auto-detect family members: every person.* entity becomes a row, and
 * calendar.* entities are matched by entity slug or friendly name.
 * Exported so the editor can offer a one-click "detect" button.
 */
export function autoDetectPersons(hass: HomeAssistant): PersonConfig[] {
  const states = hass?.states ?? {};
  const calendars = Object.keys(states).filter((id) => id.startsWith("calendar."));
  const norm = (s: string) =>
    s
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]/g, "");
  const persons: PersonConfig[] = [];
  for (const id of Object.keys(states)) {
    if (!id.startsWith("person.")) continue;
    const slug = id.slice("person.".length);
    const friendly = (states[id].attributes?.friendly_name as string | undefined) ?? slug;
    const key = norm(slug);
    const keyF = norm(friendly);
    const matched = calendars.filter((c) => {
      const cSlug = norm(c.slice("calendar.".length));
      const cName = norm((states[c].attributes?.friendly_name as string | undefined) ?? "");
      return (
        cSlug === key ||
        cSlug.includes(key) ||
        (keyF.length > 2 && (cSlug.includes(keyF) || cName.includes(keyF)))
      );
    });
    persons.push({
      name: friendly,
      person: id,
      calendar: matched.length === 1 ? matched[0] : matched.length ? matched : "",
    });
    if (persons.length >= 10) break;
  }
  return persons;
}

/* ------------------------------------------------------------------ */
/*  Card                                                               */
/* ------------------------------------------------------------------ */
