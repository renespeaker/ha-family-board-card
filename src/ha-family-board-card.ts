import { LitElement, html, css, nothing, PropertyValues } from "lit";
import { PERSON_PALETTE } from "./shared/person-palette";
import { property, state } from "lit/decorators.js";
import type {
  HomeAssistant,
  LovelaceCard,
  LovelaceCardConfig,
  LovelaceCardEditor,
} from "custom-card-helpers";
import {
  RawEvent,
  BoardEvent,
  LaidOutEvent,
  addDays,
  daysBetween,
  parseRawEvent,
  splitIntoSegments,
  splitAcrossDays,
  layoutDayColumns,
  dragTimes,
  detectDayAlerts,
  detectLate,
  birthdayAge,
  detectRideAlerts,
  findDriver,
  hasWord,
  RIDE_WORDS,
  type Driver,
  buildRrule,
  parseQuickAdd,
  parseAiEvents,
  presentInWeek,
  presentState,
  type FoundEvent,
  foldFlag,
  ingredientLines,
  mealieRecipeId,
  mealieIngredients,
  RepeatFreq,
  liveToApiEvent,
  afterAnyPrefix,
  prefixList,
  matchesQuery,
  claimsFor,
} from "./events";
import {
  localize,
  formatTime,
  formatMinutes,
  formatCountdown,
  weekdayNames,
  formatWeekRange,
} from "./localize";
import {
  clearCall,
  etaMinutes,
  guessNotify,
  notifyService,
  parseMessage,
  parseTopic,
  dndActive,
  pingCall,
  presenceSpans,
  rideCall,
  type PingTopic,
  type PresenceSpan,
} from "./companion";
import { eventVCal, qrPath } from "./qr";

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */
type ViewName = "now" | "day" | "week" | "month" | "agenda" | "timeline" | "tasks";
/** Canonical toggle order. */
const ALL_VIEWS: ViewName[] = ["now", "day", "timeline", "week", "month", "agenda", "tasks"];
/** Views shown when `views` is not configured. "now" is opt-in, so existing boards stay as they are. */
const DEFAULT_VIEWS: ViewName[] = ["day", "timeline", "week", "month", "agenda"];
/** The scroll areas `full_height` stretches, one per view. */
const FULL_HEIGHT_BOXES = ".board, .tlwrap, .weekwrap, .monthwrap, .agenda";

interface PersonConfig {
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
interface Overflow {
  col: number;
  cols: number;
  startMin: number;
  endMin: number;
  count: number;
}

/** State of the create/edit dialog. */
interface DialogState {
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

const DEFAULT_HOUR_HEIGHT = 64; // px per hour in the day view
const HOUR_HEIGHT_MIN = 40;
const HOUR_HEIGHT_MAX = 96;

// HA weather condition -> mdi icon
const WEATHER_ICON: Record<string, string> = {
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
const FEAT_CREATE = 1;
const FEAT_DELETE = 2;
const FEAT_UPDATE = 4;

/** Built-in keyword -> emoji map for auto_icons (DE + EN). First match wins. */
const ICON_MAP: Array<[RegExp, string]> = [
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
const HAS_EMOJI = /\p{Extended_Pictographic}/u;

/** One item of a `todo.*` list, as `todo/item/list` returns it. */
interface TodoItem {
  uid: string;
  summary: string;
  status: "needs_action" | "completed";
  due?: string; // "YYYY-MM-DD" or an ISO datetime
}

/** An open task pinned to the person whose list it came from. */
interface BoardTask {
  personIdx: number;
  entity: string;
  uid: string;
  summary: string;
  due: Date;
  allDayDue: boolean; // due is a plain date, so it belongs to the whole day
  overdue: boolean;
}

/** End of the moment a task is still in time for. */
const taskDeadline = (due: string): Date => new Date(due.length <= 10 ? `${due}T23:59:59` : due);

const pad = (n: number) => String(n).padStart(2, "0");

/** local Date -> "YYYY-MM-DDTHH:mm" for <input type=datetime-local> */
const toLocalInput = (d: Date) =>
  new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
/** local Date -> "YYYY-MM-DD" for <input type=date> */
const toLocalDate = (d: Date) =>
  new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
/** midnight (local) of the given date */
const startOfDay = (d: Date) => {
  const x = new Date(d);
  x.setHours(0, 0, 0, 0);
  return x;
};

const personColor = (p: PersonConfig, idx: number, palette: string[] = FALLBACK_COLORS) =>
  p.color || palette[idx % palette.length];

/** Deterministic palette color from a string (for location/calendar coloring). */
const hashColor = (s: string): string => {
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
export class FamilyBoardCard extends LitElement implements LovelaceCard {
  @property({ attribute: false }) public hass!: HomeAssistant;
  @state() private _config!: FamilyBoardConfig;
  @state() private _events: BoardEvent[] = [];
  @state() private _view: ViewName = "day";
  @state() private _day: number = (new Date().getDay() + 6) % 7;
  @state() private _weekOffset = 0;
  @state() private _monthOffset = 0;
  @state() private _dialog?: DialogState;
  @state() private _loadError = false;
  @state() private _loading = false;
  @state() private _fitPx = 0;
  @state() private _shownP: number[] = []; // brought back by hand although away (present_*)
  @state() private _pick: number[] | null = null; // person_filter: who this device shows (null = not chosen, [] = all)
  @state() private _narrow = false; // phone-sized screen
  @state() private _pinsOpen = false; // phone: the pin board is folded into one button
  @state() private _hiddenP: number[] = []; // temporarily hidden persons (header click) // measured px/min when fit_height is on (0 = not measured)
  @state() private _drag?: {
    raw: RawEvent;
    mode: "move" | "resize";
    deltaMin: number;
    moved: boolean;
    busy: boolean;
  };

  private _dragStartY = 0;
  private _dragStartX = 0;
  private _dragAxis: "x" | "y" = "y";
  private _dragPx = 1;
  private _dragGrid = 30;
  private _suppressClick = false;
  private _raw: RawEvent[] = [];
  /** Coming events that match `countdowns` (now view), up to countdown_days ahead. */
  @state() private _countdowns: RawEvent[] = [];
  private _countdownKey = "";
  /** Events of the shared family calendars (personIdx -1); never part of _raw. */
  @state() private _family: RawEvent[] = [];
  private _fetchedKey = "";
  @state() private _tasks: Record<string, TodoItem[]> = {};
  @state() private _search = ""; // the search text (show_search)
  @state() private _searchOpen = false;
  private _rawAll: RawEvent[] = []; // all events, whatever the search shows
  private _taskSig: Record<string, string> = {};
  private _timer?: number;
  private _tick?: number;
  @state() private _forecast: Record<string, { temp: number; low?: number; condition: string }> =
    {};
  private _weatherKey = "";
  private _scrolledKey = "";
  private _restoreFocus?: HTMLElement;
  private _ro?: ResizeObserver;
  private _lastInteract = Date.now();

  public static async getConfigElement(): Promise<LovelaceCardEditor> {
    await import("./editor");
    return document.createElement("ha-family-board-card-editor") as LovelaceCardEditor;
  }

  /** Zero-config start: detect person.* entities and match their calendars. */
  public static getStubConfig(hass?: HomeAssistant): FamilyBoardConfig {
    const persons = hass ? autoDetectPersons(hass) : [];
    return {
      type: "custom:family-board-card",
      view: "day",
      time_grid: 30,
      start_hour: 6,
      end_hour: 22,
      show_weekends: true,
      show_now_line: true,
      color_by: "person",
      persons: persons.length
        ? persons
        : [
            { name: "Person 1", person: "", calendar: "" },
            { name: "Person 2", person: "", calendar: "" },
          ],
    };
  }

  public setConfig(config: FamilyBoardConfig): void {
    if (!config.persons || !Array.isArray(config.persons)) {
      // setConfig runs before `hass` is assigned, so this falls back to the
      // browser language rather than the HA profile language.
      throw new Error(this._t("err_no_persons"));
    }
    this._config = config;
    const enabled = this._enabledViews;
    const wanted = config.view ?? "day";
    this._view = enabled.includes(wanted) ? wanted : enabled[0];
    const home = this._homePosition();
    this._day = home.day;
    this._weekOffset = home.week;
    // persons flagged `hidden` start collapsed (the header toggle brings them back)
    this._hiddenP = config.persons.map((p, i) => (p.hidden ? i : -1)).filter((i) => i >= 0);
    this._loadPick();
    // simple size knobs -> CSS tokens (also overridable via theme/card-mod)
    const colMin = Number(config.col_min_width);
    if (Number.isFinite(colMin) && colMin >= 60) {
      this.style.setProperty("--fb-col-min", `${Math.min(colMin, 400)}px`);
    } else {
      this.style.removeProperty("--fb-col-min");
    }
    this.toggleAttribute("compact", config.compact === true);
    this.toggleAttribute("simple", config.simple === true);
    const look = STYLES.includes(config.style as StyleName) ? config.style : "classic";
    if (look === "classic") this.removeAttribute("fbstyle");
    else this.setAttribute("fbstyle", look as string);
    this._themeKey = ""; // a new config re-applies theme and colours
    this._applyHaTheme();
    this.toggleAttribute("slim", config.slim_header === true);
    const evSize = Number(config.event_size);
    if (Number.isFinite(evSize) && evSize >= 8 && evSize <= 20) {
      this.style.setProperty("--fb-event-size", `${evSize}px`);
      this.style.setProperty("--fb-chip-size", `${Math.max(evSize - 1, 8)}px`);
    } else {
      this.style.removeProperty("--fb-event-size");
      this.style.removeProperty("--fb-chip-size");
    }
    const radius = Number(config.radius);
    if (Number.isFinite(radius) && radius >= 0 && radius <= 20) {
      this.style.setProperty("--fb-radius", `${radius}px`);
      this.style.setProperty("--fb-radius-sm", `${Math.max(radius - 2, 2)}px`);
    } else {
      this.style.removeProperty("--fb-radius");
      this.style.removeProperty("--fb-radius-sm");
    }
    const pastOp = Number(config.past_opacity);
    if (Number.isFinite(pastOp) && pastOp >= 10 && pastOp <= 100) {
      this.style.setProperty("--fb-past-opacity", `${pastOp / 100}`);
    } else {
      this.style.removeProperty("--fb-past-opacity");
    }
    if (this.isConnected) this._startTimer();
  }

  /** Views shown in the toggle (config order-independent, default all). */
  private get _enabledViews(): ViewName[] {
    const v = this._config?.views;
    if (this._config?.simple === true) {
      // simple mode keeps to the calm views; without a choice: now and today
      const calm = (Array.isArray(v) ? v : []).filter((x) => ["now", "day", "tasks"].includes(x));
      return ALL_VIEWS.filter((x) => (calm.length ? calm : ["now", "day"]).includes(x));
    }
    const chosen = Array.isArray(v)
      ? ALL_VIEWS.filter(
          (x) => v.includes(x) && !(x === "tasks" && this._config?.show_tasks === false),
        )
      : [];
    if (chosen.length) return chosen;
    // asking for the now view as default is enough to switch it on
    return this._config?.view === "now" ? ["now", ...DEFAULT_VIEWS] : [...DEFAULT_VIEWS];
  }

  /** JS weekday (0=Sun..6=Sat) of the configured week start. */
  private get _firstDayJs(): number {
    return this._config?.first_day === "sunday" ? 0 : 1;
  }

  /**
   * JS weekday the shown week starts on. With `first_day: today` the week
   * rolls: today and the next six days, so a wall tablet on a Sunday shows the
   * coming week. The month grid keeps its columns (`_firstDayJs`).
   */
  private get _weekStartJs(): number {
    return this._config?.first_day === "today" ? new Date().getDay() : this._firstDayJs;
  }
  /** Column index (0..6 from week start) of the real today. */
  private _todayIndex(): number {
    return (new Date().getDay() - this._weekStartJs + 7) % 7;
  }

  /** Start of the week (per `first_day`) that `date` falls into. */
  private _weekStart(date: Date): Date {
    const d = startOfDay(date);
    d.setDate(d.getDate() - ((d.getDay() - this._weekStartJs + 7) % 7));
    return d;
  }

  /**
   * Where the card comes to rest: today, shifted by `day_offset` days. A
   * kitchen display can stand on tomorrow that way. The shift has to carry
   * across the week boundary - "Sunday + 1" is Monday of the following week,
   * not Monday of this one - so it yields a day index and a week offset.
   */
  private _homePosition(): { day: number; week: number } {
    const offset = Math.trunc(Number(this._config?.day_offset ?? 0));
    if (!Number.isFinite(offset) || offset === 0) {
      return { day: this._todayIndex(), week: 0 };
    }
    const today = startOfDay(new Date());
    const target = addDays(today, offset);
    const week = daysBetween(this._weekStart(today), this._weekStart(target)) / 7;
    return { day: (target.getDay() - this._weekStartJs + 7) % 7, week };
  }

  public getCardSize(): number {
    return 12;
  }

  /**
   * Minute tick so countdowns, progress bars and the clock stay live when idle.
   * Aligned to the start of each minute - otherwise the clock in the now view
   * could lag up to 59 seconds behind.
   */
  private _scheduleTick(): void {
    const wait = 60000 - (Date.now() % 60000) + 50;
    this._tick = window.setTimeout(() => {
      this._kioskReturn();
      this._ridePush();
      this.requestUpdate();
      this._scheduleTick();
    }, wait);
  }

  public connectedCallback(): void {
    super.connectedCallback();
    document.addEventListener("keydown", this._onKeyDown);
    document.addEventListener("visibilitychange", this._onVisible);
    window.addEventListener("focus", this._onVisible);
    this._startTimer();
    this.addEventListener("pointerdown", this._onInteract);
    this.addEventListener("touchstart", this._onSwipeStart, { passive: true });
    this.addEventListener("touchend", this._onSwipeEnd, { passive: true });
    this.addEventListener("touchcancel", this._onSwipeCancel, { passive: true });
    this.addEventListener("click", this._onClickAfterSwipe, true);
    this._scheduleTick();
    this._measureNarrow();
    // recompute the fit-to-height scaling whenever the card is resized
    if (typeof ResizeObserver !== "undefined") {
      this._ro = new ResizeObserver(() =>
        requestAnimationFrame(() => {
          this._measureFit();
          this._measureNarrow();
        }),
      );
      this._ro.observe(this);
    }
  }

  public disconnectedCallback(): void {
    super.disconnectedCallback();
    document.removeEventListener("keydown", this._onKeyDown);
    document.removeEventListener("visibilitychange", this._onVisible);
    window.removeEventListener("focus", this._onVisible);
    this.removeEventListener("pointerdown", this._onInteract);
    this._unsubscribe();
    this._fetchedKey = ""; // back on screen: fetch (and subscribe) afresh
    this.removeEventListener("touchstart", this._onSwipeStart);
    this.removeEventListener("touchend", this._onSwipeEnd);
    this.removeEventListener("touchcancel", this._onSwipeCancel);
    this.removeEventListener("click", this._onClickAfterSwipe, true);
    this._stopTimer();
    if (this._saverTimer) {
      clearInterval(this._saverTimer);
      this._saverTimer = undefined;
    }
    if (this._tick) {
      clearTimeout(this._tick);
      this._tick = undefined;
    }
    this._ro?.disconnect();
    this._ro = undefined;
    window.removeEventListener("pointermove", this._onDragMove);
    window.removeEventListener("pointerup", this._onDragUp);
  }

  /** Colours chosen in the editor, as the card's own theme variables. */
  private _colorVars(config: FamilyBoardConfig): Record<string, string> {
    const hex = (v: unknown) =>
      typeof v === "string" && /^#[0-9a-f]{6}$/i.test(v.trim()) ? v.trim() : undefined;
    const out: Record<string, string> = {};
    const set = (name: string, value?: string) => {
      if (value) out[name] = value;
    };
    const accent = hex(config.accent_color);
    set("--fb-accent", accent);
    set("--primary-color", accent);
    set("--fb-now-color", hex(config.now_color));
    const bg = hex(config.background_color);
    for (const name of [
      "--card-background-color",
      "--ha-card-background",
      "--primary-background-color",
    ])
      set(name, bg);
    // keep the text readable on whatever background was picked
    const dark = bg ? luminance(bg) < 0.18 : undefined; // where black and white text read equally well
    set("--primary-text-color", dark === undefined ? undefined : dark ? "#f1f1f1" : "#1f1f1f");
    set("--secondary-text-color", dark === undefined ? undefined : dark ? "#b4b4b4" : "#5f5f5f");
    set(
      "--secondary-background-color",
      bg ? `color-mix(in srgb, ${bg} 88%, ${dark ? "#ffffff" : "#000000"})` : undefined,
    );
    set(
      "--divider-color",
      bg ? (dark ? "rgba(255, 255, 255, 0.14)" : "rgba(0, 0, 0, 0.12)") : undefined,
    );
    return out;
  }

  private get _palette(): string[] {
    return paletteOf(this._config);
  }

  private get _progressOn(): boolean {
    return this._config?.show_progress !== false;
  }
  /** Whether an event is happening right now. */
  private _isCurrent(e: BoardEvent): boolean {
    const n = Date.now();
    return e.ref.start.getTime() <= n && n < e.ref.end.getTime();
  }
  /** Elapsed percentage (0–100) of a currently running event. */
  private _progressPct(e: BoardEvent): number {
    const s = e.ref.start.getTime();
    const en = e.ref.end.getTime();
    if (en <= s) return 0;
    return Math.min(100, Math.max(0, ((Date.now() - s) / (en - s)) * 100));
  }

  private _onInteract = (): void => {
    if (this._saverOn) {
      // the touch only ends the slideshow; it must not open what lies below
      this._eatClick = true;
      this.requestUpdate();
    }
    this._lastInteract = Date.now();
    // a touch at night wakes the board for a while (auto_return, at least 2 min)
    if (this._nightWindow()) {
      this._wakeUntil = Date.now() + this._wakeMin * 60000;
      this.requestUpdate();
    }
  };

  private get _wakeMin(): number {
    return Math.max(Number(this._config.auto_return) || 0, 2);
  }

  /** A configured motion or presence sensor reports "on". */
  private get _motion(): boolean {
    const ids = this._config?.night_wake_entity;
    const list = Array.isArray(ids) ? ids : ids ? [ids] : [];
    return list.some((id) => this.hass?.states[id]?.state === "on");
  }

  private _themeKey = "";
  private _themeVars: string[] = [];
  /**
   * The card's own colour variables, in one place:
   * - `ha_theme`: one of the installed Home Assistant themes, whatever the
   *   dashboard uses - its variables and its light or dark part;
   * - on top, the colours picked in the editor (accent, now line, background).
   * Only variables set here are ever removed again. Also mirrors HA's dark
   * mode as [fbdark] for styles with a light and a dark face.
   */
  private _applyHaTheme(): void {
    if (!this._config) return;
    const themes = (this.hass as any)?.themes;
    const dark = themes?.darkMode === true;
    this.toggleAttribute("fbdark", dark);
    const name = this._config.ha_theme;
    const theme = name ? themes?.themes?.[name] : undefined;
    const key = `${name ?? ""}|${dark}|${theme ? JSON.stringify(theme) : ""}`;
    if (key === this._themeKey) return;
    this._themeKey = key;
    const vars: Record<string, string> = {};
    if (theme && typeof theme === "object") {
      const { modes, ...base } = theme as Record<string, unknown> & {
        modes?: Record<string, Record<string, unknown>>;
      };
      for (const [k, v] of Object.entries({ ...base, ...(modes?.[dark ? "dark" : "light"] ?? {}) }))
        if (typeof v === "string" || typeof v === "number") vars[`--${k}`] = String(v);
    }
    Object.assign(vars, this._colorVars(this._config));
    for (const prop of this._themeVars) if (!(prop in vars)) this.style.removeProperty(prop);
    for (const [prop, v] of Object.entries(vars)) this.style.setProperty(prop, v);
    this._themeVars = Object.keys(vars);
  }

  protected willUpdate(changed: PropertyValues): void {
    this._applyHaTheme();
    // movement in the room wakes the night screen; it stays awake while the
    // sensor reports motion and for a while after (like a touch)
    if (changed.has("hass")) {
      const motion = this._motion;
      // count the while from the last movement, also when it just stopped
      if ((motion || this._hadMotion) && this._nightWindow()) {
        this._wakeUntil = Date.now() + this._wakeMin * 60000;
      }
      this._hadMotion = motion;
    }
  }

  private _hadMotion = false;

  private _wakeUntil = 0;
  private _wasNight = false;

  /** Minutes of the day for "HH:MM" or "HH:MM:SS", or null. */
  private static _clockMin(v?: string): number | null {
    const m = /^(\d{1,2}):(\d{2})/.exec(String(v ?? "").trim());
    if (!m) return null;
    const min = Number(m[1]) * 60 + Number(m[2]);
    return min >= 0 && min < 1440 ? min : null;
  }

  /** Inside the configured night hours (may cross midnight)? */
  private _nightWindow(): boolean {
    const from = FamilyBoardCard._clockMin(this._config?.night_start);
    const to = FamilyBoardCard._clockMin(this._config?.night_end);
    if (from === null || to === null || from === to) return false;
    const now = new Date();
    const min = now.getHours() * 60 + now.getMinutes();
    return from < to ? min >= from && min < to : min >= from || min < to;
  }

  /** The night screen is showing: night hours, no dialog, not woken by a touch. */
  private get _night(): boolean {
    return this._nightWindow() && !this._dialog && Date.now() >= this._wakeUntil && !this._motion;
  }

  /** The view whose data is needed: at night the night screen's (that of the now view). */
  private get _dataView(): ViewName {
    return this._night ? "now" : this._view;
  }

  /** Kiosk mode: after `auto_return` minutes without touch, go back to the default view. */
  private _kioskReturn(): void {
    const min = Number(this._config?.auto_return ?? 0);
    if (!Number.isFinite(min) || min <= 0) return;
    if (Date.now() - this._lastInteract < min * 60000) return;
    if (this._dialog) return; // never yank an open dialog away
    const wanted = this._config.view ?? "day";
    const view = this._enabledViews.includes(wanted) ? wanted : this._enabledViews[0];
    if (this._view !== view) this._view = view;
    const home = this._homePosition();
    if (this._weekOffset !== home.week) this._weekOffset = home.week;
    if (this._monthOffset !== 0) this._monthOffset = 0;
    if (this._hiddenP.length) this._hiddenP = [];
    if (this._shownP.length) this._shownP = [];
    this._day = home.day;
  }

  /** Refresh when the tab/tablet becomes visible again. */
  private _onVisible = (): void => {
    if (document.visibilityState !== "hidden" && this.hass && this._config) this._refetch();
  };

  private _onKeyDown = (e: KeyboardEvent): void => {
    if (e.key === "Escape" && this._dialog) {
      e.stopPropagation();
      this._closeDialog();
    } else if (e.key === "Tab" && this._dialog) {
      this._trapTab(e);
    }
  };

  /** Keep Tab inside the open dialog (it is modal). */
  private _trapTab(e: KeyboardEvent): void {
    const root = this.renderRoot as ShadowRoot;
    const dlg = root.querySelector(".dialog") as HTMLElement | null;
    if (!dlg) return;
    const items = [
      ...dlg.querySelectorAll<HTMLElement>(
        'button, input, select, textarea, a[href], [tabindex]:not([tabindex="-1"])',
      ),
    ].filter((el) => !(el as HTMLButtonElement).disabled && el.offsetParent !== null);
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    const active = root.activeElement as HTMLElement | null;
    const inside = !!active && dlg.contains(active);
    if (e.shiftKey && (!inside || active === first || active === dlg)) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && (!inside || active === last)) {
      e.preventDefault();
      first.focus();
    }
  }

  private _startTimer(): void {
    this._stopTimer();
    const s = this._config?.refresh_interval ?? 300;
    if (s > 0) this._timer = window.setInterval(() => this._refetch(), s * 1000);
  }
  private _stopTimer(): void {
    if (this._timer) {
      clearInterval(this._timer);
      this._timer = undefined;
    }
  }

  protected updated(changed: PropertyValues): void {
    if ((changed.has("hass") || changed.has("_config")) && this.hass && this._config) {
      this._maybeFetch();
      this._maybeFetchWeather();
      this._maybeFetchCountdowns();
      this._maybeFetchTasks();
      this._maybeFetchPresence();
      this._ridePush();
      this._maybeLoadSaver();
      this._maybeLoadBackground();
    } else if (
      (changed.has("_view") || changed.has("_weekOffset") || changed.has("_monthOffset")) &&
      this.hass &&
      this._config
    ) {
      // navigating needs other data - don't wait for the next hass update
      this._maybeFetch();
      this._maybeFetchCountdowns();
    }
    // remember the board's height, so the slideshow takes the same place
    if (!this._saverOn && !this._night && this.offsetHeight > 200) this._boardH = this.offsetHeight;
    this._syncSaver();
    // entering or leaving the night screen needs other data, and other colours
    const night = this._night;
    this.toggleAttribute("night", night);
    if (night !== this._wasNight && this.hass && this._config) {
      this._wasNight = night;
      this._maybeFetch();
      this._maybeFetchCountdowns();
    }
    if (changed.has("_dialog")) this._manageDialogFocus(changed.get("_dialog") as DialogState);
    this._syncTabs(changed.has("_view") || changed.has("_config"));
    this._measureFit();
    this._syncHeaderOffset();
    this._maybeScrollToNow();
  }

  /** Publish the person header's height so the all-day row can stick below it. */
  private _syncHeaderOffset(): void {
    const board = this.renderRoot?.querySelector(".board") as HTMLElement | null;
    const header = board?.querySelector(".header-row") as HTMLElement | null;
    if (!board || !header) return;
    const want = `${header.offsetHeight}px`;
    if (board.style.getPropertyValue("--fb-head-h") !== want) {
      board.style.setProperty("--fb-head-h", want);
    }
  }

  /**
   * When `fit_height` is on, shrink the day grid so the whole start..end range
   * fits inside the board without scrolling. Only ever scales DOWN from the
   * configured hour height (never blows small days up into giant blocks).
   */
  private _measureFit(): void {
    this._applyFullHeight();
    if (!this._config?.fit_height || this._view !== "day") {
      if (this._fitPx !== 0) this._fitPx = 0;
      return;
    }
    const board = this.renderRoot?.querySelector(".board") as HTMLElement | null;
    if (!board) return;
    const header = board.querySelector(".header-row") as HTMLElement | null;
    const allday = board.querySelector(".allday-row") as HTMLElement | null;
    const day = this._visibleDays.includes(this._day) ? this._day : this._visibleDays[0];
    const win = this._dayWindow(day);
    const span = win.endMin - win.startMin;
    if (span <= 0) return;
    const chrome = (header?.offsetHeight ?? 0) + (allday?.offsetHeight ?? 0);
    const avail = board.clientHeight - chrome - 2;
    if (avail <= 0) return;
    const configuredPx =
      Math.min(HOUR_HEIGHT_MAX, Math.max(HOUR_HEIGHT_MIN, this._hourHeight)) / 60;
    // shrink to fit, floored at the minimum readable height, capped at configured
    const px = Math.max(HOUR_HEIGHT_MIN / 60, Math.min(configuredPx, avail / span));
    if (Math.abs(px - this._fitPx) > 0.02) this._fitPx = px;
  }

  /**
   * `full_height`: stretch the active view's scroll area (day board,
   * timeline, week, month, agenda) down to the bottom of the viewport
   * (wall-tablet / panel view). Applied as inline styles so the default
   * caps (--fb-*-max-height) stay for normal dashboards.
   */
  private _applyFullHeight(): void {
    const boxes = this.renderRoot?.querySelectorAll<HTMLElement>(FULL_HEIGHT_BOXES);
    for (const box of boxes ?? []) {
      if (!this._config?.full_height) {
        if (box.style.height) {
          box.style.height = "";
          box.style.maxHeight = "";
        }
        continue;
      }
      const top = box.getBoundingClientRect().top + window.scrollY;
      const h = Math.max(200, Math.round(window.innerHeight - top - 16));
      const want = `${h}px`;
      if (box.style.height !== want) {
        box.style.height = want;
        box.style.maxHeight = want;
      }
    }
  }

  /**
   * Scroll the active view to "now" once per view state: the day and timeline
   * views to the current time, the agenda to today's section (or, when today
   * has no events, to the next day that has some).
   */
  private _maybeScrollToNow(): void {
    if (this._config?.scroll_to_now === false) return;
    if (this._view === "day") this._scrollDayToNow();
    else if (this._view === "timeline") this._scrollTimelineToNow();
    else if (this._view === "agenda") this._scrollAgendaToToday();
  }

  /** Guard so each view scrolls only once per week/day/size state. */
  private _scrollOnce(extra: string): boolean {
    const key = `${this._view}|${this._weekOffset}|${this._day}|${extra}`;
    if (key === this._scrolledKey) return false;
    this._scrolledKey = key;
    return true;
  }

  /** Offset of `el` inside the scroll container `box`, independent of layout. */
  private static _offsetIn(box: HTMLElement, el: HTMLElement): number {
    return el.getBoundingClientRect().top - box.getBoundingClientRect().top + box.scrollTop;
  }

  private _scrollDayToNow(): void {
    const day = this._visibleDays.includes(this._day) ? this._day : this._visibleDays[0];
    if (!this._isRealToday(day)) return;
    const board = this.renderRoot?.querySelector(".board") as HTMLElement | null;
    const now = this.renderRoot?.querySelector(".nowline") as HTMLElement | null;
    if (!board || !now) return;
    if (!this._scrollOnce(String(this._config?.hour_height))) return;
    requestAnimationFrame(() => {
      const target = now.offsetTop - board.clientHeight / 3;
      board.scrollTo({ top: Math.max(0, target), behavior: "smooth" });
    });
  }

  /** Timeline runs horizontally: bring the now line into the left third. */
  private _scrollTimelineToNow(): void {
    const day = this._visibleDays.includes(this._day) ? this._day : this._visibleDays[0];
    if (!this._isRealToday(day)) return;
    const wrap = this.renderRoot?.querySelector(".tlwrap") as HTMLElement | null;
    const now = this.renderRoot?.querySelector(".tlnow") as HTMLElement | null;
    if (!wrap || !now) return;
    if (!this._scrollOnce(String(this._config?.hour_width))) return;
    requestAnimationFrame(() => {
      const left =
        now.getBoundingClientRect().left - wrap.getBoundingClientRect().left + wrap.scrollLeft;
      wrap.scrollTo({ left: Math.max(0, left - wrap.clientWidth / 3), behavior: "smooth" });
    });
  }

  /**
   * Agenda lists the whole week, so on a wall tablet today sits below the fold.
   * Scroll its day section to the top; empty days are not rendered, so fall
   * back to the next day that has events.
   */
  private _scrollAgendaToToday(): void {
    const today = this._visibleDays.find((d) => this._isRealToday(d));
    if (today === undefined) return;
    const box = this.renderRoot?.querySelector(".agenda") as HTMLElement | null;
    if (!box) return;
    const days = Array.from(box.querySelectorAll<HTMLElement>(".agenda-day"));
    const target = days.find((el) => Number(el.dataset.day) >= today);
    if (!target) return;
    if (!this._scrollOnce(String(days.length))) return;
    requestAnimationFrame(() => {
      box.scrollTo({
        top: Math.max(0, FamilyBoardCard._offsetIn(box, target)),
        behavior: "smooth",
      });
    });
  }

  /** Focus the first dialog field on open; restore focus on close. */
  private _manageDialogFocus(prev?: DialogState): void {
    if (this._dialog && !prev) {
      this._restoreFocus = (this.renderRoot as ShadowRoot)?.activeElement as HTMLElement;
      requestAnimationFrame(() => {
        // first field; a read-only event has none - then the dialog itself, so
        // keyboard and screen reader users still land inside it
        const dlg = this.renderRoot?.querySelector(".dialog") as HTMLElement | null;
        const input = dlg?.querySelector("input:not([disabled])") as HTMLElement | null;
        (input ?? dlg)?.focus();
      });
    } else if (!this._dialog && prev) {
      this._restoreFocus?.focus?.();
      this._restoreFocus = undefined;
    }
  }

  /* ---- data ---------------------------------------------------- */
  private _weekBounds(): { monday: Date; nextMonday: Date } {
    const now = new Date();
    const monday = new Date(now); // "monday" = configured week start
    monday.setHours(0, 0, 0, 0);
    monday.setDate(
      now.getDate() - ((now.getDay() - this._weekStartJs + 7) % 7) + this._weekOffset * 7,
    );
    const nextMonday = new Date(monday);
    nextMonday.setDate(monday.getDate() + 7);
    return { monday, nextMonday };
  }

  /** Grid geometry for the currently shown month (week-start aware). */
  private _monthGrid(): { gridStart: Date; weeks: number; month: number; year: number } {
    const base = new Date();
    const target = new Date(base.getFullYear(), base.getMonth() + this._monthOffset, 1);
    const offset = (target.getDay() - this._firstDayJs + 7) % 7;
    const gridStart = startOfDay(new Date(target.getFullYear(), target.getMonth(), 1 - offset));
    const daysInMonth = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate();
    const weeks = Math.ceil((offset + daysInMonth) / 7);
    return { gridStart, weeks, month: target.getMonth(), year: target.getFullYear() };
  }

  /** Fetch window for the current view. */
  private _fetchRange(): { start: Date; end: Date } {
    if (this._dataView === "now") {
      // from today on, so "next" still finds Monday's first event on a Sunday night
      const start = startOfDay(new Date());
      return { start, end: addDays(start, 8) };
    }
    if (this._view === "month") {
      const { gridStart, weeks } = this._monthGrid();
      return { start: gridStart, end: addDays(gridStart, weeks * 7) };
    }
    const { monday, nextMonday } = this._weekBounds();
    return { start: monday, end: nextMonday };
  }

  private async _maybeFetch(): Promise<void> {
    const cals =
      this._config.persons.map((p) => this._calsOf(p).join("+")).join(",") +
      `|${this._familyCals().join("+")}`;
    const scope =
      this._dataView === "now"
        ? `n${toLocalDate(new Date())}`
        : this._view === "month"
          ? `m${this._monthOffset}`
          : `w${this._weekOffset}${this._config.first_day === "today" ? toLocalDate(new Date()) : ""}`;
    const key = `${scope}|${cals}`;
    if (key === this._fetchedKey) return;
    this._fetchedKey = key;
    // only before the very first answer: after an edit the cache is stale
    if (!this._cacheTried) {
      this._cacheTried = true;
      this._loadCache(key);
    }
    await this._fetchEvents();
  }

  /** Force a refresh on next update (e.g. after a mutation or timer). */
  private async _refetch(): Promise<void> {
    this._fetchedKey = "";
    await this._maybeFetch();
  }

  /** The lists of the `lists` option, only real todo entities. */
  private _listEntities(): string[] {
    const l = this._config?.lists;
    return (Array.isArray(l) ? l : l ? [l] : []).filter(
      (e) => typeof e === "string" && e.startsWith("todo."),
    );
  }

  /** Every `todo.*` list assigned to a person, deduplicated. */
  private _taskEntities(): string[] {
    const out: string[] = [];
    const pin = this._config?.pinboard;
    if (typeof pin === "string" && pin.startsWith("todo.")) out.push(pin);
    for (const e of this._listEntities()) if (!out.includes(e)) out.push(e);
    const shop = this._config?.shopping_list;
    if (typeof shop === "string" && shop.startsWith("todo.") && !out.includes(shop)) out.push(shop);
    for (const p of this._persons) {
      if (this._config?.show_tasks === false) break; // to-dos switched off: not even asked for
      const lists = Array.isArray(p.tasks) ? p.tasks : p.tasks ? [p.tasks] : [];
      for (const e of lists) if (e && !out.includes(e)) out.push(e);
    }
    return out;
  }

  /**
   * Read the assigned todo lists. Nothing is configured -> not a single call
   * goes out, so a board without tasks behaves exactly as it always did. A
   * `todo.*` entity carries its open-item count as state, so its state plus
   * last_changed tells us when a list actually needs re-reading.
   */
  private async _maybeFetchTasks(): Promise<void> {
    const entities = this._taskEntities();
    if (entities.length === 0) {
      if (Object.keys(this._tasks).length) {
        this._tasks = {};
        this._taskSig = {};
      }
      return;
    }
    const stale = entities.filter((e) => {
      const st = this.hass.states[e];
      const sig = st ? `${st.state}|${st.last_changed}` : "missing";
      if (this._taskSig[e] === sig) return false;
      this._taskSig[e] = sig;
      return true;
    });
    if (stale.length === 0) return;
    const next = { ...this._tasks };
    await Promise.all(
      stale.map(async (entity_id) => {
        try {
          const res = await this.hass.callWS<{ items: TodoItem[] }>({
            type: "todo/item/list",
            entity_id,
          });
          next[entity_id] = res?.items ?? [];
        } catch (_e) {
          // A list that cannot be read must not take the calendar down with it.
          next[entity_id] = [];
        }
      }),
    );
    this._tasks = next;
  }

  /**
   * Every to-do of one person: their own lists, and with `lists_by_name` the
   * items of the shared `lists` that start with their name or claim prefix
   * ("Mia: take out the bins"), shown without it.
   */
  private _itemsOf(idx: number): Array<{ entity: string; item: TodoItem; summary: string }> {
    const out: Array<{ entity: string; item: TodoItem; summary: string }> = [];
    if (this._config?.show_tasks === false) return out;
    for (const entity of this._personLists(idx))
      for (const item of this._tasks[entity] ?? [])
        out.push({ entity, item, summary: item.summary });
    if (this._config.lists_by_name) {
      const p = this._persons[idx];
      const flags = [this._personName(p, idx), ...prefixList(p.claim_prefix)];
      const own = this._personLists(idx);
      for (const entity of this._listEntities()) {
        if (own.includes(entity)) continue;
        for (const item of this._tasks[entity] ?? []) {
          const rest = afterAnyPrefix(item.summary, flags);
          if (rest !== null && rest.trim()) out.push({ entity, item, summary: rest.trim() });
        }
      }
    }
    return out;
  }

  /**
   * Open tasks of one person that are due on `date` or already overdue.
   * Overdue ones are pulled onto today so they cannot quietly fall off the
   * bottom of the week.
   */
  private _tasksFor(idx: number, date: Date): BoardTask[] {
    if (this._isOff(idx)) return [];
    const person = this._persons[idx];
    const mine = this._itemsOf(idx);
    if (mine.length === 0) return [];
    const dayStart = startOfDay(date);
    const dayEnd = addDays(dayStart, 1);
    const now = new Date();
    const isToday = startOfDay(now).getTime() === dayStart.getTime();
    const out: BoardTask[] = [];
    for (const { entity, item, summary } of mine) {
      {
        if (item.status !== "needs_action" || !item.due) continue;
        if (this._search && !matchesQuery(this._search, [summary, person?.name])) continue;
        const deadline = taskDeadline(item.due);
        if (isNaN(deadline.getTime())) continue;
        const overdue = deadline.getTime() < now.getTime();
        const onThisDay =
          deadline.getTime() >= dayStart.getTime() && deadline.getTime() < dayEnd.getTime();
        // overdue ones live on today only, not also on the day they were due
        if (overdue ? !isToday : !onThisDay) continue;
        out.push({
          personIdx: idx,
          entity,
          uid: item.uid,
          summary,
          due: deadline,
          allDayDue: item.due.length <= 10,
          overdue,
        });
      }
    }
    return out.sort((a, b) => a.due.getTime() - b.due.getTime());
  }

  /** Fetch the daily forecast for the configured weather entity (once/day). */
  private _countdownPatterns(): string[] {
    const c = this._config.countdowns;
    return (Array.isArray(c) ? c : []).map((p) => String(p).trim().toLowerCase()).filter(Boolean);
  }

  /**
   * Countdowns look further ahead than any view (default 60 days), so they
   * get a request of their own - only while the now view, which shows them,
   * is open, and once a day.
   */
  private async _maybeFetchCountdowns(): Promise<void> {
    const pats = this._countdownPatterns();
    const days = Math.min(Math.max(Number(this._config.countdown_days ?? 60) || 60, 1), 366);
    const cals = [
      ...this._config.persons.flatMap((p, idx) => this._calsOf(p).map((c) => [c, idx] as const)),
      ...this._familyCals().map((c) => [c, -1] as const),
    ].filter(([c]) => this.hass.states[c]);
    if (!pats.length || this._dataView !== "now" || !cals.length) {
      if (this._countdowns.length) this._countdowns = [];
      this._countdownKey = "";
      return;
    }
    const today = startOfDay(new Date());
    const key = `${toLocalDate(today)}|${days}|${pats.join(",")}|${cals.map(([c]) => c).join(",")}`;
    if (key === this._countdownKey) return;
    this._countdownKey = key;
    const start = encodeURIComponent(today.toISOString());
    const end = encodeURIComponent(addDays(today, days + 1).toISOString());
    const found: RawEvent[] = [];
    await Promise.all(
      cals.map(async ([cal, idx]) => {
        try {
          const events = await this.hass.callApi<any[]>(
            "GET",
            `calendars/${cal}?start=${start}&end=${end}`,
          );
          for (const ev of events) {
            const raw = parseRawEvent(ev, idx, cal, "");
            if (!raw || this._hidden(raw.summary) || !this._allowed(raw.summary)) continue;
            if (this._isPrivate(cal, ev)) continue; // a countdown would give the title away
            raw.summary = this._cleanTitle(raw.summary);
            const title = raw.summary.toLowerCase();
            if (pats.some((p) => title.includes(p))) found.push(raw);
          }
        } catch (e) {
          // a calendar that fails just has no countdowns
        }
      }),
    );
    // one chip per event, even when it sits in several calendars
    const seen = new Set<string>();
    this._countdowns = found
      .sort((a, b) => a.start.getTime() - b.start.getTime())
      .filter((r) => {
        const k = `${r.summary}|${r.start.getTime()}`;
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      });
  }

  /** "🏖️ Urlaub · in 12 Tagen" for events that have not started yet. */
  private _countdownBand() {
    const now = new Date();
    const today = startOfDay(now);
    const items = this._countdowns.filter((r) => r.start.getTime() > now.getTime()).slice(0, 6);
    if (!items.length) return nothing;
    const rtf = new Intl.RelativeTimeFormat(this.hass.locale?.language || undefined, {
      numeric: "auto",
    });
    return html`<div class="cdband" role="list">
      ${items.map((r) => {
        const n = daysBetween(today, startOfDay(r.start));
        const when = n === 0 ? formatTime(this.hass, r.start) : rtf.format(n, "day");
        const color =
          r.personIdx >= 0
            ? personColor(this._persons[r.personIdx], r.personIdx, this._palette)
            : this._calMeta(r.calendar).color || "var(--secondary-text-color)";
        const icon = this._calIcon(r.calendar);
        return html`<span class="cdchip" role="listitem" style="--fc:${color}">
          ${
            icon
              ? html`<ha-icon .icon=${icon}></ha-icon>`
              : HAS_EMOJI.test(r.summary)
                ? nothing
                : html`<span aria-hidden="true">${this._autoIcon(r.summary, true) || "⏳"}</span>`
          }<span class="famtext">${this._shown(r.summary, r.start)}</span> <b>${when}</b>
        </span>`;
      })}
    </div>`;
  }

  private async _maybeFetchWeather(): Promise<void> {
    const ent = this._config.weather_entity;
    if (!ent || this._config.show_weather === false || !this.hass.states[ent]) {
      if (Object.keys(this._forecast).length) this._forecast = {};
      this._weatherKey = "";
      return;
    }
    const key = `${ent}|${new Date().toISOString().slice(0, 10)}`;
    if (key === this._weatherKey) return;
    this._weatherKey = key;
    try {
      const res: any = await this.hass.callWS({
        type: "call_service",
        domain: "weather",
        service: "get_forecasts",
        service_data: { type: "daily" },
        target: { entity_id: ent },
        return_response: true,
      });
      const list: any[] = res?.response?.[ent]?.forecast ?? [];
      const map: Record<string, { temp: number; low?: number; condition: string }> = {};
      for (const f of list) {
        if (!f?.datetime) continue;
        map[toLocalDate(new Date(f.datetime))] = {
          temp: Math.round(f.temperature),
          low: typeof f.templow === "number" ? Math.round(f.templow) : undefined,
          condition: f.condition,
        };
      }
      this._forecast = map;
    } catch (e) {
      this._forecast = {};
    }
  }

  /**
   * Weather chip for a given date, or nothing. "full" shows high/low, "short"
   * only the high (week rows), "icon" just the symbol (month cells); the
   * tooltip always carries the complete forecast.
   */
  private _weatherChip(date: Date, size: "full" | "short" | "icon" = "full") {
    const f = this._forecast[toLocalDate(date)];
    if (!f) return nothing;
    const icon = WEATHER_ICON[f.condition] || "weather-cloudy";
    const unit = (this.hass.config as any)?.unit_system?.temperature ?? "°";
    const temps = f.low === undefined ? `${f.temp}${unit}` : `${f.temp}${unit} / ${f.low}${unit}`;
    const text = size === "icon" ? "" : size === "short" ? `${f.temp}${unit}` : temps;
    return html`<span class="wx ${size}" title="${f.condition} · ${temps}">
      <ha-icon icon="mdi:${icon}"></ha-icon>${text}
    </span>`;
  }

  /** Whether an event title matches a configured hide pattern (case-insensitive). */
  private _hidden(summary: string): boolean {
    const pats = this._config.hide_patterns;
    if (!Array.isArray(pats) || pats.length === 0) return false;
    const s = summary.toLowerCase();
    return pats.some((p) => {
      const pat = String(p).trim().toLowerCase();
      return pat.length > 0 && s.includes(pat);
    });
  }

  /** Allow-list: when set, only events whose title matches a pattern are shown. */
  private _allowed(summary: string): boolean {
    const pats = this._config.show_patterns;
    if (!Array.isArray(pats) || pats.length === 0) return true;
    const s = summary.toLowerCase();
    return pats.some((p) => {
      const pat = String(p).trim().toLowerCase();
      return pat.length > 0 && s.includes(pat);
    });
  }

  /** Clean up titles via replace_patterns entries: "search => replacement". */
  private _cleanTitle(summary: string): string {
    const pats = this._config.replace_patterns;
    if (!Array.isArray(pats) || pats.length === 0) return summary;
    let out = summary;
    for (const p of pats) {
      const raw = String(p);
      const idx = raw.indexOf("=>");
      const from = (idx >= 0 ? raw.slice(0, idx) : raw).trim();
      const to = idx >= 0 ? raw.slice(idx + 2).trim() : "";
      if (from.length === 0) continue;
      out = out.split(from).join(to);
    }
    return out.replace(/\s{2,}/g, " ").trim() || summary;
  }

  /**
   * Private: the calendar is marked `private: true`, or the title or description
   * matches a private pattern. Checked on the event as Home Assistant sends it.
   */
  private _isPrivate(cal: string, ev: any): boolean {
    if (ev?.fb_private === true || this._calMeta(cal).private === true) return true;
    const pats = this._config.private_patterns;
    if (!Array.isArray(pats) || pats.length === 0) return false;
    const text = `${ev?.summary ?? ""} ${ev?.description ?? ""}`.toLowerCase();
    return pats.some((p) => {
      const pat = String(p).trim().toLowerCase();
      return pat.length > 0 && text.includes(pat);
    });
  }

  /** Only the time stays; title, place and notes are gone before anything renders. */
  private _makePrivate(raw: RawEvent): void {
    raw.summary = `🔒 ${this._t("private")}`;
    delete raw.location;
    delete raw.description;
    raw.private = true;
  }

  /** Whether an event title marks it as tentative/provisional (case-insensitive). */
  private _matchesTentative(summary: string): boolean {
    const pats = this._config.tentative_patterns;
    if (!Array.isArray(pats) || pats.length === 0) return false;
    const s = summary.toLowerCase();
    return pats.some((p) => {
      const pat = String(p).trim().toLowerCase();
      return pat.length > 0 && s.includes(pat);
    });
  }

  /**
   * Raw API events per calendar for the shown range (REST shape). A fetch, a
   * live push or the cache fills it; _rebuild turns it into the board.
   */
  private _calData = new Map<string, any[]>();
  private _fetchGen = 0;
  private _cacheTried = false;

  /** Every calendar the board reads (people and family), once each. */
  private _allCals(): string[] {
    const cals = [
      ...this._config.persons.flatMap((p) => this._calsOf(p)),
      ...this._familyCals(),
      ...this._routedCals(),
    ];
    return [...new Set(cals)].filter((cal) => this.hass.states[cal]);
  }

  /**
   * The flags that hand a shared (routed) calendar's events to a person:
   * claim_prefix, title_prefix and - unless the calendar says name_flags:
   * false - the person's name.
   */
  private _flagsOf(p: PersonConfig, cal: string): string[] {
    const names = this._calMeta(cal).name_flags !== false && p.name?.trim() ? [p.name.trim()] : [];
    return [...prefixList(p.claim_prefix), ...prefixList(p.title_prefix), ...names];
  }

  /**
   * A new event made in a person's column: when that column only shows the
   * calendar's events with the person's flag (title_prefix, or a shared
   * calendar), put the first flag in front so the event shows up there.
   */
  private _withFlag(idx: number, cal: string, summary: string): string {
    const p = this._persons[idx];
    if (!p) return summary;
    const own = prefixList(p.title_prefix);
    const routed = this._routedCals().includes(cal);
    // an unflagged event stays in a column that lists the calendar itself
    // (e.g. the family column of the shared calendar): no flag needed there
    const needs = own.length > 0 || (routed && !this._calsOf(p).includes(cal));
    if (!needs) return summary;
    const flags = routed ? this._flagsOf(p, cal) : own;
    if (!flags.length || afterAnyPrefix(summary, flags) !== null) return summary;
    const first = own[0] ?? flags[0];
    return /[:/|–—-]$/u.test(first) ? `${first} ${summary}` : `${first}: ${summary}`;
  }

  /** Calendars whose events are handed out to people by `claim_prefix`. */
  private _routedCals(): string[] {
    return Object.entries(this._config.calendars ?? {})
      .filter(([, meta]) => meta?.route_by_prefix === true)
      .map(([cal]) => cal);
  }

  private async _fetchEvents(): Promise<void> {
    const gen = ++this._fetchGen;
    const { start, end } = this._fetchRange();
    const startIso = encodeURIComponent(start.toISOString());
    const endIso = encodeURIComponent(end.toISOString());
    const cals = this._allCals();
    let anyError = false;
    this._loading = true;
    const data = new Map<string, any[]>();
    await Promise.all(
      cals.map(async (cal) => {
        try {
          data.set(
            cal,
            await this.hass.callApi<any[]>(
              "GET",
              `calendars/${cal}?start=${startIso}&end=${endIso}`,
            ),
          );
        } catch (err) {
          anyError = true;
        }
      }),
    );
    // a newer request (other week, other view) has started meanwhile: its answer wins
    if (gen !== this._fetchGen) return;
    this._calData = data;
    this._rebuild();
    this._loadError = anyError && this._raw.length === 0;
    this._loading = false;
    this._saveCache();
    this._subscribe(start, end, cals);
  }

  /** People's and family events from _calData, filtered and cleaned. */
  private _rebuild(): void {
    const raws: RawEvent[] = [];
    const persons = this._config.persons;
    const routed = this._routedCals();
    // on a shared (routed) calendar both fields hand events out: a person's
    // title_prefix flags count as claims too, so "B: …" shows only for her;
    // and every person's name counts as a flag there, with no setup at all
    // ("Zoé: dentist", "Kino (Lina)", "Zoé + Lina: shopping")
    const claimersFor = (cal: string) =>
      persons.map((p) => ({ claim_prefix: this._flagsOf(p, cal) }));
    persons.forEach((p, idx) => {
      const color = personColor(p, idx, this._palette);
      const own = this._calsOf(p);
      // a shared calendar marked route_by_prefix also feeds the people who claim its events
      for (const cal of [...own, ...routed.filter((c) => !own.includes(c))]) {
        const meta = this._calMeta(cal);
        const tf = meta.title_field;
        const isRouted = routed.includes(cal);
        for (const ev of this._calData.get(cal) ?? []) {
          const raw = parseRawEvent(ev, idx, cal, color);
          if (!raw) continue;
          let claimed = false;
          if (isRouted) {
            // an event can belong to several people ("R+B: …"): each of them shows it
            const claims = claimsFor(raw.summary, claimersFor(cal));
            const mine = claims.find((c) => c.idx === idx);
            if (claims.length ? !mine : !own.includes(cal)) continue;
            if (mine) {
              claimed = true;
              if (meta.strip_prefix && mine.rest) raw.summary = mine.rest;
            }
          }
          // title_prefix filters the person's own calendars; claimed events already matched
          if (
            !claimed &&
            prefixList(p.title_prefix).length &&
            afterAnyPrefix(raw.summary, p.title_prefix) === null
          )
            continue;
          // optional per-calendar override: take the title from another
          // field (school feeds often hide the subject in `description`)
          if (tf) {
            const alt = (ev as Record<string, unknown>)[tf];
            if (typeof alt === "string" && alt.trim()) raw.summary = alt.trim();
          }
          if (this._hidden(raw.summary) || !this._allowed(raw.summary)) continue;
          if (this._matchesTentative(raw.summary)) raw.tentative = true;
          raw.summary = this._cleanTitle(raw.summary);
          if (this._isPrivate(cal, ev)) this._makePrivate(raw);
          raws.push(raw);
        }
      }
    });
    const family: RawEvent[] = [];
    for (const cal of this._familyCals()) {
      const isRouted = routed.includes(cal);
      for (const ev of this._calData.get(cal) ?? []) {
        const raw = parseRawEvent(ev, -1, cal, this._calMeta(cal).color ?? "");
        // claimed by a person: shown in their column instead
        if (raw && isRouted && claimsFor(raw.summary, claimersFor(cal)).length) continue;
        if (raw && !this._hidden(raw.summary) && this._allowed(raw.summary)) {
          raw.summary = this._cleanTitle(raw.summary);
          family.push(raw);
        }
      }
    }
    let cleaned = raws;
    if (this._config.filter_duplicates) {
      // same title/start/end within ONE person (e.g. mirrored in two calendars)
      const seen = new Set<string>();
      cleaned = raws.filter((r) => {
        const key = `${r.personIdx}|${r.summary}|${r.start.getTime()}|${r.end.getTime()}`;
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      });
    }
    // everything, unfiltered by the search: reminders must not miss a ride
    this._rawAll = cleaned;
    if (this._search) {
      // the search shows only what it finds: title, place, notes and the person
      const q = this._search;
      const hit = (r: RawEvent) =>
        !r.private &&
        matchesQuery(q, [
          r.summary,
          r.source,
          r.location,
          r.description,
          persons[r.personIdx]?.name,
        ]);
      cleaned = cleaned.filter(hit);
      family.splice(0, family.length, ...family.filter(hit));
    }
    this._family = family.sort(
      (a, b) => Number(b.allDay) - Number(a.allDay) || a.start.getTime() - b.start.getTime(),
    );
    this._raw = cleaned;
    // Week views index events by weekday; month builds its own grid from _raw.
    const { monday } = this._weekBounds();
    this._events =
      this._view === "month" ? [] : cleaned.flatMap((r) => splitIntoSegments(r, monday));
    this._ridePush(); // a ride may have just arrived within its push window
  }

  /*
   * Live updates (Home Assistant 2026.5+): calendar/event/subscribe pushes a
   * calendar's events for a range at once and again whenever they change, so
   * a change made on the phone shows on the wall tablet without waiting for
   * the refresh. On an older Home Assistant the command is unknown and the
   * board simply keeps polling (refresh_interval).
   */
  private _subs: Array<() => unknown> = [];
  private _subKey = "";

  private async _subscribe(start: Date, end: Date, cals: string[]): Promise<void> {
    const conn = (this.hass as any)?.connection;
    const key = `${start.toISOString()}|${end.toISOString()}|${cals.join(",")}`;
    if (key === this._subKey) return;
    this._unsubscribe();
    this._subKey = key;
    if (typeof conn?.subscribeMessage !== "function") return;
    for (const cal of cals) {
      try {
        const unsub = await conn.subscribeMessage(
          (msg: { events?: any[] | null }) => {
            // null: the calendar could not be read just now - keep what we have
            if (key !== this._subKey || !Array.isArray(msg?.events)) return;
            this._calData.set(cal, msg.events.map(liveToApiEvent));
            this._rebuild();
            this._saveCache();
          },
          {
            type: "calendar/event/subscribe",
            entity_id: cal,
            start: start.toISOString(),
            end: end.toISOString(),
          },
        );
        if (key !== this._subKey) {
          Promise.resolve(unsub()).catch(() => undefined);
          return;
        }
        this._subs.push(unsub);
      } catch (err) {
        // older Home Assistant: no live updates, polling carries on
        return;
      }
    }
  }

  private _unsubscribe(): void {
    for (const unsub of this._subs) Promise.resolve(unsub()).catch(() => undefined);
    this._subs = [];
    this._subKey = "";
  }

  /*
   * Instant display: the last events seen for this board and range are kept
   * in the browser and shown at once after a reload (wall tablet, app start),
   * until the fresh answer arrives. Per browser only; never older than a day.
   */
  private get _cacheId(): string {
    const cals = this._config.persons.map((p) => this._calsOf(p).join("+")).join(",");
    return `family-board-card:${cals}|${this._familyCals().join("+")}`;
  }

  private _saveCache(): void {
    try {
      const data = JSON.stringify({
        key: this._fetchedKey,
        at: Date.now(),
        // private events are stored without their details
        cals: [...this._calData].map(([cal, evs]) => [
          cal,
          evs.map((ev: any) =>
            this._isPrivate(cal, ev)
              ? {
                  ...ev,
                  summary: "",
                  location: undefined,
                  description: undefined,
                  uid: undefined, // some feeds build it from the title
                  fb_private: true,
                }
              : ev,
          ),
        ]),
      });
      if (data.length < 500000) localStorage.setItem(this._cacheId, data);
    } catch (e) {
      // private mode, full storage: no cache, no harm
    }
  }

  /** Show cached events for `key` while the request for it is still running. */
  private _loadCache(key: string): void {
    try {
      const c = JSON.parse(localStorage.getItem(this._cacheId) ?? "null");
      if (!c || c.key !== key || Date.now() - c.at > 86400000 || !Array.isArray(c.cals)) return;
      this._calData = new Map(c.cals);
      this._rebuild();
    } catch (e) {
      // unreadable cache: ignore it
    }
  }

  /* ---- capabilities -------------------------------------------- */
  /** A person's calendars, normalized to a (possibly empty) array. */
  /** Shared family calendars (holidays, bin collection …), not tied to a person. */
  private _familyCals(): string[] {
    const f = this._config.family_calendars;
    const fam = (Array.isArray(f) ? f : f ? [f] : []).filter(Boolean);
    // meal plans travel with the family calendars: fetched, cached and shown alike
    return [...fam, ...this._mealCals().filter((c) => !fam.includes(c))];
  }

  /** Calendars of the meal plan (meal_calendars). */
  private _mealCals(): string[] {
    const m = this._config?.meal_calendars;
    return (Array.isArray(m) ? m : m ? [m] : []).filter(Boolean);
  }

  /** Family events touching the given local day. */
  private _familyOn(date: Date): RawEvent[] {
    const from = startOfDay(date).getTime();
    const to = addDays(startOfDay(date), 1).getTime();
    const meals = this._mealCals();
    const isMeal = (r: RawEvent) => (meals.includes(r.calendar) ? 0 : 1);
    return this._family
      .filter((r) => r.start.getTime() < to && r.end.getTime() > from)
      .sort((a, b) => isMeal(a) - isMeal(b)); // what's for dinner comes first
  }

  /** One family event as a chip: icon, time (if it starts that day), title. */
  private _familyChip(r: RawEvent, date: Date) {
    const color = this._calMeta(r.calendar).color || "var(--secondary-text-color)";
    const icon = this._calIcon(r.calendar);
    const emoji = !icon && this._iconsOn ? this._autoIcon(r.summary) : "";
    const starts = toLocalDate(r.start) === toLocalDate(date);
    const time = !r.allDay && starts ? formatTime(this.hass, r.start) : "";
    const label = `${this._shown(r.summary, r.start)}${time ? `, ${time}` : ""} (${this._calLabel(r.calendar)})`;
    if (this._mealCals().includes(r.calendar)) {
      // a meal opens: description, ingredients and "onto the shopping list"
      return html`<button
        class="famchip meal"
        style="--fc:${color}"
        title=${label}
        aria-label=${label}
        @click=${(e: Event) => {
          e.stopPropagation();
          this._meal = r;
          this._loadMealie(r);
        }}
      >
        ${icon ? html`<ha-icon .icon=${icon}></ha-icon>` : nothing}<span class="famtext"
          >${this._shown(r.summary, r.start)}</span
        >
      </button>`;
    }
    return html`<span class="famchip" style="--fc:${color}" title=${label}>
      ${icon ? html`<ha-icon .icon=${icon}></ha-icon>` : nothing}${emoji}${
        time ? html`<b>${time}</b> ` : nothing
      }<span class="famtext">${this._shown(r.summary, r.start)}</span>
    </span>`;
  }

  /** Band of family events for a day (day/timeline/now view), or nothing. */
  private _familyBand(date: Date) {
    const items = this._familyOn(date);
    if (!items.length) return nothing;
    return html`<div class="famband" role="list" aria-label=${this._t("family")}>
      ${items.map((r) => html`<span role="listitem">${this._familyChip(r, date)}</span>`)}
    </div>`;
  }

  private _calsOf(p: PersonConfig): string[] {
    if (Array.isArray(p.calendar)) return p.calendar.filter(Boolean);
    return p.calendar ? [p.calendar] : [];
  }
  /** Calendars of a person that allow creating events. */
  private _writableCals(p: PersonConfig): string[] {
    return this._calsOf(p).filter((c) => this._canCreate(c));
  }
  /** Whether the person's add (+) affordance should be shown. */
  private _personCanCreate(p: PersonConfig): boolean {
    return this._writableCals(p).length > 0;
  }
  private _calFeatures(entity?: string): number {
    // a locked board treats every calendar as read-only: no create, edit, drag or delete
    if (!entity || this._locked) return 0;
    const st = this.hass.states[entity];
    return Number(st?.attributes?.supported_features ?? 0);
  }
  private _canCreate(entity?: string) {
    return (this._calFeatures(entity) & FEAT_CREATE) !== 0;
  }
  private _canUpdate(entity?: string) {
    return (this._calFeatures(entity) & FEAT_UPDATE) !== 0;
  }
  private _canDelete(entity?: string) {
    return (this._calFeatures(entity) & FEAT_DELETE) !== 0;
  }

  /* ---- helpers ------------------------------------------------- */
  private get _persons(): PersonConfig[] {
    return this._config.persons;
  }
  private get _grid(): number {
    return this._config.time_grid ?? 30;
  }
  /** Pixels per minute on the horizontal timeline axis. */
  private get _tlPxPerMin(): number {
    return Math.min(240, Math.max(48, Number(this._config.hour_width) || 96)) / 60;
  }
  /** Pixels per minute, derived from the configurable hour height (or fit mode). */
  /** Configured hour height; simple mode never goes below the largest, its big type needs it. */
  private get _hourHeight(): number {
    const h = Number(this._config.hour_height ?? DEFAULT_HOUR_HEIGHT) || DEFAULT_HOUR_HEIGHT;
    return this._simple ? Math.max(h, HOUR_HEIGHT_MAX) : h;
  }

  private get _pxPerMin(): number {
    if (this._config.fit_height && this._fitPx > 0) return this._fitPx;
    const h = Math.min(HOUR_HEIGHT_MAX, Math.max(HOUR_HEIGHT_MIN, this._hourHeight));
    return h / 60;
  }
  private get _startMin(): number {
    return (this._config.start_hour ?? 6) * 60;
  }
  private get _endMin(): number {
    return (this._config.end_hour ?? 22) * 60;
  }
  /**
   * Visible minute window of the day view. With `trim_hours` (default on) the
   * configured start/end window is shrunk to the hours that actually contain
   * events, so the occupied part of the day gets the full height instead of
   * being squeezed by empty morning/evening hours.
   */
  private _dayWindow(day: number): { startMin: number; endMin: number } {
    const cfgStart = this._startMin;
    const cfgEnd = this._endMin;
    if (this._config.trim_hours === false) return { startMin: cfgStart, endMin: cfgEnd };
    const evs = this._events.filter((e) => e.day === day && !e.allDay);
    if (evs.length === 0) return { startMin: cfgStart, endMin: cfgEnd };
    let first = Math.min(...evs.map((e) => e.startMin));
    let last = Math.max(...evs.map((e) => e.endMin));
    // keep the now-line visible on today
    if (this._isRealToday(day)) {
      const now = new Date();
      const nowMin = now.getHours() * 60 + now.getMinutes();
      if (nowMin >= cfgStart && nowMin <= cfgEnd) {
        first = Math.min(first, nowMin);
        last = Math.max(last, nowMin);
      }
    }
    let s = Math.max(cfgStart, Math.floor(first / 60) * 60);
    let e = Math.min(cfgEnd, Math.ceil(last / 60) * 60);
    // never shrink below a sane 6-hour window
    const MIN_WINDOW = 6 * 60;
    if (e - s < MIN_WINDOW) {
      e = Math.min(cfgEnd, s + MIN_WINDOW);
      s = Math.max(cfgStart, e - MIN_WINDOW);
    }
    return { startMin: s, endMin: e };
  }
  /** Column index (0..6 from week start) -> JS weekday (0=Sun..6=Sat). */
  private _jsDay(index: number): number {
    return (this._weekStartJs + index) % 7;
  }
  private get _visibleDays(): number[] {
    const all = [0, 1, 2, 3, 4, 5, 6];
    if (this._config.show_weekends === false) {
      return all.filter((i) => {
        const js = this._jsDay(i);
        return js !== 0 && js !== 6; // hide Sat/Sun wherever they fall
      });
    }
    return all;
  }
  private _t(key: string): string {
    return localize(this.hass, key);
  }
  /** Optional per-calendar color/label from the `calendars:` mapping. */
  private _calMeta(entity?: string): {
    color?: string;
    label?: string;
    icon?: string;
    title_field?: string;
    private?: boolean;
    route_by_prefix?: boolean;
    strip_prefix?: boolean;
    name_flags?: boolean;
  } {
    return (entity && this._config.calendars?.[entity]) || {};
  }
  /** Link for a location, honouring the configurable `map_url` template. */
  private _mapUrl(location: string): string {
    const tpl = this._config.map_url;
    const q = encodeURIComponent(location);
    if (typeof tpl === "string" && tpl.includes("{location}")) return tpl.replace("{location}", q);
    return `https://www.google.com/maps/search/?api=1&query=${q}`;
  }
  /** Optional mdi icon configured for a calendar. */
  private _calIcon(entity?: string): string | undefined {
    const icon = this._calMeta(entity).icon;
    if (icon || !entity) return icon;
    return this._mealCals().includes(entity) ? "mdi:silverware-fork-knife" : undefined;
  }
  /** Small inline icon element for an event's calendar (or nothing). */
  private _calIconEl(e: BoardEvent) {
    const icon = this._calIcon(e.ref.calendar);
    return icon ? html`<ha-icon class="cicon" .icon=${icon}></ha-icon>` : nothing;
  }
  /** Display name of a calendar entity: mapping label > friendly name > id. */
  private _calLabel(entity: string): string {
    return (
      this._calMeta(entity).label ??
      ((this.hass.states[entity]?.attributes?.friendly_name as string | undefined) || entity)
    );
  }
  /** Color for an event respecting the color_by option. */
  private _eventColor(e: BoardEvent): string {
    const by = this._config.color_by;
    if (by === "location" && e.location) return hashColor(e.location);
    if (by === "calendar" && e.ref.calendar)
      return this._calMeta(e.ref.calendar).color ?? hashColor(e.ref.calendar);
    return e.color;
  }
  /** Whether an event has already ended (for dimming). */
  private _isPast(e: BoardEvent): boolean {
    return this._config.dim_past !== false && e.ref.end.getTime() <= Date.now();
  }
  /** Localized "Today"/"Tomorrow"/"Yesterday" for a date, else null. */
  private _relativeDay(date: Date): string | null {
    const diff = daysBetween(new Date(), date);
    if (diff === 0) return this._t("today");
    if (diff === 1) return this._t("tomorrow");
    if (diff === -1) return this._t("yesterday");
    return null;
  }
  /**
   * The view switch scrolls sideways when its tabs do not fit (phones): keep
   * the chosen tab in sight and fade the edge where more tabs wait.
   */
  private _syncTabs(viewChanged: boolean): void {
    const sw = this.renderRoot?.querySelector<HTMLElement>(".switch");
    if (!sw) return;
    if (viewChanged) {
      const on = sw.querySelector<HTMLElement>("button.on");
      if (on) {
        const left = on.offsetLeft - sw.offsetLeft;
        if (left < sw.scrollLeft) sw.scrollLeft = left - 8;
        else if (left + on.offsetWidth > sw.scrollLeft + sw.clientWidth)
          sw.scrollLeft = left + on.offsetWidth - sw.clientWidth + 8;
      }
    }
    this._fadeTabs(sw);
  }
  private _fadeTabs(sw: HTMLElement): void {
    const more = sw.scrollWidth - sw.clientWidth;
    sw.classList.toggle("fade-l", more > 1 && sw.scrollLeft > 1);
    sw.classList.toggle("fade-r", more > 1 && sw.scrollLeft < more - 1);
  }

  /** Phone-sized screen: the same 600px line the phone styles use. */
  private _measureNarrow(): void {
    this._narrow = window.matchMedia?.("(max-width: 600px)")?.matches === true;
  }

  /** Person temporarily hidden via header click (legend-style toggle). */
  private _isOff(idx: number): boolean {
    if (this._picked(idx) === false) return true;
    if (this._hiddenP.includes(idx)) return true;
    return this._away(idx) && !this._shownP.includes(idx);
  }

  /**
   * Not here: the present_entity says so, or it is not their week
   * (present_from / present_every). The column folds away like a collapsed
   * one, and a tap on the header still brings it back.
   */
  private _away(idx: number): boolean {
    const p = this._persons[idx];
    if (!p) return false;
    if (p.present_entity) {
      const st = this.hass?.states[p.present_entity]?.state;
      if (!presentState(st, p.present_state)) return true;
    }
    if (p.present_from) {
      const every = Number(p.present_every ?? 2) || 2;
      if (!presentInWeek(p.present_from, every, this._weekBounds().monday)) return true;
    }
    return false;
  }

  /**
   * The person of the Home Assistant user looking at the card: the person
   * entity carries the user id. A wall tablet with its own user has none.
   */
  private _meIdx(): number {
    const uid = (this.hass?.user as { id?: string } | undefined)?.id;
    if (!uid || !this._config.show_me) return -1;
    return this._persons.findIndex(
      (p) => !!p.person && this.hass.states[p.person]?.attributes?.user_id === uid,
    );
  }

  /** Who is picked on this device: the filter bar's choice, else "only me". */
  private _pickList(): number[] {
    if (this._config.person_filter && this._pick) return this._pick;
    const me = this._meIdx();
    return this._config.show_me === "only" && me >= 0 ? [me] : [];
  }

  /** undefined = no pick in force; false = this person is left out. */
  private _picked(idx: number): boolean | undefined {
    const list = this._pickList();
    return list.length ? list.includes(idx) : undefined;
  }

  /** Columns in the order they are drawn: one's own first with show_me, picked-out ones gone. */
  private _order(): number[] {
    const all = this._persons.map((_p, i) => i).filter((i) => this._picked(i) !== false);
    const me = this._meIdx();
    return me >= 0 && all.includes(me) ? [me, ...all.filter((i) => i !== me)] : all;
  }

  /** map over the drawn columns, like persons.map((p, i) => ...) */
  private _cols<T>(fn: (p: PersonConfig, i: number) => T): T[] {
    return this._order().map((i) => fn(this._persons[i], i));
  }

  private get _pickKey(): string {
    return `family-board-card:pick:${this._persons.map((p) => p.person ?? p.name ?? "").join(",")}`;
  }

  /** Filter bar tap: the first pick shows that person alone, more add up, "All" resets. */
  private _pickPerson(idx?: number): void {
    const now = this._pickList();
    let next: number[];
    if (idx === undefined) next = [];
    else if (now.includes(idx)) next = now.filter((i) => i !== idx);
    else next = [...now, idx].sort((a, b) => a - b);
    if (next.length >= this._persons.length) next = [];
    this._pick = next;
    this._hiddenP = this._hiddenP.filter((i) => !next.includes(i));
    try {
      localStorage.setItem(this._pickKey, JSON.stringify(next));
    } catch {
      /* private mode: the pick lasts until reload */
    }
  }

  private _loadPick(): void {
    this._pick = null;
    if (!this._config.person_filter) return;
    try {
      const v = JSON.parse(localStorage.getItem(this._pickKey) ?? "null");
      if (Array.isArray(v))
        this._pick = v.filter((i) => Number.isInteger(i) && i >= 0 && i < this._persons.length);
    } catch {
      /* nothing kept */
    }
  }

  private _filterBar() {
    const list = this._pickList();
    return html`<div class="pfilter" role="group" aria-label=${this._t("filter_people")}>
      <button
        class="pfall ${list.length ? "" : "on"}"
        aria-pressed=${list.length ? "false" : "true"}
        @click=${() => this._pickPerson()}
      >
        ${this._t("filter_all")}
      </button>
      ${this._persons.map((p, i) => {
        const on = list.includes(i);
        return html`<button
          class="pfchip ${on ? "on" : ""}"
          aria-pressed=${on ? "true" : "false"}
          title=${this._personName(p, i)}
          @click=${() => this._pickPerson(i)}
        >
          ${this._avatar(p, i)}<span class="pfname">${this._personName(p, i)}</span>
        </button>`;
      })}
    </div>`;
  }

  private _togglePerson(idx: number): void {
    if (this._isOff(idx)) {
      this._hiddenP = this._hiddenP.filter((i) => i !== idx);
      if (this._away(idx)) this._shownP = [...this._shownP, idx];
    } else {
      this._hiddenP = [...this._hiddenP, idx];
      this._shownP = this._shownP.filter((i) => i !== idx);
    }
  }
  private _timedFor(day: number, idx: number): LaidOutEvent[] {
    if (this._isOff(idx)) return [];
    const evs = this._events.filter(
      (e) => e.day === day && e.personIdx === idx && !e.allDay && !this._isBackground(e),
    );
    return layoutDayColumns(evs);
  }
  /** Threshold (minutes) at/above which a timed event becomes a background band. */
  private _bgMinMin(): number {
    const h = Number(this._config.background_hours ?? 3);
    if (!Number.isFinite(h) || h <= 0) return 0; // 0 disables background bands
    return h * 60;
  }
  /** Long, day-spanning events (e.g. OGS/Freispiel) shown as a faint full-width band. */
  private _isBackground(e: BoardEvent): boolean {
    const min = this._bgMinMin();
    return min > 0 && !e.allDay && e.endMin - e.startMin >= min;
  }
  /** Background-band segments for a person/day, longest first (so they stack cleanly). */
  private _bgFor(day: number, idx: number): BoardEvent[] {
    if (this._isOff(idx)) return [];
    return this._events
      .filter((e) => e.day === day && e.personIdx === idx && !e.allDay && this._isBackground(e))
      .sort((a, b) => b.endMin - b.startMin - (a.endMin - a.startMin));
  }
  /** Max side-by-side columns before dense overlaps collapse into a "+N" chip. */
  private _maxCols(): number {
    const n = Number(this._config.max_columns);
    if (!Number.isFinite(n) || n < 1) return 3;
    return Math.min(Math.round(n), 8);
  }
  /**
   * Cap the per-day overlap columns so events stay readable. Clusters with more
   * columns than `max_columns` keep the first columns and collapse the rest into
   * one "+N" overflow chip in the last column.
   */
  private _dayLayout(day: number, idx: number): { events: LaidOutEvent[]; overflows: Overflow[] } {
    const laid = this._timedFor(day, idx);
    const maxCols = this._maxCols();
    const byCluster = new Map<number, LaidOutEvent[]>();
    for (const e of laid) {
      const g = byCluster.get(e.cluster);
      if (g) g.push(e);
      else byCluster.set(e.cluster, [e]);
    }
    const events: LaidOutEvent[] = [];
    const overflows: Overflow[] = [];
    for (const group of byCluster.values()) {
      const trueCols = group[0].cols;
      if (trueCols <= maxCols) {
        events.push(...group);
        continue;
      }
      // Keep columns 0..maxCols-2, reserve the last column for the overflow chip.
      let count = 0;
      let startMin = Infinity;
      let endMin = -Infinity;
      for (const e of group) {
        if (e.col <= maxCols - 2) {
          events.push({
            ...e,
            cols: maxCols,
            span: Math.max(1, Math.min(e.span, maxCols - e.col)),
          });
        } else {
          count++;
          startMin = Math.min(startMin, e.startMin);
          endMin = Math.max(endMin, e.endMin);
        }
      }
      if (count > 0) {
        overflows.push({ col: maxCols - 1, cols: maxCols, startMin, endMin, count });
      }
    }
    return { events, overflows };
  }
  /** Display title, with "(day X/Y)" suffix for multi-day events. */
  /** A title as shown: with "turns 80" for birthdays when `birthday_age` is on. Display only. */
  private _shown(title: string, start: Date): string {
    if (this._config.birthday_age !== true) return title;
    const b = birthdayAge(title, start);
    return b ? `${b.title} (${this._t("turns_age").replace("{n}", String(b.age))})` : title;
  }

  private _evTitle(e: BoardEvent): string {
    const shown = this._shown(e.title, e.ref.start);
    const base = e.parts && e.parts > 1 ? `${shown} (${e.part}/${e.parts})` : shown;
    const icon = this._autoIcon(e.title);
    return icon ? `${icon} ${base}` : base;
  }

  /** Emoji for a title via custom rules then the built-in keyword map. */
  /** Emoji for a title by keyword; `always` also when auto_icons is off (countdowns). */
  private _autoIcon(title: string, always = false): string {
    if (!this._iconsOn && !always) return "";
    if (!title || HAS_EMOJI.test(title)) return "";
    const custom = this._config.icon_patterns;
    if (Array.isArray(custom)) {
      const low = title.toLowerCase();
      for (const p of custom) {
        const raw = String(p);
        const i = raw.indexOf("=>");
        if (i < 0) continue;
        const key = raw.slice(0, i).trim().toLowerCase();
        const emoji = raw.slice(i + 2).trim();
        if (key && emoji && low.includes(key)) return emoji;
      }
    }
    for (const [re, emoji] of ICON_MAP) if (re.test(title)) return emoji;
    return "";
  }

  /** Whether an event is flagged tentative/provisional. */
  private _isTentative(e: BoardEvent): boolean {
    return e.ref.tentative === true;
  }
  /** Jump to the agenda list for a given weekday so collapsed events stay reachable. */
  private _showDayAgenda(day: number): void {
    this._day = day;
    if (this._enabledViews.includes("agenda")) this._view = "agenda";
  }
  /** Jump from the week view into the day view of a given weekday. */
  private _openDayView(day: number): void {
    this._day = day;
    if (this._enabledViews.includes("day")) this._view = "day";
  }
  private _allDayFor(day: number, idx: number): BoardEvent[] {
    if (this._isOff(idx)) return [];
    return this._events.filter((e) => e.day === day && e.personIdx === idx && e.allDay);
  }
  private _eventsFor(day: number, idx: number): BoardEvent[] {
    if (this._isOff(idx)) return [];
    return this._events
      .filter((e) => e.day === day && e.personIdx === idx)
      .sort((a, b) => Number(b.allDay) - Number(a.allDay) || a.startMin - b.startMin);
  }
  /** Week-start-based column index -> absolute Date in the shown week. */
  private _dateForDay(day: number): Date {
    const { monday } = this._weekBounds();
    return addDays(monday, day);
  }
  private _isRealToday(day: number): boolean {
    return this._weekOffset === 0 && day === this._todayIndex();
  }
  /** Open an item on Enter/Space for keyboard users. */
  /** "Wednesday, 30 September" - for screen readers, where "30" alone says little. */
  private _dateLabel(date: Date): string {
    return new Intl.DateTimeFormat(this.hass.locale?.language || undefined, {
      weekday: "long",
      day: "numeric",
      month: "long",
    }).format(date);
  }

  /** What a screen reader announces for an event: title, time, person. */
  private _evLabel(e: BoardEvent): string {
    const when = e.allDay
      ? this._t("all_day")
      : `${formatTime(this.hass, e.ref.start)}–${formatTime(this.hass, e.ref.end)}`;
    const p = this._persons[e.personIdx];
    const ride = this._rideDriver(e.ref);
    const rideText =
      ride === undefined
        ? ""
        : ride === null
          ? this._t("alert_no_driver")
          : `${this._t("ride_by")} ${ride}`;
    return [this._evTitle(e), when, p ? this._personName(p, e.personIdx) : "", rideText]
      .filter(Boolean)
      .join(", ");
  }

  private _onItemKey(e: KeyboardEvent, ev: BoardEvent): void {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      e.stopPropagation();
      this._openEvent(ev);
    }
  }
  private _dayHasEvents(day: number): boolean {
    return this._persons.some((_, i) => this._eventsFor(day, i).length > 0);
  }
  private _personName(p: PersonConfig, idx: number): string {
    return (
      p.name || this.hass.states[p.person ?? ""]?.attributes?.friendly_name || `Person ${idx + 1}`
    );
  }
  private _avatar(p: PersonConfig, idx: number) {
    const color = personColor(p, idx, this._palette);
    const st = p.person ? this.hass.states[p.person] : undefined;
    const pic = st?.attributes?.entity_picture as string | undefined;
    const name = this._personName(p, idx);
    const initials = name.slice(0, 2).toUpperCase();
    return pic
      ? html`<div
          class="avatar"
          aria-hidden="true"
          style="background-image:url('${pic}');box-shadow:0 0 0 2px ${color}55"
        ></div>`
      : html`<div
          class="avatar initials"
          aria-hidden="true"
          style="background:${color}${
            this._config.style === "clear" ? `;color:${initialsInk(color)}` : ""
          }"
        >
          ${initials}
        </div>`;
  }

  /** Small entity chips (battery, sensors …) under a person header. */
  private _badges(p: PersonConfig) {
    const ids = Array.isArray(p.badges) ? p.badges.filter(Boolean) : [];
    if (ids.length === 0) return nothing;
    return html`<div class="pbadges">
      ${ids.map((id) => {
        const st = this.hass.states[id];
        if (!st) return nothing;
        const icon = st.attributes?.icon as string | undefined;
        const unit = (st.attributes?.unit_of_measurement as string | undefined) ?? "";
        return html`<span
          class="pbadge"
          title=${(st.attributes?.friendly_name as string | undefined) ?? id}
          role="button"
          tabindex="0"
          @click=${(ev: MouseEvent) => {
            ev.stopPropagation();
            this._moreInfo(id);
          }}
          @keydown=${(k: KeyboardEvent) => {
            if (k.key === "Enter" || k.key === " ") {
              k.preventDefault();
              this._moreInfo(id);
            }
          }}
        >
          ${icon ? html`<ha-icon .icon=${icon}></ha-icon>` : nothing}
          <span>${st.state}${unit}</span>
        </span>`;
      })}
    </div>`;
  }

  /** Open the standard HA more-info dialog for an entity. */
  private _moreInfo(entityId: string): void {
    this.dispatchEvent(
      new CustomEvent("hass-more-info", { detail: { entityId }, bubbles: true, composed: true }),
    );
  }

  private _prevWeek = () => {
    this._weekOffset -= 1;
  };
  private _nextWeek = () => {
    this._weekOffset += 1;
  };
  private _thisWeek = () => {
    const home = this._homePosition();
    this._weekOffset = home.week;
    this._day = home.day;
  };
  private _prevMonth = () => {
    this._monthOffset -= 1;
  };
  private _nextMonth = () => {
    this._monthOffset += 1;
  };
  private _thisMonth = () => {
    this._monthOffset = 0;
  };
  /** Jump to the day view for a specific date (from the month grid). */
  private _goToDate(date: Date): void {
    this._showDate(date);
    this._view = this._enabledViews.includes("day") ? "day" : this._view;
  }

  /** Put `date` on screen (week + day) without changing the view. */
  private _showDate(date: Date): void {
    const today = startOfDay(new Date());
    const toWeekStart = (d: Date) => {
      const s = startOfDay(d);
      s.setDate(s.getDate() - ((s.getDay() - this._weekStartJs + 7) % 7));
      return s;
    };
    const weeks = daysBetween(toWeekStart(today), toWeekStart(date)) / 7;
    this._weekOffset = weeks;
    this._day = (date.getDay() - this._weekStartJs + 7) % 7;
  }

  /**
   * One swipe step: a day in the day view and the timeline (skipping hidden
   * weekend days, across week boundaries), a week in week and agenda, a month
   * in the month view. The now view has nothing to page.
   */
  private _swipeStep(dir: 1 | -1): void {
    if (this._view === "day" || this._view === "timeline") {
      const visible = this._visibleDays;
      let date = this._dateForDay(this._day);
      for (let i = 0; i < 7; i++) {
        date = addDays(date, dir);
        if (visible.includes((date.getDay() - this._weekStartJs + 7) % 7)) break;
      }
      this._showDate(date);
    } else if (this._view === "week" || this._view === "agenda") {
      this._weekOffset += dir;
    } else if (this._view === "month") {
      this._monthOffset += dir;
    }
  }

  /*
   * Swipe to page, on touch screens. Touch events, not pointer events: Chrome
   * cancels the pointer as soon as it treats a sideways move as a pan, even
   * where nothing can scroll, while touch events keep arriving. Whether the
   * browser really scrolled something sideways is read from the scroll
   * positions along the touched path: if one moved, it was a scroll and
   * scrolling wins. Draggable events, the tab rows and fields keep their own
   * gestures.
   */
  private _swipe?: { x: number; y: number; t: number; scroll: Array<[Element, number]> };
  private _swiped = false;
  private _eatClick = false;

  /* ---- photo screensaver --------------------------------------- */
  @state() private _saverPhotos: string[] = [];
  @state() private _saverUrl = "";
  private _saverKey = "";
  private _saverIdx = 0;
  private _saverTimer?: number;
  private _boardH = 0;

  /** The slideshow runs: photos found, nobody touched the board for a while, no dialog, not at night. */
  private get _saverOn(): boolean {
    if (!this._config?.screensaver_media || !this._saverPhotos.length) return false;
    if (this._dialog || this._night) return false;
    const after = Math.max(Number(this._config.screensaver_after ?? 10) || 10, 1);
    return Date.now() - this._lastInteract >= after * 60000;
  }

  /** Photos of the configured media folder (images only, refreshed every hour). */
  private async _maybeLoadSaver(): Promise<void> {
    const media = this._config.screensaver_media;
    if (!media) {
      this._saverKey = "";
      if (this._saverPhotos.length) this._saverPhotos = [];
      return;
    }
    const key = `${media}|${new Date().toISOString().slice(0, 13)}`;
    if (key === this._saverKey) return;
    this._saverKey = key;
    try {
      const res: any = await this.hass.callWS({
        type: "media_source/browse_media",
        media_content_id: media,
      });
      const photos = ((res?.children ?? []) as any[])
        .filter(
          (c) =>
            c?.media_content_id &&
            (c.media_class === "image" || String(c.media_content_type ?? "").startsWith("image/")),
        )
        .map((c) => String(c.media_content_id));
      // shuffle, so a long evening does not always start with the same photo
      for (let i = photos.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [photos[i], photos[j]] = [photos[j], photos[i]];
      }
      this._saverPhotos = photos;
      this._saverIdx = 0;
    } catch (e) {
      this._saverPhotos = [];
    }
  }

  /* ---- own background picture (background_image) -------------------- */
  @state() private _bgUrl = "";
  private _bgKey = "";

  /**
   * A /local/ or http(s) address is used as it is; a media-source:// one is
   * resolved to a signed address, again every half hour so it never runs out.
   */
  private async _maybeLoadBackground(): Promise<void> {
    const src = String(this._config.background_image ?? "").trim();
    const slot = Math.floor(Date.now() / 1800000);
    const key = src.startsWith("media-source://") ? `${src}|${slot}` : src;
    if (key === this._bgKey) return;
    this._bgKey = key;
    if (!src) {
      this._bgUrl = "";
      return;
    }
    if (!src.startsWith("media-source://")) {
      this._bgUrl = src;
      return;
    }
    try {
      const res: any = await this.hass.callWS({
        type: "media_source/resolve_media",
        media_content_id: src,
      });
      const url = String(res?.url ?? "");
      const hassUrl = (this.hass as any).hassUrl;
      this._bgUrl = url.startsWith("/") && typeof hassUrl === "function" ? hassUrl(url) : url;
    } catch (_e) {
      this._bgUrl = ""; // a picture that cannot be found simply is not shown
    }
  }

  /** The picture and how much of the card colour lies over it. */
  private _bgStyle(): string {
    if (!this._bgUrl) return "";
    const dim = Math.min(95, Math.max(0, Number(this._config.background_dim ?? 70)));
    const url = this._bgUrl.replace(/["\\\n\r]/g, (c) => encodeURIComponent(c));
    return `--fb-bg-image:url("${url}");--fb-bg-dim:${dim}%`;
  }

  /** Signed URLs only live a short while, so each photo is resolved just before it shows. */
  private async _nextPhoto(): Promise<void> {
    const list = this._saverPhotos;
    if (!list.length) return;
    const id = list[this._saverIdx % list.length];
    this._saverIdx = (this._saverIdx + 1) % list.length;
    try {
      const res: any = await this.hass.callWS({
        type: "media_source/resolve_media",
        media_content_id: id,
      });
      const url = String(res?.url ?? "");
      if (!url) return;
      const hassUrl = (this.hass as any).hassUrl;
      this._saverUrl = url.startsWith("/") && typeof hassUrl === "function" ? hassUrl(url) : url;
    } catch (e) {
      // a photo that fails is skipped; the next one comes with the next turn
    }
  }

  /** Start or stop the slideshow's own clock to match whether it shows. */
  private _syncSaver(): void {
    const on = this._saverOn;
    if (on && !this._saverTimer) {
      const sec = Math.max(Number(this._config.screensaver_interval ?? 20) || 20, 5);
      this._nextPhoto();
      this._saverTimer = window.setInterval(() => {
        this._nextPhoto();
        this.requestUpdate(); // keeps the clock on the photo current
      }, sec * 1000);
    } else if (!on && this._saverTimer) {
      clearInterval(this._saverTimer);
      this._saverTimer = undefined;
      this._saverUrl = "";
    }
  }

  private _renderSaver() {
    const now = new Date();
    const date = new Intl.DateTimeFormat(this.hass.locale?.language || undefined, {
      weekday: "long",
      day: "numeric",
      month: "long",
    }).format(now);
    const url = this._saverUrl;
    return html`<ha-card
      class="saver"
      style=${this._boardH ? `height:${this._boardH}px` : ""}
      role="button"
      tabindex="0"
      aria-label="${formatTime(this.hass, now)} ${date} – ${this._t("saver_close")}"
      @keydown=${(k: KeyboardEvent) => {
        if (k.key === "Enter" || k.key === " " || k.key === "Escape") {
          k.preventDefault();
          this._lastInteract = Date.now();
          this.requestUpdate();
        }
      }}
    >
      ${
        url
          ? html`<div class="saverbg" style="background-image:url('${url}')"></div>
              <img class="saverimg" src=${url} alt="" />`
          : nothing
      }
      ${this._messageBanner(true)}
      <div class="saverclock">
        <span class="savertime">${formatTime(this.hass, now)}</span>
        <span class="saverdate">${date}</span>
      </div>
    </ha-card>`;
  }

  private _onSwipeStart = (e: TouchEvent): void => {
    this._swipe = undefined;
    if (!this._config?.swipe || e.touches.length !== 1 || this._dialog || this._drag) return;
    const path = (e.composedPath() as EventTarget[]).filter(
      (n): n is Element => n instanceof Element,
    );
    const own = path.some((n) =>
      n.matches(
        // only what has a sideways gesture of its own: dragging an event,
        // the scrollable tab rows, text fields; a tap on anything else stays a tap
        ".draggable, .switch, .tabs, input, select, textarea",
      ),
    );
    if (own) return;
    const t = e.touches[0];
    const scroll = [...path, document.scrollingElement]
      .filter((n): n is Element => !!n)
      .map((n): [Element, number] => [n, n.scrollLeft]);
    this._swipe = { x: t.clientX, y: t.clientY, t: e.timeStamp, scroll };
  };

  private _onSwipeEnd = (e: TouchEvent): void => {
    const s = this._swipe;
    this._swipe = undefined;
    const t = e.changedTouches[0];
    if (!s || !t) return;
    const dx = t.clientX - s.x;
    const dy = t.clientY - s.y;
    // clearly sideways, far enough and quick: anything else is a tap or a scroll
    if (Math.abs(dx) < 60 || Math.abs(dx) < 2 * Math.abs(dy) || e.timeStamp - s.t > 800) return;
    if (s.scroll.some(([n, left]) => Math.abs(n.scrollLeft - left) > 2)) return; // it scrolled
    this._swiped = true;
    this._swipeStep(dx < 0 ? 1 : -1);
  };

  private _onSwipeCancel = (): void => {
    this._swipe = undefined;
  };

  /** A swipe must not end as a tap that opens "new event" on the column below. */
  private _onClickAfterSwipe = (e: Event): void => {
    if (!this._swiped && !this._eatClick) return;
    this._swiped = false;
    this._eatClick = false;
    e.stopPropagation();
    e.preventDefault();
  };

  /* ---- render -------------------------------------------------- */
  protected render() {
    if (!this._config || !this.hass) return nothing;
    if (this._night) {
      // the night screen: no switcher, no bars, just the now view, dimmed
      return html`<ha-card class="nightcard">${this._renderNow()}</ha-card>`;
    }
    if (this._saverOn) return this._renderSaver();
    const title = this._config.title ?? this._t("board_title");
    return html`
      <ha-card class=${this._bgUrl ? "hasbg" : ""} style=${this._bgStyle()}>
        <div class="top">
          <div class="titlewrap">
            <div class="title">${title}</div>
            ${this._config.show_search && !this._simple ? this._searchButton() : nothing}
            ${this._quickOn ? this._quickButton() : nothing}
            ${this._importOn ? this._importButton() : nothing}
            ${this._config.show_overdue ? this._overduePill() : nothing}
          </div>
          ${
            this._enabledViews.length > 1
              ? html`<div
                  class="switch"
                  role="tablist"
                  @scroll=${(e: Event) => this._fadeTabs(e.currentTarget as HTMLElement)}
                  @keydown=${(k: KeyboardEvent) =>
                    this._onTabKey(k, this._enabledViews, this._view, (v) => (this._view = v))}
                >
                  ${this._enabledViews.map(
                    (v) =>
                      html`<button
                        role="tab"
                        aria-selected=${this._view === v}
                        tabindex=${this._view === v ? 0 : -1}
                        class=${this._view === v ? "on" : ""}
                        @click=${() => (this._view = v)}
                      >
                        ${this._t(v)}
                      </button>`,
                  )}
                </div>`
              : nothing
          }
        </div>
        ${this._searchOpen ? this._searchBar() : nothing}
        ${this._quickOpen && this._quickOn ? this._quickBar() : nothing}
        ${this._config.person_filter && !this._simple ? this._filterBar() : nothing}
        ${
          this._config.show_focus &&
          this._view !== "now" &&
          !this._search &&
          // phones: the columns already say who is where, keep the plan in view
          !(this._narrow && ["day", "week", "timeline"].includes(this._view))
            ? this._renderFocus()
            : nothing
        }
        ${this._view !== "now" ? this._messageBanner() : nothing}
        ${this._view === "day" || this._view === "timeline" ? this._pinboard() : nothing}
        ${
          (this._config.show_alerts || this._lateOn || this._ridesOn) &&
          (this._view === "day" || this._view === "timeline") &&
          !this._search
            ? this._renderAlerts()
            : nothing
        }
        ${
          this._view === "now"
            ? this._renderNow()
            : this._view === "day"
              ? this._renderDay()
              : this._view === "timeline"
                ? this._renderTimeline()
                : this._view === "week"
                  ? this._renderWeek()
                  : this._view === "month"
                    ? this._renderMonth()
                    : this._view === "tasks"
                      ? this._renderTasks()
                      : this._renderAgenda()
        }
        ${
          this._view === "day" || this._view === "timeline" || this._view === "tasks"
            ? this._listsBand()
            : nothing
        }
      </ha-card>
      ${this._dialog ? this._renderDialog() : nothing}
      ${this._pingFor !== undefined ? this._renderPing() : nothing}
      ${this._meal ? this._renderMeal() : nothing} ${this._imp ? this._renderImport() : nothing}
      ${this._toast ? this._renderToast() : nothing}
    `;
  }

  /** Current + next timed event for a person, view-independent (from _raw). */
  private _focusFor(idx: number): { current?: RawEvent; next?: RawEvent } {
    const now = Date.now();
    const mine = this._raw
      .filter((r) => r.personIdx === idx && !r.allDay)
      .sort((a, b) => a.start.getTime() - b.start.getTime());
    const current = mine.find((r) => r.start.getTime() <= now && now < r.end.getTime());
    const next = mine.find((r) => r.start.getTime() > now);
    return { current, next };
  }

  /** "Jetzt / als Nächstes" glance bar — one chip per (visible) person. */
  private get _lateOn(): boolean {
    return Number(this._config.late_warning) > 0;
  }

  /** People still at home while their next event with a place is about to start. */
  private _lateWarnings() {
    if (!this._lateOn) return [];
    const states = this._persons.map((p) =>
      p.person ? this.hass.states[p.person]?.state : undefined,
    );
    return detectLate(this._raw, states, new Date(), Number(this._config.late_warning)).filter(
      (w) => !this._isOff(w.personIdx),
    );
  }

  /** Rides are on as soon as one person is marked as a driver. */
  private get _ridesOn(): boolean {
    return this._persons.some((p) => p.driver === true);
  }

  private get _rideWords(): string[] {
    const own = this._config.ride_patterns;
    return Array.isArray(own) && own.length ? own.map(String) : RIDE_WORDS;
  }

  private get _drivers(): Driver[] {
    return this._persons
      .map((p, idx) => ({ idx, name: this._personName(p, idx), on: p.driver === true }))
      .filter((d) => d.on)
      .map(({ idx, name }) => ({ idx, name }));
  }

  /** The driver's name for a ride, null for a ride nobody drives, undefined for no ride. */
  private _rideDriver(raw: RawEvent): string | null | undefined {
    if (!this._ridesOn || raw.allDay || !hasWord(raw.summary, this._rideWords)) return undefined;
    const d = findDriver(raw, this._drivers);
    return d === undefined ? null : this._personName(this._persons[d], d);
  }

  private _rideTag(e: BoardEvent) {
    const d = this._rideDriver(e.ref);
    if (d === undefined) return nothing;
    return html`<span class="eride ${d === null ? "none" : ""}">🚗 ${d ?? "?"}</span>`;
  }

  /**
   * Day check: double bookings, care gaps and "nobody home" for the shown day.
   * Background bands (after-school care and friends) are left out - they run
   * for hours and would collide with everything.
   */
  private _renderAlerts() {
    const day = this._visibleDays.includes(this._day) ? this._day : this._visibleDays[0];
    const persons = this._persons.map((_p, i) => i).filter((i) => !this._isOff(i));
    const segments = this._events.filter(
      (e) => e.day === day && persons.includes(e.personIdx) && !this._isBackground(e),
    );
    const now = new Date();
    const alerts = this._config.show_alerts
      ? detectDayAlerts(segments, {
          persons,
          gapMin: Math.max(0, this._config.gap_min ?? 60),
          nowMin: this._isRealToday(day) ? now.getHours() * 60 + now.getMinutes() : undefined,
        })
      : [];
    // "still at home" is about right now, so only on today's page
    const late = this._isRealToday(day) ? this._lateWarnings() : [];
    const from = this._dateForDay(day);
    const rides = this._ridesOn
      ? detectRideAlerts(
          this._raw.filter((r) => !this._isOff(r.personIdx)),
          {
            words: this._rideWords,
            drivers: this._drivers,
            from,
            to: addDays(from, 1),
            now: this._isRealToday(day) ? now : undefined,
          },
        )
      : [];
    if (alerts.length === 0 && late.length === 0 && rides.length === 0) return nothing;
    const icon = { conflict: "\u26a0\ufe0f", gap: "\u23f3", empty: "\ud83c\udfe0" };
    return html`
      <div class="alerts">
        ${late.map(
          (w) => html`
            <div class="alert a-late" title=${w.location}>
              <span>🚪</span>
              <span>
                <b>${this._personName(this._persons[w.personIdx], w.personIdx)}</b>
                ${this._t("alert_late")} – ${w.title}
                <small>${formatTime(this.hass, w.start)}</small>
              </span>
            </div>
          `,
        )}
        ${rides.map((r) => {
          const owner = this._personName(this._persons[r.personIdx], r.personIdx);
          const driver =
            r.driverIdx === undefined
              ? ""
              : this._personName(this._persons[r.driverIdx], r.driverIdx);
          return html`
            <div class="alert a-ride" title=${r.busyWith ?? r.title}>
              <span>🚗</span>
              <span>
                ${
                  r.kind === "no_driver"
                    ? html`<b>${owner}</b> ${r.title} – ${this._t("alert_no_driver")}`
                    : html`<b>${driver}</b> ${this._t("alert_driver_busy")} – ${r.title}`
                }
                <small>${formatTime(this.hass, r.start)}</small>
              </span>
            </div>
          `;
        })}
        ${alerts.map((a) => {
          const who =
            a.personIdx === undefined
              ? ""
              : this._personName(this._persons[a.personIdx], a.personIdx);
          const span = `${formatMinutes(this.hass, a.startMin)}\u2013${formatMinutes(
            this.hass,
            a.endMin,
          )}`;
          return html`
            <div class="alert a-${a.kind}" title=${a.titles.join(" \u00b7 ")}>
              <span>${icon[a.kind]}</span>
              <span>
                ${who ? html`<b>${who}</b> ` : nothing}${this._t(`alert_${a.kind}`)}
                <small>${span}</small>
              </span>
            </div>
          `;
        })}
      </div>
    `;
  }

  /**
   * A due task as a chip. The board shows tasks, never points or levels - those
   * belong to the Family Task Card and would be meaningless without it.
   * A click opens Home Assistant's own dialog for the list; checking tasks off
   * is not this card's job.
   */
  private _taskChip(t: BoardTask) {
    const time = t.allDayDue ? "" : formatTime(this.hass, t.due);
    const label = t.overdue ? this._t("task_overdue") : this._t("task_due");
    if (this._checkOn) {
      // two buttons side by side: the box checks off, the text opens the item
      return html`
        <div
          class="taskchip checkable ${t.overdue ? "overdue" : ""}"
          title="${t.summary} · ${label}${time ? ` ${time}` : ""}"
        >
          ${this._taskCheckBox(t)}
          <button class="taskopen" @click=${(e: Event) => this._openTask(e, t)}>
            <span class="tasktext">${this._taskTitle(t)}</span>
            ${time ? html`<span class="tasktime">${time}</span>` : nothing}
          </button>
        </div>
      `;
    }
    return html`
      <div
        class="taskchip ${t.overdue ? "overdue" : ""}"
        tabindex="0"
        role="button"
        title="${t.summary} · ${label}${time ? ` ${time}` : ""}"
        @click=${() => this._moreInfo(t.entity)}
        @keydown=${(k: KeyboardEvent) => {
          if (k.key === "Enter" || k.key === " ") {
            k.preventDefault();
            this._moreInfo(t.entity);
          }
        }}
      >
        <span class="taskbox">${t.overdue ? "!" : "\u2713"}</span>
        <span class="tasktext">${this._taskTitle(t)}</span>
        ${time ? html`<span class="tasktime">${time}</span>` : nothing}
      </div>
    `;
  }

  /** The box that checks a task off (task_check). */
  private _taskCheckBox(t: BoardTask) {
    return html`<button
      class="taskbox check"
      aria-label="${this._t("task_check")}: ${t.summary}"
      title=${this._t("task_check")}
      @click=${(e: Event) => {
        e.stopPropagation();
        this._checkTask(t, true);
      }}
    >
      ${t.overdue ? "!" : nothing}
    </button>`;
  }

  /** lock: a non-admin on this screen may look and check off, nothing more. Simple mode: nobody edits. */
  private get _locked(): boolean {
    if (this._simple) return true;
    return this._config.lock === true && !(this.hass as any)?.user?.is_admin;
  }

  /** simple: one switch for grandparents and kids. */
  private get _simple(): boolean {
    return this._config?.simple === true;
  }
  /** Emoji by keyword: auto_icons, or simple mode unless turned off. */
  private get _iconsOn(): boolean {
    const a = this._config?.auto_icons;
    return a === true || (this._simple && a !== false);
  }
  /** Boxes to tick tasks off: task_check, or simple mode unless turned off. */
  private get _checkOn(): boolean {
    const c = this._config?.task_check;
    return c === true || (this._simple && c !== false);
  }

  private _openTask(e: Event, t: BoardTask): void {
    e.stopPropagation();
    this._moreInfo(t.entity);
  }

  /**
   * Check a task off (or back on, for undo). The board shows the result at
   * once; if Home Assistant refuses, the item comes back and a toast says so.
   */
  private async _checkTask(
    t: Pick<BoardTask, "entity" | "uid" | "summary">,
    done: boolean,
  ): Promise<void> {
    const status = done ? "completed" : "needs_action";
    this._setTaskStatus(t.entity, t.uid, status);
    try {
      await this.hass.callService("todo", "update_item", {
        entity_id: t.entity,
        item: t.uid,
        status,
      });
      this._haptic(done ? "success" : "light");
      if (done) {
        this._showToast(this._t("task_done").replace("{task}", t.summary), {
          label: this._t("undo"),
          run: () => this._checkTask(t, false),
        });
      }
    } catch (_e) {
      this._setTaskStatus(t.entity, t.uid, done ? "needs_action" : "completed");
      this._fail();
    }
  }

  private _setTaskStatus(entity: string, uid: string, status: TodoItem["status"]): void {
    const items = this._tasks[entity];
    if (!items) return;
    this._tasks = {
      ...this._tasks,
      [entity]: items.map((i) => (i.uid === uid ? { ...i, status } : i)),
    };
  }

  /** A task's title, with the auto_icons emoji in front (also helps kids who cannot read yet). */
  private _taskTitle(t: BoardTask): string {
    const icon = this._autoIcon(t.summary);
    return icon ? `${icon} ${t.summary}` : t.summary;
  }

  /**
   * The list a new task of this person goes into: the first of their lists
   * that keeps due dates (a task without one would never show on the board).
   * Only with task_check, and never on a locked board.
   */
  private _addTaskList(idx: number): string | undefined {
    if (!this._checkOn || this._locked || this._isOff(idx)) return undefined;
    const lists = this._personLists(idx);
    // TodoListEntityFeature.SET_DUE_DATE_ON_ITEM
    return lists.find(
      (e) => (Number(this.hass.states[e]?.attributes?.supported_features) & 16) !== 0,
    );
  }

  /** "+ Task" under a person's tasks, turning into a small input. */
  private _taskAdder(idx: number, date: Date) {
    const list = this._addTaskList(idx);
    if (!list) return nothing;
    const name = this._personName(this._persons[idx], idx);
    if (this._taskDraft?.idx !== idx) {
      return html`<button
        class="taskadd"
        aria-label="${this._t("task_add")}: ${name}"
        @click=${(e: Event) => {
          e.stopPropagation();
          this._taskDraft = { idx, text: "" };
          this.updateComplete.then(() =>
            (this.renderRoot.querySelector(".taskform input") as HTMLInputElement | null)?.focus(),
          );
        }}
      >
        ＋ ${this._t("task_add")}
      </button>`;
    }
    return html`<form
      class="taskform"
      @click=${(e: Event) => e.stopPropagation()}
      @submit=${(e: Event) => this._taskSave(e, list, date)}
    >
      <input
        aria-label="${this._t("task_add")}: ${name}"
        .value=${this._taskDraft.text}
        @input=${(e: Event) =>
          (this._taskDraft = { idx, text: (e.target as HTMLInputElement).value })}
        @keydown=${(k: KeyboardEvent) => {
          if (k.key === "Escape") this._taskDraft = undefined;
        }}
      />
      <button type="submit">${this._t("save")}</button>
    </form>`;
  }

  private async _taskSave(e: Event, entity: string, date: Date): Promise<void> {
    e.preventDefault();
    const text = (this._taskDraft?.text ?? "").trim();
    this._taskDraft = undefined;
    if (!text) return;
    const due = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(
      date.getDate(),
    ).padStart(2, "0")}`;
    try {
      await this.hass.callService("todo", "add_item", {
        entity_id: entity,
        item: text,
        due_date: due,
      });
      this._taskSig[entity] = ""; // read the list again
      this._maybeFetchTasks();
    } catch (_e) {
      this._fail();
    }
  }

  /* ---- tasks view (views: tasks) ------------------------------------ */
  /** A person's todo lists. */
  private _personLists(idx: number): string[] {
    if (this._config?.show_tasks === false) return [];
    const p = this._persons[idx];
    return Array.isArray(p?.tasks) ? p.tasks : p?.tasks ? [p.tasks] : [];
  }

  /**
   * One column per person with lists: every open task, grouped into overdue,
   * today, later and without a date. Check off (with undo) and add right here.
   */
  private _renderTasks() {
    const cols = this._cols((p, i) => [p, i] as const).filter(
      ([, i]) =>
        !this._isOff(i) && (this._personLists(i).length > 0 || this._itemsOf(i).length > 0),
    );
    if (cols.length === 0) {
      return html`<div class="tasksview empty">${this._t("tasks_none")}</div>`;
    }
    const today = startOfDay(new Date());
    const tomorrow = addDays(today, 1);
    const now = Date.now();
    const fmt = new Intl.DateTimeFormat(this.hass.locale?.language || undefined, {
      weekday: "short",
      day: "numeric",
      month: "short",
    });
    return html`<div class="tasksview">
      ${cols.map(([p, i]) => {
        const items: Array<BoardTask & { group: number }> = [];
        for (const { entity, item: it, summary } of this._itemsOf(i)) {
          {
            if (it.status !== "needs_action") continue;
            if (this._search && !matchesQuery(this._search, [summary, p.name])) continue;
            const due = it.due ? taskDeadline(it.due) : undefined;
            const ok = due && !isNaN(due.getTime());
            const group = !ok
              ? 3
              : due!.getTime() < now
                ? 0
                : due!.getTime() < tomorrow.getTime()
                  ? 1
                  : 2;
            items.push({
              personIdx: i,
              entity,
              uid: it.uid,
              summary,
              due: ok ? due! : new Date(8.64e15),
              allDayDue: !it.due || it.due.length <= 10,
              overdue: group === 0,
              group,
            });
          }
        }
        items.sort((a, b) => a.group - b.group || a.due.getTime() - b.due.getTime());
        const c = personColor(p, i, this._palette);
        const name = this._personName(p, i);
        const heads = ["tasks_overdue", "tasks_today", "tasks_later", "tasks_nodate"];
        return html`<section class="tcol" style="--pc:${c}" aria-label=${name}>
          <div class="thead">
            ${this._avatar(p, i)}
            <span class="tname">${name}</span>
            <span class="tcount"
              >${this._t("tasks_open").replace("{n}", String(items.length))}</span
            >
          </div>
          ${[0, 1, 2, 3].map((g) => {
            const list = items.filter((t) => t.group === g);
            if (!list.length) return nothing;
            return html`<div class="tgroup ${g === 0 ? "late" : ""}">
              <div class="tglabel">${this._t(heads[g])}</div>
              ${list.map(
                (t) =>
                  html`<div class="titem ${t.overdue ? "overdue" : ""}">
                    ${this._taskCheckBox(t)}
                    <button class="taskopen" @click=${(e: Event) => this._openTask(e, t)}>
                      <span class="tasktext">${this._taskTitle(t)}</span>
                      ${
                        g === 3
                          ? nothing
                          : html`<span class="tasktime"
                              >${
                                g === 1
                                  ? t.allDayDue
                                    ? ""
                                    : formatTime(this.hass, t.due)
                                  : fmt.format(t.due)
                              }</span
                            >`
                      }
                    </button>
                  </div>`,
              )}
            </div>`;
          })}
          ${items.length === 0 ? html`<div class="tdone">${this._t("tasks_all_done")}</div>` : nothing}
          ${this._tasksViewAdder(i, today)}
        </section>`;
      })}
    </div>`;
  }

  /** "+ Task" in the tasks view: due today where the list keeps dates, else without one. */
  private _tasksViewAdder(idx: number, today: Date) {
    if (this._locked) return nothing;
    const lists = this._personLists(idx);
    const dated = lists.find(
      (e) => (Number(this.hass.states[e]?.attributes?.supported_features) & 16) !== 0,
    );
    const list = dated ?? lists[0];
    if (!list) return nothing;
    const draft = this._listDraft[`p${idx}`] ?? "";
    const name = this._personName(this._persons[idx], idx);
    return html`<form
      class="listform"
      @submit=${async (e: Event) => {
        e.preventDefault();
        const text = (this._listDraft[`p${idx}`] ?? "").trim();
        this._listDraft = { ...this._listDraft, [`p${idx}`]: "" };
        if (!text) return;
        try {
          await this.hass.callService("todo", "add_item", {
            entity_id: list,
            item: text,
            ...(dated ? { due_date: toLocalDate(today) } : {}),
          });
          this._taskSig[list] = "";
          this._maybeFetchTasks();
        } catch (_e) {
          this._fail();
        }
      }}
    >
      <input
        aria-label="${this._t("task_add")}: ${name}"
        placeholder="＋ ${this._t("task_add")}"
        .value=${draft}
        @input=${(e: Event) =>
          (this._listDraft = {
            ...this._listDraft,
            [`p${idx}`]: (e.target as HTMLInputElement).value,
          })}
      />
    </form>`;
  }

  /** "3 overdue" next to the title (show_overdue); nothing while all is done. */
  private _overduePill() {
    const today = new Date();
    const overdue = this._persons.flatMap((_p, i) =>
      this._tasksFor(i, today).filter((t) => t.overdue),
    );
    if (overdue.length === 0) return nothing;
    return html`<span
      class="overdue-pill"
      role="status"
      title=${overdue.map((t) => t.summary).join(", ")}
      >${this._t("overdue_count").replace("{n}", String(overdue.length))}</span
    >`;
  }

  private _renderFocus() {
    return html`
      <div class="focus">
        ${this._cols((p, i) => {
          if (this._isOff(i)) return nothing;
          const { current, next } = this._focusFor(i);
          const c = personColor(p, i, this._palette);
          const icon = (r: RawEvent) => (this._iconsOn ? this._autoIcon(r.summary) : "");
          return html`
            <div class="fchip" title=${this._personName(p, i)}>
              ${this._avatar(p, i)}
              <div class="fbody">
                <span class="fname">${this._personName(p, i)}</span>
                ${
                  current
                    ? html`<span class="fnow">
                        <span class="fdot" style="background:${c}"></span>${icon(current)}
                        ${this._shown(current.summary, current.start)}
                        <small>${this._t("until")} ${formatTime(this.hass, current.end)}</small>
                      </span>`
                    : next
                      ? html`<span class="fnext">
                          ${this._t("focus_next")}: ${icon(next)}
                          ${this._shown(next.summary, next.start)}
                          <small>${formatCountdown(this.hass, next.start)}</small>
                        </span>`
                      : html`<span class="ffree">${this._t("focus_free")}</span>`
                }
              </div>
            </div>
          `;
        })}
      </div>
    `;
  }

  /** All-day events of a person that cover today (holiday, school trip …). */
  private _allDayToday(idx: number): RawEvent[] {
    const now = Date.now();
    return this._raw.filter(
      (r) => r.personIdx === idx && r.allDay && r.start.getTime() <= now && now < r.end.getTime(),
    );
  }

  /**
   * When the next event starts: "in 25 min" within the hour, the time later
   * today ("16:30" reads better on the wall than "in 6 h"), otherwise day +
   * time ("Tomorrow 08:00", "Mon 08:00").
   */
  private _nextLabel(start: Date): string {
    if (toLocalDate(start) === toLocalDate(new Date())) {
      return start.getTime() - Date.now() < 3600000
        ? formatCountdown(this.hass, start)
        : formatTime(this.hass, start);
    }
    const day = this._relativeDay(start) ?? weekdayNames(this.hass, "short", 0)[start.getDay()];
    return `${day} ${formatTime(this.hass, start)}`;
  }

  /**
   * The "now" view: a calm glance for a wall tablet or a small display - who
   * is doing what right now and what comes next, in large type.
   */
  private _renderNow() {
    const now = new Date();
    const date = new Intl.DateTimeFormat(this.hass.locale?.language || undefined, {
      weekday: "long",
      day: "numeric",
      month: "long",
    }).format(now);
    const icon = (r: RawEvent) => (this._iconsOn ? this._autoIcon(r.summary) : "");
    const late = this._lateWarnings();
    return html`
      <div class="now">
        <div class="nowhead">
          <span class="nowclock">${formatTime(this.hass, now)}</span>
          <span class="nowdate">${date}</span>
          ${this._weatherChip(now)}
          ${this._loading && this._raw.length === 0 ? html`<span class="spinner"></span>` : nothing}
        </div>
        ${this._messageBanner()} ${this._familyBand(now)} ${this._countdownBand()}
        ${this._pinboard()}
        <ul class="nowlist">
          ${this._cols((p, i) => {
            if (this._isOff(i)) return nothing;
            const { current, next } = this._focusFor(i);
            const c = personColor(p, i, this._palette);
            const name = this._personName(p, i);
            const st = p.person ? this.hass.states[p.person] : undefined;
            const allDay = this._allDayToday(i);
            const pct = current
              ? Math.min(
                  100,
                  Math.max(
                    0,
                    ((now.getTime() - current.start.getTime()) /
                      Math.max(1, current.end.getTime() - current.start.getTime())) *
                      100,
                  ),
                )
              : 0;
            return html`
              <li class="nrow" style="--pc:${c}">
                ${this._avatar(p, i)}
                <div class="nbody">
                  <div class="nname">
                    ${name}${st ? html`<span class="nstat">${this._statusText(p)}</span>` : nothing}
                    ${this._pingBtn(i)}
                  </div>
                  ${allDay.map((r) => html`<span class="nallday">${icon(r)} ${this._shown(r.summary, r.start)}</span>`)}
                  ${
                    current
                      ? html`<div class="ncur">
                          <span class="ndot" aria-hidden="true"></span>
                          <span class="ntitle"
                            >${icon(current)} ${this._shown(current.summary, current.start)}</span
                          >
                          <span class="nuntil"
                            >${this._t("until")} ${formatTime(this.hass, current.end)}</span
                          >
                          <div
                            class="nprog"
                            role="progressbar"
                            aria-label=${this._shown(current.summary, current.start)}
                            aria-valuenow=${Math.round(pct)}
                            aria-valuemin="0"
                            aria-valuemax="100"
                          >
                            <i style="width:${pct}%"></i>
                          </div>
                        </div>`
                      : html`<div class="ncur nfree">${this._t("focus_free")}</div>`
                  }
                  ${(() => {
                    const w = late.find((x) => x.personIdx === i);
                    return w
                      ? html`<div class="nlate">
                          🚪 ${w.title} ${formatTime(this.hass, w.start)} · ${this._t("alert_late")}
                        </div>`
                      : nothing;
                  })()}
                  ${
                    next
                      ? html`<div class="nnext">
                          ${this._t("focus_next")}: ${icon(next)}
                          ${this._shown(next.summary, next.start)}
                          <b>${this._nextLabel(next.start)}</b>
                        </div>`
                      : nothing
                  }
                </div>
              </li>
            `;
          })}
        </ul>
      </div>
    `;
  }

  private _weekNav() {
    const { monday } = this._weekBounds();
    return html`
      <div class="weeknav">
        <button class="nav" aria-label=${this._t("prev_week")} @click=${this._prevWeek}>‹</button>
        <button class="nav-now" @click=${this._thisWeek}>
          ${formatWeekRange(this.hass, monday)}
        </button>
        <button class="nav" aria-label=${this._t("next_week")} @click=${this._nextWeek}>›</button>
      </div>
    `;
  }

  /**
   * Arrow keys / Home / End inside a tab list (WAI-ARIA tabs pattern): one Tab
   * stop for the whole list, arrows move and activate.
   */
  private _onTabKey<T>(e: KeyboardEvent, items: T[], current: T, select: (v: T) => void): void {
    const n = items.length;
    const i = items.indexOf(current);
    const to =
      e.key === "ArrowRight"
        ? (i + 1) % n
        : e.key === "ArrowLeft"
          ? (i - 1 + n) % n
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? n - 1
              : -1;
    if (to < 0 || n === 0) return;
    e.preventDefault();
    select(items[to]);
    const list = e.currentTarget as HTMLElement;
    this.updateComplete.then(() => list.querySelectorAll<HTMLElement>('[role="tab"]')[to]?.focus());
  }

  private _renderDayTabs() {
    const short = weekdayNames(this.hass, "short", this._weekStartJs);
    return html`
      <div
        class="tabs"
        role="tablist"
        @keydown=${(k: KeyboardEvent) =>
          this._onTabKey(k, this._visibleDays, this._day, (d) => (this._day = d))}
      >
        ${this._visibleDays.map(
          (d) => html`
            <button
              role="tab"
              aria-selected=${d === this._day}
              tabindex=${d === this._day ? 0 : -1}
              class="${d === this._day ? "on" : ""} ${this._isRealToday(d) ? "today" : ""}"
              @click=${() => (this._day = d)}
            >
              ${short[d]}
            </button>
          `,
        )}
      </div>
    `;
  }

  private _renderDay() {
    const day = this._visibleDays.includes(this._day) ? this._day : this._visibleDays[0];
    const px = this._pxPerMin;
    const hourPx = 60 * px;
    const { startMin, endMin } = this._dayWindow(day);
    const height = (endMin - startMin) * px;
    const full = weekdayNames(this.hass, "long", this._weekStartJs);

    const hours: number[] = [];
    for (let h = startMin / 60; h <= endMin / 60; h++) hours.push(h);

    const now = new Date();
    const nowMin = Math.max(startMin, Math.min(endMin, now.getHours() * 60 + now.getMinutes()));
    const showNow = this._config.show_now_line !== false && this._isRealToday(day);
    const dayDate = this._dateForDay(day);
    const hasAllDay = this._persons.some(
      (_, i) =>
        this._allDayFor(day, i).length > 0 ||
        this._tasksFor(i, dayDate).length > 0 ||
        !!this._addTaskList(i),
    );

    return html`
      <div class="dayhead">
        <span class="dayname">
          ${this._relativeDay(this._dateForDay(day)) ?? full[day]}
          ${this._weatherChip(this._dateForDay(day))}${
            this._loading && this._raw.length === 0 ? html`<span class="spinner"></span>` : nothing
          }
        </span>
        ${this._config.slim_header ? this._renderDayTabs() : nothing} ${this._weekNav()}
      </div>
      ${this._config.slim_header ? nothing : this._renderDayTabs()}
      ${this._loadError ? html`<div class="banner">${this._t("load_error")}</div>` : nothing}
      ${this._familyBand(this._dateForDay(day))}
      <div class="board">
        <div class="header-row">
          <div class="axis-spacer"></div>
          ${this._cols((p, i) => {
            const stateObj = p.person ? this.hass.states[p.person] : undefined;
            const off = this._isOff(i);
            return html`
              <div class="pcell">
                <div
                  class="phead ${off ? "off" : ""}"
                  role="button"
                  tabindex="0"
                  title=${this._personName(p, i)}
                  aria-pressed=${this._isOff(i) ? "false" : "true"}
                  @click=${() => this._togglePerson(i)}
                  @keydown=${(k: KeyboardEvent) => {
                    if (k.key === "Enter" || k.key === " ") {
                      k.preventDefault();
                      this._togglePerson(i);
                    }
                  }}
                >
                  ${this._avatar(p, i)}
                  ${
                    off
                      ? nothing
                      : html`<div class="pmeta">
                          <div class="pname">${this._personName(p, i)}</div>
                          <div class="pstatus">${stateObj ? this._statusText(p) : ""}</div>
                          ${this._badges(p)}
                        </div>`
                  }
                </div>
                ${off ? nothing : this._pingBtn(i)}
              </div>
            `;
          })}
        </div>
        ${
          hasAllDay
            ? html`
                <div class="allday-row">
                  <div class="axis-spacer allday-label">${this._t("all_day")}</div>
                  ${this._cols(
                    (p, i) => html`
                      <div class="allday-cell ${this._isOff(i) ? "off" : ""}">
                        ${this._tasksFor(i, dayDate).map((t) => this._taskChip(t))}
                        ${this._taskAdder(i, dayDate)}
                        ${this._allDayFor(day, i).map((e) => {
                          const c = this._eventColor(e);
                          const tent = this._isTentative(e);
                          return html`
                            <div
                              class="adchip ${tent ? "tentative" : ""}"
                              style="border-left:3px ${
                                tent ? "dashed" : "solid"
                              } ${c};background:${c}30;background:color-mix(in srgb, ${c} var(--fb-fill-chip, 22%), var(--card-background-color, #fff))"
                              title="${this._evTitle(e)}"
                              tabindex="0"
                              role="button"
                              @click=${() => this._openEvent(e)}
                              aria-label=${this._evLabel(e)}
                              @keydown=${(k: KeyboardEvent) => this._onItemKey(k, e)}
                            >
                              ${e.continuesBefore ? "« " : ""}${this._evTitle(e)}${
                                e.continuesAfter ? " »" : ""
                              }
                            </div>
                          `;
                        })}
                      </div>
                    `,
                  )}
                </div>
              `
            : nothing
        }
        <div class="body" style="height:${height}px">
          <div class="axis">
            ${hours.map(
              (h) =>
                html`<div class="hour" style="top:${(h * 60 - startMin) * px}px">
                  ${pad(h)}:00
                </div>`,
            )}
          </div>
          ${this._cols((p, i) => {
            const canCreate = this._personCanCreate(p);
            const layout = this._dayLayout(day, i);
            return html`
              <div
                class="col ${canCreate ? "creatable" : ""} ${this._isOff(i) ? "off" : ""}"
                @click=${(ev: MouseEvent) => this._onColClick(ev, i, day, px, startMin)}
                style="background-image:
                  repeating-linear-gradient(var(--fb-row-shade) 0 ${hourPx}px, transparent ${hourPx}px ${
                  2 * hourPx
                }px),
                  repeating-linear-gradient(var(--fb-halfhour) 0 1px, transparent 1px ${
                  hourPx / 2
                }px),
                  repeating-linear-gradient(var(--fb-hourline) 0 1px, transparent 1px ${hourPx}px)"
              >
                ${this._bgFor(day, i)
                  .filter((e) => e.endMin > startMin && e.startMin < endMin)
                  .map((e, bi) => {
                    const top = (e.startMin - startMin) * px;
                    const h = Math.max((e.endMin - e.startMin) * px - 3, 16);
                    const c = this._eventColor(e);
                    const tent = this._isTentative(e);
                    return html`
                      <div
                        class="band ${this._isPast(e) ? "past" : ""} ${tent ? "tentative" : ""}"
                        tabindex="0"
                        role="button"
                        @click=${(ev: MouseEvent) => {
                          ev.stopPropagation();
                          this._openEvent(e);
                        }}
                        aria-label=${this._evLabel(e)}
                        @keydown=${(k: KeyboardEvent) => this._onItemKey(k, e)}
                        style="top:${top + 1.5}px;height:${h}px;
                               border:1.5px dashed ${c}55;
                               background:${c}0d;
                               background:repeating-linear-gradient(45deg,
                                 color-mix(in srgb, ${c} 8%, transparent) 0 8px,
                                 transparent 8px 16px)"
                        title="${this._evTitle(e)} · ${formatMinutes(
                          this.hass,
                          e.startMin,
                        )}–${formatMinutes(this.hass, e.endMin)}"
                      >
                        <span
                          class="etitle"
                          style="margin-top:${bi * 19}px;
                                 background:${c}26;
                                 background:color-mix(in srgb, ${c} 16%, var(--card-background-color, #fff))"
                          >${e.continuesBefore ? "« " : ""}${this._evTitle(e)}${
                            e.continuesAfter ? " »" : ""
                          }</span
                        >
                      </div>
                    `;
                  })}
                ${(() => {
                  // consecutive full-width mini events sit at min block height;
                  // nudge each one below the previous strip so labels never stack
                  let lastSlimBottom = -Infinity;
                  return layout.events
                    .filter((e) => e.endMin > startMin && e.startMin < endMin)
                    .map((e) => {
                      // live preview while dragging this event (in minute space)
                      const { sMin, eMin, dragging } = this._dragPreview(e);
                      let top = (sMin - startMin) * px;
                      const h = Math.max((eMin - sMin) * px - 3, 16);
                      const c = this._eventColor(e);
                      const leftPct = (e.col / e.cols) * 100;
                      const widthPct = ((e.span ?? 1) / e.cols) * 100;
                      const tent = this._isTentative(e);
                      // very short events: single-line strip on top (simple mode: bigger type needs more room)
                      const slim = h < (this._config.simple === true ? 40 : 24);
                      const canDrag = this._draggable(e);
                      if (slim && e.cols === 1 && !dragging) {
                        top = Math.max(top, lastSlimBottom + 1);
                        lastSlimBottom = top + h;
                      }
                      return html`
                        <div
                          class="event ${this._isPast(e) ? "past" : ""} ${
                            tent ? "tentative" : ""
                          } ${slim ? "slim" : ""} ${canDrag ? "draggable" : ""} ${
                            dragging ? "dragging" : ""
                          }"
                          tabindex="0"
                          role="button"
                          @pointerdown=${(ev: PointerEvent) =>
                            this._onEventPointerDown(ev, e, "move")}
                          @click=${(ev: MouseEvent) => {
                            ev.stopPropagation();
                            if (this._suppressClick) {
                              this._suppressClick = false;
                              return;
                            }
                            this._openEvent(e);
                          }}
                          aria-label=${this._evLabel(e)}
                          @keydown=${(k: KeyboardEvent) => this._onItemKey(k, e)}
                          style="top:${top + 1.5}px;height:${h}px;
                               left:calc(${leftPct}% + 2px);width:calc(${widthPct}% - 4px);
                               border-left:3px ${tent ? "dashed" : "solid"} ${c};
                               --pc:${c};background:${c}40;
                               background:color-mix(in srgb, ${c} var(--fb-fill, 32%), var(--card-background-color, #fff))"
                          title="${this._evTitle(e)} · ${formatMinutes(
                            this.hass,
                            e.startMin,
                          )}–${formatMinutes(this.hass, e.endMin)}"
                        >
                          <span class="etitle"
                            >${this._calIconEl(e)}${e.continuesBefore ? "« " : ""}${this._evTitle(
                              e,
                            )}${h > 32 || dragging ? nothing : this._rideTag(e)}</span
                          >
                          ${
                            h > 32 || dragging
                              ? html`<span class="etime"
                                  >${formatMinutes(this.hass, sMin)}–${formatMinutes(
                                    this.hass,
                                    eMin,
                                  )}${this._rideTag(e)}</span
                                >`
                              : nothing
                          }
                          ${
                            this._progressOn && this._isCurrent(e) && !dragging
                              ? html`<div class="eprog">
                                  <div style="width:${this._progressPct(e)}%"></div>
                                </div>`
                              : nothing
                          }
                          ${
                            canDrag && !slim
                              ? html`<div
                                  class="rz"
                                  @pointerdown=${(ev: PointerEvent) =>
                                    this._onEventPointerDown(ev, e, "resize")}
                                ></div>`
                              : nothing
                          }
                        </div>
                      `;
                    });
                })()}
                ${layout.overflows
                  .filter((o) => o.endMin > startMin && o.startMin < endMin)
                  .map((o) => {
                    const top = (o.startMin - startMin) * px;
                    const h = Math.max((o.endMin - o.startMin) * px - 3, 16);
                    const leftPct = (o.col / o.cols) * 100;
                    const widthPct = 100 / o.cols;
                    return html`
                      <div
                        class="event overflow"
                        tabindex="0"
                        role="button"
                        title="${o.count} ${this._t("more_events")}"
                        @click=${(ev: MouseEvent) => {
                          ev.stopPropagation();
                          this._showDayAgenda(day);
                        }}
                        @keydown=${(k: KeyboardEvent) => {
                          if (k.key === "Enter" || k.key === " ") {
                            k.preventDefault();
                            this._showDayAgenda(day);
                          }
                        }}
                        style="top:${top + 1.5}px;height:${h}px;
                               left:calc(${leftPct}% + 2px);width:calc(${widthPct}% - 4px)"
                      >
                        <span class="etitle">+${o.count}</span>
                      </div>
                    `;
                  })}
              </div>
            `;
          })}
          ${
            showNow
              ? html`<div class="nowline" style="top:${(nowMin - startMin) * px}px">
                  <span>${formatMinutes(this.hass, nowMin)}</span>
                </div>`
              : nothing
          }
          ${
            !this._loading && !this._loadError && !this._dayHasEvents(day)
              ? html`<div class="empty">${this._t("no_events")}</div>`
              : nothing
          }
        </div>
      </div>
    `;
  }

  /** Horizontal timeline: persons as rows on the left, time flowing left → right. */
  private _renderTimeline() {
    const day = this._visibleDays.includes(this._day) ? this._day : this._visibleDays[0];
    const { startMin, endMin } = this._dayWindow(day);
    const hourPx = Math.min(240, Math.max(48, Number(this._config.hour_width) || 96));
    const px = hourPx / 60;
    const width = (endMin - startMin) * px;
    const full = weekdayNames(this.hass, "long", this._weekStartJs);
    const hours: number[] = [];
    for (let h = startMin / 60; h <= endMin / 60; h++) hours.push(h);
    const now = new Date();
    const nowMin = now.getHours() * 60 + now.getMinutes();
    const showNow =
      this._config.show_now_line !== false &&
      this._isRealToday(day) &&
      nowMin >= startMin &&
      nowMin <= endMin;
    const LANE = 30;

    return html`
      <div class="dayhead">
        <span class="dayname">
          ${this._relativeDay(this._dateForDay(day)) ?? full[day]}
          ${this._weatherChip(this._dateForDay(day))}${
            this._loading && this._raw.length === 0 ? html`<span class="spinner"></span>` : nothing
          }
        </span>
        ${this._config.slim_header ? this._renderDayTabs() : nothing} ${this._weekNav()}
      </div>
      ${this._config.slim_header ? nothing : this._renderDayTabs()}
      ${this._loadError ? html`<div class="banner">${this._t("load_error")}</div>` : nothing}
      ${this._familyBand(this._dateForDay(day))}
      <div class="tlwrap">
        <div class="tlgrid" style="min-width:calc(var(--fb-tl-label, 150px) + ${width}px)">
          <div class="tlhead">
            <div class="tlcorner"></div>
            <div class="tlhours" style="width:${width}px">
              ${hours.map(
                (h) =>
                  html`<span class="tlhour" style="left:${(h * 60 - startMin) * px}px"
                    >${pad(h)}:00</span
                  >`,
              )}
            </div>
          </div>
          ${this._cols((p, i) => {
            const off = this._isOff(i);
            const evs = off ? [] : this._events.filter((e) => e.day === day && e.personIdx === i);
            const laid = layoutDayColumns(evs);
            const lanes = laid.length ? Math.max(...laid.map((e) => e.cols)) : 1;
            const canCreate = this._personCanCreate(p);
            const stateObj = p.person ? this.hass.states[p.person] : undefined;
            return html`
              <div class="tlrow ${off ? "off" : ""}">
                <div
                  class="tlperson"
                  role="button"
                  tabindex="0"
                  aria-pressed=${this._isOff(i) ? "false" : "true"}
                  @click=${() => this._togglePerson(i)}
                  @keydown=${(k: KeyboardEvent) => {
                    if (k.key === "Enter" || k.key === " ") {
                      k.preventDefault();
                      this._togglePerson(i);
                    }
                  }}
                >
                  ${this._avatar(p, i)}
                  <div>
                    <div class="pname">${this._personName(p, i)}</div>
                    <div class="pstatus">${stateObj ? this._statusLabel(stateObj.state) : ""}</div>
                  </div>
                </div>
                <div
                  class="tlcanvas ${canCreate ? "creatable" : ""}"
                  style="width:${width}px;height:${lanes * LANE + 8}px;
                         background-image:repeating-linear-gradient(90deg, var(--fb-hourline) 0 1px, transparent 1px ${hourPx}px),
                         repeating-linear-gradient(90deg, var(--fb-halfhour) 0 1px, transparent 1px ${
                    hourPx / 2
                  }px)"
                  @click=${(ev: MouseEvent) => this._onTimelineClick(ev, i, day, px, startMin)}
                >
                  ${this._presenceStrip(p, i, day, startMin, px)}
                  ${laid
                    .filter((e) => e.endMin > startMin && e.startMin < endMin)
                    .map((e) => {
                      const prev = this._dragPreview(e);
                      const s = Math.max(prev.sMin, startMin);
                      const en = Math.min(prev.eMin, endMin);
                      const w = Math.max((en - s) * px - 3, 20);
                      const c = this._eventColor(e);
                      const tent = this._isTentative(e);
                      const before = e.continuesBefore || e.startMin < startMin;
                      const after = e.continuesAfter || e.endMin > endMin;
                      const canDrag = this._draggable(e);
                      return html`
                        <div
                          class="tlbar ${this._isPast(e) ? "past" : ""} ${
                            tent ? "tentative" : ""
                          } ${canDrag ? "draggable" : ""} ${prev.dragging ? "dragging" : ""}"
                          tabindex="0"
                          role="button"
                          @pointerdown=${(ev: PointerEvent) =>
                            this._onEventPointerDown(ev, e, "move", "x")}
                          @click=${(ev: MouseEvent) => {
                            ev.stopPropagation();
                            if (this._suppressClick) {
                              this._suppressClick = false;
                              return;
                            }
                            this._openEvent(e);
                          }}
                          aria-label=${this._evLabel(e)}
                          @keydown=${(k: KeyboardEvent) => this._onItemKey(k, e)}
                          style="left:${(s - startMin) * px + 1.5}px;width:${w}px;
                                 top:${e.col * LANE + 4}px;height:${LANE - 6}px;
                                 border-left:3px ${tent ? "dashed" : "solid"} ${c};
                                 --pc:${c};background:${c}40;
                                 background:color-mix(in srgb, ${c} var(--fb-fill, 32%), var(--card-background-color, #fff))"
                          title="${this._evTitle(e)}${
                            e.allDay
                              ? ` · ${this._t("all_day")}`
                              : ` · ${formatMinutes(this.hass, e.startMin)}–${formatMinutes(this.hass, e.endMin)}`
                          }"
                        >
                          <span class="etitle"
                            >${before ? "« " : ""}${this._evTitle(e)}${after ? " »" : ""}</span
                          >
                          ${
                            !e.allDay && (w > 120 || prev.dragging)
                              ? html`<span class="etime"
                                  >${formatMinutes(this.hass, prev.sMin)}–${formatMinutes(
                                    this.hass,
                                    prev.eMin,
                                  )}</span
                                >`
                              : nothing
                          }
                          ${
                            canDrag
                              ? html`<div
                                  class="rzx"
                                  @pointerdown=${(ev: PointerEvent) =>
                                    this._onEventPointerDown(ev, e, "resize", "x")}
                                ></div>`
                              : nothing
                          }
                        </div>
                      `;
                    })}
                </div>
              </div>
            `;
          })}
          ${
            showNow
              ? html`<div
                  class="tlnow"
                  style="left:calc(var(--fb-tl-label, 150px) + ${(nowMin - startMin) * px}px)"
                >
                  <span>${formatMinutes(this.hass, nowMin)}</span>
                </div>`
              : nothing
          }
        </div>
        ${
          !this._loading && !this._loadError && !this._dayHasEvents(day)
            ? html`<div class="empty">${this._t("no_events")}</div>`
            : nothing
        }
      </div>
    `;
  }

  private _onTimelineClick(
    ev: MouseEvent,
    idx: number,
    day: number,
    px: number,
    startMin: number,
  ): void {
    const p = this._persons[idx];
    if (!this._personCanCreate(p)) return;
    const target = ev.currentTarget as HTMLElement;
    const rect = target.getBoundingClientRect();
    const offsetX = ev.clientX - rect.left;
    let min = startMin + offsetX / px;
    const grid = this._grid;
    min = Math.round(min / grid) * grid;
    min = Math.max(0, Math.min(min, 24 * 60 - grid));
    this._openCreate(idx, day, min);
  }

  private _renderWeek() {
    const short = weekdayNames(this.hass, "short", this._weekStartJs);
    const dayMonth = new Intl.DateTimeFormat(this.hass.locale?.language || undefined, {
      day: "numeric",
      month: "numeric",
    });
    // optionally hide persons without any events in the shown week
    const people = this._cols((p, i) => ({ p, i })).filter(
      ({ i }) =>
        this._config.hide_empty_persons !== true || this._events.some((e) => e.personIdx === i),
    );
    const shown = people.length > 0 ? people : this._cols((p, i) => ({ p, i }));
    const dayCol = this._familyCals().length ? 118 : 70;
    const cols = `${dayCol}px repeat(${shown.length}, minmax(110px, 1fr))`;
    return html`
      <div class="weekhead">${this._weekNav()}</div>
      <div class="weekwrap">
        <div class="weekgrid" style="grid-template-columns:${cols}">
          <div class="corner"></div>
          ${shown.map(
            ({ p, i }) =>
              html`<div
                class="wphead ${this._isOff(i) ? "off" : ""}"
                role="button"
                tabindex="0"
                aria-pressed=${this._isOff(i) ? "false" : "true"}
                @click=${() => this._togglePerson(i)}
                @keydown=${(k: KeyboardEvent) => {
                  if (k.key === "Enter" || k.key === " ") {
                    k.preventDefault();
                    this._togglePerson(i);
                  }
                }}
              >
                ${this._avatar(p, i)}<span>${this._personName(p, i)}</span>
              </div>`,
          )}
          ${this._visibleDays.map(
            (d) => html`
              <div
                class="wday ${this._isRealToday(d) ? "today" : ""}"
                role="button"
                tabindex="0"
                title=${this._t("day")}
                @click=${() => this._openDayView(d)}
                @keydown=${(k: KeyboardEvent) => {
                  if (k.key === "Enter" || k.key === " ") {
                    k.preventDefault();
                    this._openDayView(d);
                  }
                }}
              >
                <span class="sr">${this._dateLabel(this._dateForDay(d))}:</span>
                ${
                  this._config.week_dates
                    ? html`<span class="wdname" aria-hidden="true"
                        ><b>${short[d]}</b
                        ><small>${dayMonth.format(this._dateForDay(d))}</small></span
                      >`
                    : html`<b>${short[d]}</b>`
                }${this._weatherChip(this._dateForDay(d), "short")}
                ${this._familyOn(this._dateForDay(d)).map((r) =>
                  this._familyChip(r, this._dateForDay(d)),
                )}
              </div>
              ${shown.map(({ p, i }) => {
                const canCreate = this._personCanCreate(p);
                return html`
                  <div
                    class="wcell ${this._isRealToday(d) ? "today" : ""} ${
                      canCreate ? "creatable" : ""
                    }"
                    @click=${() => canCreate && this._openCreate(i, d)}
                  >
                    ${this._eventsFor(d, i).map((e) => {
                      const c = this._eventColor(e);
                      const tent = this._isTentative(e);
                      return html`
                        <div
                          class="wchip ${this._isPast(e) ? "past" : ""} ${tent ? "tentative" : ""}"
                          style="border-left:2.5px ${
                            tent ? "dashed" : "solid"
                          } ${c};background:${c}30;background:color-mix(in srgb, ${c} var(--fb-fill-chip, 22%), var(--card-background-color, #fff))"
                          title="${this._evTitle(e)}"
                          tabindex="0"
                          role="button"
                          @click=${(ev: MouseEvent) => {
                            ev.stopPropagation();
                            this._openEvent(e);
                          }}
                          aria-label=${this._evLabel(e)}
                          @keydown=${(k: KeyboardEvent) => this._onItemKey(k, e)}
                        >
                          <span
                            >${this._calIconEl(e)}${e.continuesBefore ? "« " : ""}${this._evTitle(
                              e,
                            )}</span
                          >
                          ${
                            !e.allDay
                              ? html`<small>${formatMinutes(this.hass, e.startMin)}</small>`
                              : nothing
                          }
                        </div>
                      `;
                    })}
                  </div>
                `;
              })}
            `,
          )}
        </div>
      </div>
    `;
  }

  private _renderAgenda() {
    const full = weekdayNames(this.hass, "long", this._weekStartJs);
    const dateFmt = new Intl.DateTimeFormat(this.hass.locale?.language || "en", {
      day: "numeric",
      month: "short",
    });
    const dedupe = (items: BoardEvent[]): BoardEvent[] => {
      if (!this._config.filter_duplicates) return items;
      const seen = new Set<string>();
      return items.filter((e) => {
        const k = `${this._evTitle(e)}|${e.ref.start.getTime()}|${e.ref.end.getTime()}`;
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      });
    };
    // On a wall tablet the days already over are dead weight. Only in the
    // current week: paging back explicitly asks for the past.
    const todayIdx = this._visibleDays.find((d) => this._isRealToday(d));
    const days =
      this._config.hide_past && todayIdx !== undefined
        ? this._visibleDays.filter((d) => d >= todayIdx)
        : this._visibleDays;

    const groups = days
      .map((d) => ({
        d,
        items: dedupe(
          this._events
            .filter((e) => e.day === d && !this._isOff(e.personIdx))
            .sort((a, b) => Number(b.allDay) - Number(a.allDay) || a.startMin - b.startMin),
        ),
      }))
      .filter(
        (g) =>
          g.items.length > 0 ||
          this._familyOn(this._dateForDay(g.d)).length > 0 ||
          this._persons.some((_p, i) => this._tasksFor(i, this._dateForDay(g.d)).length > 0),
      );

    return html`
      <div class="weekhead">${this._weekNav()}</div>
      ${this._loadError ? html`<div class="banner">${this._t("load_error")}</div>` : nothing}
      <div class="agenda">
        ${
          groups.length === 0
            ? html`<div class="agenda-empty">
                ${this._loading ? html`<span class="spinner"></span>` : this._t("no_events")}
              </div>`
            : groups.map(
                (g) => html`
                  <div class="agenda-day" data-day=${g.d}>
                    <div class="agenda-date ${this._isRealToday(g.d) ? "today" : ""}">
                      ${this._relativeDay(this._dateForDay(g.d)) ?? full[g.d]} ·
                      ${dateFmt.format(this._dateForDay(g.d))}
                      ${this._weatherChip(this._dateForDay(g.d))}
                    </div>
                    ${this._familyBand(this._dateForDay(g.d))}
                    ${g.items.map((e) => this._agendaRow(e))}
                    ${this._persons.flatMap((_p, i) =>
                      this._tasksFor(i, this._dateForDay(g.d)).map((t) => this._agendaTask(t)),
                    )}
                  </div>
                `,
              )
        }
      </div>
    `;
  }

  /** A due task in the agenda, in the same shape as an event row. */
  private _agendaTask(t: BoardTask) {
    const person = this._persons[t.personIdx];
    const c = personColor(person, t.personIdx, this._palette);
    const time = html`<span class="agenda-time"
      >${t.allDayDue ? this._t("all_day") : formatTime(this.hass, t.due)}</span
    >`;
    const meta = html`<span class="agenda-meta"
      >${this._personName(person, t.personIdx)} ·
      ${t.overdue ? this._t("task_overdue") : this._t("task_due")}</span
    >`;
    if (this._checkOn) {
      return html`
        <div class="agenda-row task checkable ${t.overdue ? "overdue" : ""}">
          ${time}
          <span class="agenda-bar" style="background:${c}"></span>
          <span class="agenda-main">
            <span class="agenda-title"
              >${this._taskCheckBox(t)}<button
                class="taskopen"
                @click=${(e: Event) => this._openTask(e, t)}
              >
                ${this._taskTitle(t)}
              </button></span
            >
            ${meta}
          </span>
        </div>
      `;
    }
    return html`
      <div
        class="agenda-row task ${t.overdue ? "overdue" : ""}"
        tabindex="0"
        role="button"
        @click=${() => this._moreInfo(t.entity)}
        @keydown=${(k: KeyboardEvent) => {
          if (k.key === "Enter" || k.key === " ") {
            k.preventDefault();
            this._moreInfo(t.entity);
          }
        }}
      >
        ${time}
        <span class="agenda-bar" style="background:${c}"></span>
        <span class="agenda-main">
          <span class="agenda-title">${t.overdue ? "! " : "\u2713 "}${this._taskTitle(t)}</span>
          ${meta}
        </span>
      </div>
    `;
  }

  private _agendaRow(e: BoardEvent) {
    const c = this._eventColor(e);
    const name = this._personName(this._persons[e.personIdx], e.personIdx);
    const time = e.allDay
      ? this._t("all_day")
      : `${formatMinutes(this.hass, e.startMin)}–${formatMinutes(this.hass, e.endMin)}`;
    const current = this._isCurrent(e);
    const tent = this._isTentative(e);
    const countdown =
      !e.allDay && !current && !e.continuesBefore ? formatCountdown(this.hass, e.ref.start) : "";
    return html`
      <div
        class="agenda-row ${this._isPast(e) ? "past" : ""} ${current ? "current" : ""} ${
          tent ? "tentative" : ""
        }"
        tabindex="0"
        role="button"
        @click=${() => this._openEvent(e)}
        @keydown=${(k: KeyboardEvent) => this._onItemKey(k, e)}
      >
        <span class="agenda-time">${time}</span>
        <span class="agenda-bar" style="background:${c}"></span>
        <span class="agenda-main">
          <span class="agenda-title"
            >${this._calIconEl(e)}${e.continuesBefore ? "« " : ""}${this._evTitle(
              e,
            )}${e.continuesAfter ? " »" : ""}</span
          >
          <span class="agenda-meta"
            >${name}${e.location ? ` · ${e.location}` : ""}${this._rideTag(e)}</span
          >
          ${
            current && this._progressOn
              ? html`<span class="agenda-prog"
                  ><span style="width:${this._progressPct(e)}%;background:${c}"></span
                ></span>`
              : nothing
          }
        </span>
        ${countdown ? html`<span class="agenda-cd">${countdown}</span>` : nothing}
      </div>
    `;
  }

  private _renderMonth() {
    const { gridStart, weeks, month, year } = this._monthGrid();
    const numDays = weeks * 7;
    const short = weekdayNames(this.hass, "short", this._firstDayJs);
    const locale = this.hass.locale?.language || "en";
    const monthName = new Intl.DateTimeFormat(locale, { month: "long", year: "numeric" }).format(
      new Date(year, month, 1),
    );
    const byDay = new Map<number, BoardEvent[]>();
    for (const r of this._raw) {
      if (this._isOff(r.personIdx)) continue;
      for (const s of splitAcrossDays(r, gridStart, numDays)) {
        const arr = byDay.get(s.day);
        if (arr) arr.push(s);
        else byDay.set(s.day, [s]);
      }
    }
    const today = startOfDay(new Date()).getTime();
    const maxChips = 3;
    return html`
      <div class="weekhead">
        <div class="weeknav">
          <button class="nav" aria-label=${this._t("prev_month")} @click=${this._prevMonth}>
            ‹
          </button>
          <button class="nav-now" @click=${this._thisMonth}>${monthName}</button>
          <button class="nav" aria-label=${this._t("next_month")} @click=${this._nextMonth}>
            ›
          </button>
        </div>
      </div>
      ${this._loadError ? html`<div class="banner">${this._t("load_error")}</div>` : nothing}
      <div class="monthwrap">
        <div class="monthhead">${short.map((s) => html`<div class="mhcell">${s}</div>`)}</div>
        <div class="monthgrid">
          ${Array.from({ length: numDays }, (_, d) => {
            const date = addDays(gridStart, d);
            const inMonth = date.getMonth() === month;
            const isToday = date.getTime() === today;
            const items = (byDay.get(d) || []).sort(
              (a, b) => Number(b.allDay) - Number(a.allDay) || a.startMin - b.startMin,
            );
            return html`
              <div
                class="mcell ${inMonth ? "" : "out"} ${isToday ? "today" : ""} ${
                  date.getDay() === 0 || date.getDay() === 6 ? "wkend" : ""
                }"
                role="button"
                tabindex="0"
                @click=${() => this._goToDate(date)}
                @keydown=${(k: KeyboardEvent) => {
                  if (k.key === "Enter" || k.key === " ") {
                    k.preventDefault();
                    this._goToDate(date);
                  }
                }}
              >
                <span class="sr">${this._dateLabel(date)}:</span>
                <div class="mtop">
                  <div class="mdate ${isToday ? "today" : ""}">${date.getDate()}</div>
                  ${this._weatherChip(date, "icon")}
                </div>
                <div class="mchips">
                  ${this._familyOn(date).map((r) => this._familyChip(r, date))}
                  ${items.slice(0, maxChips).map((e) => {
                    const col = this._eventColor(e);
                    const tent = this._isTentative(e);
                    return html`<div
                      class="mchip ${this._isPast(e) ? "past" : ""} ${tent ? "tentative" : ""}"
                      style="background:${col}30;background:color-mix(in srgb, ${col} var(--fb-fill-chip, 22%), var(--card-background-color, #fff));border-left:2px ${
                        tent ? "dashed" : "solid"
                      } ${col}"
                      title="${this._evTitle(e)}"
                      @click=${(ev: MouseEvent) => {
                        ev.stopPropagation();
                        this._openEvent(e);
                      }}
                    >
                      ${e.continuesBefore ? "« " : ""}${this._evTitle(e)}
                    </div>`;
                  })}
                  ${
                    items.length > maxChips
                      ? html`<div class="mmore">+${items.length - maxChips}</div>
                          <span class="sr"
                            >${items
                              .slice(maxChips)
                              .map((e) => this._evTitle(e))
                              .join(", ")}</span
                          >`
                      : nothing
                  }
                </div>
              </div>
            `;
          })}
        </div>
      </div>
    `;
  }

  /* ---- companion app: status, pings, wall messages, pin board ---- */
  @state() private _pingFor?: number;
  @state() private _toast = "";
  @state() private _toastAction?: { label: string; run: () => void };
  private _toastTimer?: number;
  @state() private _presence: Record<string, PresenceSpan[]> = {};
  private _presenceKey = "";
  @state() private _pinDraft?: string;
  @state() private _taskDraft?: { idx: number; text: string };
  @state() private _listDraft: Record<string, string> = {};
  @state() private _quickOpen = false;
  @state() private _meal?: RawEvent;
  /** Ingredients fetched from Mealie per meal; null while asking or when there are none. */
  @state() private _mealieIng: Record<string, string[] | null> = {};
  @state() private _qr?: "event" | "map"; // QR code shown in the event dialog
  @state() private _imp?: {
    text: string;
    file?: File; // a photo of the letter (administrators only: uploading needs it)
    busy: boolean;
    error?: string;
    found?: Array<FoundEvent & { on: boolean; idx: number }>;
  };
  @state() private _quickText = "";
  /* ---- search (show_search) ---------------------------------- */
  private _searchButton() {
    return html`<button
      class="searchbtn ${this._search ? "active" : ""}"
      aria-label=${this._t("search")}
      title=${this._t("search")}
      aria-expanded=${this._searchOpen ? "true" : "false"}
      @click=${() => (this._searchOpen ? this._closeSearch() : this._openSearch())}
    >
      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
        <path
          fill="currentColor"
          d="M9.5 3a6.5 6.5 0 0 1 5.16 10.45l5.45 5.44-1.42 1.42-5.44-5.45A6.5 6.5 0 1 1 9.5 3m0 2a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9"
        />
      </svg>
    </button>`;
  }

  private async _openSearch(): Promise<void> {
    this._searchOpen = true;
    await this.updateComplete;
    (this.renderRoot.querySelector(".searchbar input") as HTMLInputElement | null)?.focus();
  }

  private _closeSearch(): void {
    this._searchOpen = false;
    if (this._search) {
      this._search = "";
      this._rebuild();
    }
    (this.renderRoot.querySelector(".searchbtn") as HTMLElement | null)?.focus();
  }

  private _searchBar() {
    const hits = this._raw.length + this._family.length;
    return html`<div class="searchbar" role="search">
      <input
        type="search"
        .value=${this._search}
        placeholder=${this._t("search_ph")}
        aria-label=${this._t("search")}
        @input=${(e: Event) => {
          this._search = (e.target as HTMLInputElement).value;
          this._rebuild();
        }}
        @keydown=${(e: KeyboardEvent) => {
          if (e.key === "Escape") {
            e.preventDefault();
            this._closeSearch();
          }
        }}
      />
      ${
        this._search.trim()
          ? html`<span class="searchcount" role="status"
              >${
                hits ? this._t("search_hits").replace("{n}", String(hits)) : this._t("search_none")
              }</span
            >`
          : nothing
      }
      <button class="searchclose" aria-label=${this._t("search_close")} @click=${this._closeSearch}>
        ×
      </button>
    </div>`;
  }

  /* ---- quick add (quick_add) --------------------------------------- */
  /** On when asked for and someone on the board may create events. */
  private get _quickOn(): boolean {
    return (
      this._config.quick_add === true &&
      !this._simple &&
      this._persons.some((p) => this._personCanCreate(p))
    );
  }

  private _quickButton() {
    return html`<button
      class="searchbtn quickbtn"
      aria-label=${this._t("quick_add")}
      title=${this._t("quick_add")}
      aria-expanded=${this._quickOpen ? "true" : "false"}
      @click=${() => (this._quickOpen ? this._closeQuick() : this._openQuick())}
    >
      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
        <path fill="currentColor" d="M11 5h2v6h6v2h-6v6h-2v-6H5v-2h6z" />
      </svg>
    </button>`;
  }

  private async _openQuick(): Promise<void> {
    this._quickOpen = true;
    await this.updateComplete;
    (this.renderRoot.querySelector(".quickbar input") as HTMLInputElement | null)?.focus();
  }

  private _closeQuick(): void {
    this._quickOpen = false;
    this._quickText = "";
    (this.renderRoot.querySelector(".quickbtn") as HTMLElement | null)?.focus();
  }

  /** What the sentence means for this board: whose column, which day, which time. */
  private _quickParse() {
    const names = this._persons.map((p, i) => this._personName(p, i));
    const r = parseQuickAdd(this._quickText, names, new Date());
    const can = (i?: number) => i !== undefined && this._personCanCreate(this._persons[i]);
    const idx = can(r.person)
      ? r.person!
      : this._persons.findIndex((p) => this._personCanCreate(p));
    // a person without a writable calendar: the event goes to someone who has
    // one, and the name stays in the title so nothing is lost
    const title =
      r.person !== undefined && idx !== r.person ? `${names[r.person]} ${r.title}`.trim() : r.title;
    return { ...r, title, idx, date: r.date ?? startOfDay(new Date()) };
  }

  private _quickBar() {
    const text = this._quickText.trim();
    const r = text ? this._quickParse() : undefined;
    const preview = r
      ? [
          this._personName(this._persons[r.idx], r.idx),
          r.date.toLocaleDateString(this.hass.locale?.language || undefined, {
            weekday: "short",
            day: "numeric",
            month: "short",
          }),
          r.startMin !== undefined
            ? formatTime(this.hass, new Date(2000, 0, 1, 0, r.startMin))
            : this._t("all_day"),
          r.repeat ? this._t(`repeat_${r.repeat.toLowerCase()}`) : "",
          r.title || "…",
        ]
          .filter(Boolean)
          .join(" · ")
      : this._t("quick_hint");
    return html`<form
      class="searchbar quickbar"
      @submit=${(e: Event) => {
        e.preventDefault();
        this._quickGo();
      }}
    >
      <input
        .value=${this._quickText}
        placeholder=${this._t("quick_ph")}
        aria-label=${this._t("quick_add")}
        aria-describedby="quickpreview"
        @input=${(e: Event) => (this._quickText = (e.target as HTMLInputElement).value)}
        @keydown=${(e: KeyboardEvent) => {
          if (e.key === "Escape") {
            e.preventDefault();
            this._closeQuick();
          }
        }}
      />
      <span class="searchcount quickpreview" id="quickpreview" role="status">${preview}</span>
      <button
        class="searchclose"
        type="button"
        aria-label=${this._t("search_close")}
        @click=${this._closeQuick}
      >
        ×
      </button>
    </form>`;
  }

  /** Enter: the usual new-event dialog, filled in, to check and save. */
  private _quickGo(): void {
    if (!this._quickText.trim()) return;
    const r = this._quickParse();
    if (r.idx < 0) return;
    const allDay = r.startMin === undefined;
    const init: Partial<DialogState> = { summary: r.title, repeat: r.repeat, allDay };
    if (allDay) {
      init.start = toLocalDate(r.date);
      init.end = toLocalDate(r.date);
    }
    this._quickOpen = false;
    this._quickText = "";
    this._openCreateAt(r.idx, r.date, r.startMin, init);
  }

  /* ---- letter to events (ai_import) --------------------------------- */
  private get _importOn(): boolean {
    const a = this._config.ai_import;
    return (
      (a === true || (typeof a === "string" && a.startsWith("ai_task."))) &&
      this._persons.some((p) => this._personCanCreate(p))
    );
  }

  private _importButton() {
    return html`<button
      class="searchbtn importbtn"
      aria-label=${this._t("imp_title")}
      title=${this._t("imp_title")}
      @click=${() => (this._imp = { text: "", busy: false })}
    >
      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
        <path
          fill="currentColor"
          d="M6 2h8l6 6v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2m7 1.5V9h5.5zM8 12v2h8v-2zm0 4v2h5v-2z"
        />
      </svg>
    </button>`;
  }

  /** Ask Home Assistant's AI Task for the dates in the pasted letter. */
  private async _importFind(): Promise<void> {
    const imp = this._imp;
    if (!imp || (!imp.text.trim() && !imp.file)) return;
    this._imp = { ...imp, busy: true, error: undefined, found: undefined };
    const names = this._persons.map((p, i) => this._personName(p, i));
    const today = toLocalDate(new Date());
    const instructions =
      `Find every date in this letter that a family should put into its calendar. Today is ${today}. ` +
      `Family members: ${names.join(", ")}. Answer with only a JSON array. Each item: ` +
      `{"title": short title in the letter's language, "date": "YYYY-MM-DD", "start": "HH:MM" (leave out if none), ` +
      `"end": "HH:MM" (leave out if none), "person": one of the family names if the letter is clearly about that person (else leave out)}. ` +
      `Leave out deadlines that are already past. ` +
      (imp.text.trim()
        ? `Letter:\n\n${imp.text.trim().slice(0, 12000)}`
        : "The letter is in the attached picture.");
    const ent = this._config.ai_import;
    let uploaded: string | undefined;
    try {
      let attachments: Array<{ media_content_id: string; media_content_type: string }> | undefined;
      if (imp.file) {
        // the photo goes into the media folder for the AI, and out again below
        const form = new FormData();
        form.append("media_content_id", "media-source://media_source/local/.");
        form.append("file", imp.file);
        const res: Response = await (this.hass as any).fetchWithAuth(
          "/api/media_source/local_source/upload",
          { method: "POST", body: form },
        );
        if (!res.ok) throw new Error(`upload ${res.status}`);
        uploaded = String((await res.json())?.media_content_id ?? "");
        attachments = [
          { media_content_id: uploaded, media_content_type: imp.file.type || "image/jpeg" },
        ];
      }
      const res = await this.hass.callWS<{ response?: { data?: unknown } }>({
        type: "call_service",
        domain: "ai_task",
        service: "generate_data",
        service_data: {
          task_name: "Family Board: letter to events",
          instructions,
          ...(typeof ent === "string" ? { entity_id: ent } : {}),
          ...(attachments ? { attachments } : {}),
        },
        return_response: true,
      });
      const fallback = this._persons.findIndex((p) => this._personCanCreate(p));
      const found = parseAiEvents(res?.response?.data).map((f) => {
        const k = f.person
          ? this._persons.findIndex(
              (p, i) =>
                foldFlag(this._personName(p, i)) === foldFlag(f.person!) &&
                this._personCanCreate(p),
            )
          : -1;
        return { ...f, on: true, idx: k >= 0 ? k : fallback };
      });
      this._imp = { ...this._imp!, busy: false, found };
    } catch (e) {
      const msg = (e as { message?: string })?.message ?? "";
      this._imp = {
        ...this._imp!,
        busy: false,
        error: this._t("imp_failed") + (msg ? ` (${msg})` : ""),
      };
    } finally {
      if (uploaded) {
        // the photo of the letter does not stay in the media folder
        this.hass
          .callWS({ type: "media_source/local_source/remove", media_content_id: uploaded })
          .catch(() => undefined);
      }
    }
  }

  /** Save the ticked events, each into its person's first writable calendar. */
  private async _importSave(): Promise<void> {
    const found = (this._imp?.found ?? []).filter((f) => f.on && f.idx >= 0);
    if (!found.length) return;
    this._imp = { ...this._imp!, busy: true };
    let saved = 0;
    for (const f of found) {
      const cal = this._writableCals(this._persons[f.idx])[0];
      if (!cal) continue;
      const ev: Record<string, string> = { summary: this._withFlag(f.idx, cal, f.title) };
      if (f.startMin === undefined) {
        ev.dtstart = toLocalDate(f.date);
        ev.dtend = toLocalDate(addDays(f.date, 1));
      } else {
        const start = new Date(f.date);
        start.setHours(0, f.startMin, 0, 0);
        const end = new Date(f.date);
        end.setHours(0, f.endMin ?? f.startMin + 60, 0, 0);
        ev.dtstart = start.toISOString();
        ev.dtend = end.toISOString();
      }
      try {
        await this.hass.callWS({ type: "calendar/event/create", entity_id: cal, event: ev });
        saved++;
      } catch (_e) {
        // the rest still goes in; the count below says how many made it
      }
    }
    this._imp = undefined;
    this._showToast(this._t("imp_saved").replace("{n}", String(saved)));
    await this._refetch();
  }

  private _renderImport() {
    const imp = this._imp!;
    const close = () => (this._imp = undefined);
    const fmt = new Intl.DateTimeFormat(this.hass.locale?.language || undefined, {
      weekday: "short",
      day: "numeric",
      month: "short",
    });
    const time = (m?: number) =>
      m === undefined ? "" : formatTime(this.hass, new Date(2000, 0, 1, 0, m));
    const can = this._persons
      .map((p, i) => [p, i] as const)
      .filter(([p]) => this._personCanCreate(p));
    const n = (imp.found ?? []).filter((f) => f.on).length;
    return html`<div class="backdrop" @click=${() => !imp.busy && close()}></div>
      <div
        class="pingmenu impmenu"
        role="dialog"
        aria-modal="true"
        aria-label=${this._t("imp_title")}
        @keydown=${(k: KeyboardEvent) => {
          if (k.key === "Escape" && !imp.busy) close();
        }}
      >
        <div class="pinghead">${this._t("imp_title")}</div>
        ${
          imp.found
            ? imp.found.length
              ? html`<div class="impfound" role="list">
                    ${imp.found.map(
                      (f, k) =>
                        html`<div class="improw" role="listitem">
                          <input
                            type="checkbox"
                            .checked=${f.on}
                            aria-label=${f.title}
                            @change=${(e: Event) => {
                              const found = [...imp.found!];
                              found[k] = { ...f, on: (e.target as HTMLInputElement).checked };
                              this._imp = { ...imp, found };
                            }}
                          />
                          <span class="impwhat"
                            >${f.title}<small
                              >${fmt.format(f.date)}${
                                f.startMin !== undefined
                                  ? ` · ${time(f.startMin)}${f.endMin !== undefined ? `–${time(f.endMin)}` : ""}`
                                  : ` · ${this._t("all_day")}`
                              }</small
                            ></span
                          >
                          <select
                            aria-label="${this._t("imp_who")}: ${f.title}"
                            @change=${(e: Event) => {
                              const found = [...imp.found!];
                              found[k] = {
                                ...f,
                                idx: Number((e.target as HTMLSelectElement).value),
                              };
                              this._imp = { ...imp, found };
                            }}
                          >
                            ${can.map(
                              ([p, i]) =>
                                html`<option value=${i} ?selected=${i === f.idx}>
                                  ${this._personName(p, i)}
                                </option>`,
                            )}
                          </select>
                        </div>`,
                    )}
                  </div>
                  <button
                    class="pingtopic impgo"
                    ?disabled=${!n || imp.busy}
                    @click=${this._importSave}
                  >
                    ${this._t("imp_save").replace("{n}", String(n))}
                  </button>`
              : html`<div class="mealtext">${this._t("imp_none")}</div>`
            : html`<textarea
                  class="imptext"
                  rows="8"
                  aria-label=${this._t("imp_paste")}
                  placeholder=${this._t("imp_paste")}
                  .value=${imp.text}
                  ?disabled=${imp.busy}
                  @input=${(e: Event) =>
                    (this._imp = { ...imp, text: (e.target as HTMLTextAreaElement).value })}
                ></textarea>
                ${
                  (this.hass as any)?.user?.is_admin
                    ? html`<label class="impfile">
                        <span>📷 ${this._t("imp_photo")}</span>
                        <input
                          type="file"
                          accept="image/*"
                          capture="environment"
                          ?disabled=${imp.busy}
                          @change=${(e: Event) => {
                            const f = (e.target as HTMLInputElement).files?.[0];
                            this._imp = { ...this._imp!, file: f ?? undefined };
                          }}
                        />
                        ${imp.file ? html`<small>${imp.file.name}</small>` : nothing}
                      </label>`
                    : nothing
                }
                <div class="mealday">${this._t("imp_hint")}</div>
                ${imp.error ? html`<div class="imperr" role="alert">${imp.error}</div>` : nothing}
                <button
                  class="pingtopic impgo"
                  ?disabled=${(!imp.text.trim() && !imp.file) || imp.busy}
                  @click=${this._importFind}
                >
                  ${imp.busy ? this._t("imp_busy") : this._t("imp_find")}
                </button>`
        }
        <button class="pingcancel" ?disabled=${imp.busy} @click=${close}>
          ${this._t("cancel")}
        </button>
      </div>`;
  }

  private _hiddenMsg = "";

  /** Do-not-disturb / focus is on for this person's phone. */
  private _dnd(p: PersonConfig): boolean {
    return !!p.dnd_entity && dndActive(this.hass.states[p.dnd_entity]?.state);
  }

  /** "home · since 17:10 · home in 12 min" – the parts that are switched on. */
  private _statusText(p: PersonConfig): string {
    const st = p.person ? this.hass.states[p.person] : undefined;
    if (!st) return this._dnd(p) ? `🔕 ${this._t("dnd")}` : "";
    const parts = [this._statusLabel(st.state)];
    if (this._config.show_presence && st.last_changed) {
      const since = new Date(st.last_changed);
      if (!isNaN(since.getTime()) && since >= startOfDay(new Date()))
        parts.push(`${this._t("since")} ${formatTime(this.hass, since)}`);
    }
    if (p.eta && st.state !== "home") {
      const e = this.hass.states[p.eta];
      const min = e ? etaMinutes(e.state, e.attributes?.unit_of_measurement) : undefined;
      if (min !== undefined) parts.push(this._t("eta_home").replace("{n}", String(min)));
    }
    if (this._dnd(p)) parts.push(`🔕 ${this._t("dnd")}`);
    return parts.join(" · ");
  }

  /** The phone of a person: configured, or found through the person's device trackers. */
  private _notifyOf(p: PersonConfig): string | undefined {
    if (p.notify !== "auto") return notifyService(p.notify);
    if (!p.person) return undefined;
    const trackers = this.hass.states[p.person]?.attributes?.device_trackers;
    return guessNotify(trackers, (this.hass.services as any)?.notify ?? {});
  }

  private _pingBtn(i: number) {
    const p = this._persons[i];
    if (!this._notifyOf(p)) return nothing;
    const name = this._personName(p, i);
    return html`<button
      class="pingbtn"
      aria-label=${this._t("ping_to").replace("{name}", name)}
      title=${this._t("ping_to").replace("{name}", name)}
      @click=${(e: Event) => {
        e.stopPropagation();
        this._pingFor = i;
      }}
      @keydown=${(e: KeyboardEvent) => e.stopPropagation()}
    >
      📣
    </button>`;
  }

  private get _pingTopics(): PingTopic[] {
    const own = this._config.ping_topics;
    const raw =
      Array.isArray(own) && own.length
        ? own.map(String)
        : ["ping_t1", "ping_t2", "ping_t3", "ping_t4"].map((k) => this._t(k));
    return raw.map(parseTopic).filter((t): t is PingTopic => !!t);
  }

  private async _sendPing(i: number, topic: PingTopic): Promise<void> {
    const p = this._persons[i];
    const service = this._notifyOf(p);
    this._pingFor = undefined;
    if (!service) return;
    const name = this._personName(p, i);
    const call = pingCall(
      topic,
      name,
      this._config.title ?? this._t("board_title"),
      { custom: this._t("ping_answer"), quick: [this._t("ping_q1"), this._t("ping_q2")] },
      { quiet: this._dnd(p) },
    );
    try {
      await this.hass.callService("notify", service, call);
      this._haptic("success");
      this._showToast(this._t("ping_sent").replace("{name}", name));
    } catch (e) {
      this._haptic("failure");
      this._showToast(this._t("ping_failed"));
    }
  }

  /**
   * Haptic feedback in the Home Assistant app (iOS and Android). The app
   * listens for this event on the window; a browser simply ignores it.
   */
  private _haptic(type: "success" | "failure" | "light" | "selection"): void {
    this.dispatchEvent(new CustomEvent("haptic", { detail: type, bubbles: true, composed: true }));
  }

  /** Saving went wrong: a short buzz and the toast. */
  private _fail(): void {
    this._haptic("failure");
    this._showToast(this._t("save_failed"));
  }

  private _showToast(text: string, action?: { label: string; run: () => void }): void {
    this._toast = text;
    this._toastAction = action;
    if (this._toastTimer) clearTimeout(this._toastTimer);
    // a toast with a button stays a little longer, so there is time to reach it
    this._toastTimer = window.setTimeout(
      () => {
        this._toast = "";
        this._toastAction = undefined;
      },
      action ? 6000 : 3500,
    );
  }

  private _renderToast() {
    const a = this._toastAction;
    const btn = a
      ? html`<button class="toastbtn" @click=${this._runToastAction}>${a.label}</button>`
      : nothing;
    return html`<div class="toast" role="status">${this._toast}${btn}</div>`;
  }

  private _runToastAction = (): void => {
    const action = this._toastAction;
    this._toast = "";
    this._toastAction = undefined;
    if (this._toastTimer) clearTimeout(this._toastTimer);
    action?.run();
  };

  private _mealKey(r: RawEvent): string {
    return `${r.calendar}|${toLocalDate(r.start)}|${r.summary}`;
  }

  /**
   * With `mealie_entry`, a meal whose description lists no ingredients gets
   * them from its Mealie recipe: the meal plan of that day names the recipe,
   * the recipe its ingredients. Asked once per meal.
   */
  private async _loadMealie(r: RawEvent): Promise<void> {
    const entry = this._config.mealie_entry;
    const key = this._mealKey(r);
    if (!entry || key in this._mealieIng || ingredientLines(r.description).length) return;
    this._mealieIng = { ...this._mealieIng, [key]: null };
    const ask = async (service: string, data: Record<string, unknown>) =>
      (
        await this.hass.callWS<{ response?: unknown }>({
          type: "call_service",
          domain: "mealie",
          service,
          service_data: { config_entry_id: entry, ...data },
          return_response: true,
        })
      )?.response;
    try {
      const day = toLocalDate(r.start);
      const plan = await ask("get_mealplan", { start_date: day, end_date: day });
      const id = mealieRecipeId(plan, day, r.summary);
      const list = id ? mealieIngredients(await ask("get_recipe", { recipe_id: id })) : [];
      this._mealieIng = { ...this._mealieIng, [key]: list };
    } catch (_e) {
      this._mealieIng = { ...this._mealieIng, [key]: [] };
    }
  }

  /** The ingredients of a meal and which of them are still missing on the list. */
  private _mealNeeds(r: RawEvent): { all: string[]; missing: string[] } {
    const own = ingredientLines(r.description);
    const all = own.length ? own : (this._mealieIng[this._mealKey(r)] ?? []);
    const shop = this._config.shopping_list;
    const open = new Set(
      (shop ? (this._tasks[shop] ?? []) : [])
        .filter((t) => t.status === "needs_action")
        .map((t) => t.summary.trim().toLowerCase()),
    );
    return { all, missing: all.filter((i) => !open.has(i.toLowerCase())) };
  }

  private _renderMeal() {
    const r = this._meal!;
    const close = () => (this._meal = undefined);
    const shop = this._config.shopping_list;
    const shopOk = !!shop && !!this.hass.states[shop];
    const { all, missing } = this._mealNeeds(r);
    const day = new Intl.DateTimeFormat(this.hass.locale?.language || undefined, {
      weekday: "long",
      day: "numeric",
      month: "long",
    }).format(r.start);
    const prose = (r.description ?? "")
      .split(/\r?\n/)
      .filter(
        (l) =>
          l.trim() &&
          !all.some((i) => l.includes(i)) &&
          !/^(zutaten|ingredients)\s*:?$/i.test(l.trim()),
      )
      .join("\n");
    return html`<div class="backdrop" @click=${close}></div>
      <div
        class="pingmenu mealmenu"
        role="dialog"
        aria-modal="true"
        aria-label=${r.summary}
        @keydown=${(k: KeyboardEvent) => {
          if (k.key === "Escape") close();
        }}
      >
        <div class="pinghead"><span aria-hidden="true">🍽</span> ${r.summary}</div>
        <div class="mealday">${day}</div>
        ${prose ? html`<div class="mealtext">${prose}</div>` : nothing}
        ${
          this._mealieIng[this._mealKey(r)] === null
            ? html`<div class="mealday" role="status">${this._t("meal_loading")}</div>`
            : nothing
        }
        ${
          all.length
            ? html`<div class="meallabel">${this._t("meal_ingredients")}</div>
                <ul class="mealing">
                  ${all.map(
                    (i) =>
                      html`<li class=${missing.includes(i) ? "" : "have"}>
                        ${i}${missing.includes(i) ? nothing : html` <small>✓</small>`}
                      </li>`,
                  )}
                </ul>`
            : nothing
        }
        ${
          shopOk && all.length
            ? html`<button
                class="pingtopic mealshop"
                ?disabled=${missing.length === 0}
                @click=${() => this._mealShop(r)}
              >
                🛒
                ${
                  missing.length
                    ? this._t("meal_to_list")
                        .replace("{n}", String(missing.length))
                        .replace("{list}", this._calLabel(shop!))
                    : this._t("meal_all_there")
                }
              </button>`
            : nothing
        }
        <button class="pingcancel" @click=${close}>${this._t("close")}</button>
      </div>`;
  }

  /** Put what is missing onto the shopping list, one item per ingredient. */
  private async _mealShop(r: RawEvent): Promise<void> {
    const shop = this._config.shopping_list;
    if (!shop) return;
    const { missing } = this._mealNeeds(r);
    this._meal = undefined;
    try {
      for (const item of missing) {
        await this.hass.callService("todo", "add_item", { entity_id: shop, item });
      }
      this._taskSig[shop] = ""; // read the list again
      this._maybeFetchTasks();
      this._showToast(
        this._t("meal_added")
          .replace("{n}", String(missing.length))
          .replace("{list}", this._calLabel(shop)),
      );
    } catch (_e) {
      this._fail();
    }
  }

  private _renderPing() {
    const i = this._pingFor!;
    const p = this._persons[i];
    const name = this._personName(p, i);
    const heading = this._t("ping_to").replace("{name}", name);
    return html`<div class="backdrop" @click=${() => (this._pingFor = undefined)}></div>
      <div
        class="pingmenu"
        role="dialog"
        aria-modal="true"
        aria-label=${heading}
        @keydown=${(k: KeyboardEvent) => {
          if (k.key === "Escape") this._pingFor = undefined;
        }}
      >
        <div class="pinghead">${this._avatar(p, i)} ${heading}</div>
        ${
          this._dnd(p)
            ? html`<div class="pingnote" role="note">
                🔕 ${this._t("dnd_note").replace("{name}", name)}
              </div>`
            : nothing
        }
        ${this._pingTopics.map(
          (t) =>
            html`<button class="pingtopic" @click=${() => this._sendPing(i, t)}>
              <span aria-hidden="true">${t.icon}</span> ${t.text}${
                t.urgent ? html` <small>${this._t("ping_urgent")}</small>` : nothing
              }${t.ask ? html` <small>${this._t("ping_asks")}</small>` : nothing}
            </button>`,
        )}
        <button class="pingcancel" @click=${() => (this._pingFor = undefined)}>
          ${this._t("cancel")}
        </button>
      </div>`;
  }

  /** The latest wall message, while it is fresh and not dismissed. */
  private _wallMessage() {
    const ent = this._config.message_entity;
    const st = ent ? this.hass.states[ent] : undefined;
    if (!st) return undefined;
    const names = this._persons.map((p, i) => this._personName(p, i));
    const msg = parseMessage(st.state, names);
    if (!msg) return undefined;
    const at = new Date(st.last_changed);
    const hours = Number(this._config.message_hours ?? 3) || 3;
    if (isNaN(at.getTime()) || Date.now() - at.getTime() > hours * 3600000) return undefined;
    if (this._hiddenMsg === `${st.state}|${st.last_changed}`) return undefined;
    return { ...msg, at, key: `${st.state}|${st.last_changed}` };
  }

  private _messageBanner(onSaver = false) {
    const m = this._wallMessage();
    if (!m) return nothing;
    const p = m.personIdx !== undefined ? this._persons[m.personIdx] : undefined;
    return html`<div class="wallmsg ${onSaver ? "onsaver" : ""}" role="status">
      ${p ? this._avatar(p, m.personIdx!) : html`<span class="wallicon" aria-hidden="true">💬</span>`}
      <span class="walltext">
        ${m.name ? html`<b>${m.name}</b> ` : nothing}${m.text}
        <small>${formatTime(this.hass, m.at)}</small>
      </span>
      ${
        onSaver
          ? nothing
          : html`<button
              class="wallclose"
              aria-label=${this._t("message_hide")}
              title=${this._t("message_hide")}
              @click=${() => this._dismissMessage(m.key)}
            >
              ✕
            </button>`
      }
    </div>`;
  }

  /** Clear the message for everyone; if that is not allowed, at least on this screen. */
  private async _dismissMessage(key: string): Promise<void> {
    this._hiddenMsg = key;
    this.requestUpdate();
    try {
      await this.hass.callService("input_text", "set_value", {
        entity_id: this._config.message_entity,
        value: "",
      });
    } catch (e) {
      // not allowed: stays hidden here
    }
  }

  /**
   * The `lists` option: todo lists side by side (shopping, household …).
   * Each item has a box to check it off (with undo), each list a field to add.
   */
  private _listsBand() {
    const lists = this._listEntities().filter((e) => this.hass.states[e]);
    if (lists.length === 0) return nothing;
    return html`<div class="lists">
      ${lists.map((ent) => {
        const st = this.hass.states[ent];
        const name = String(st.attributes?.friendly_name ?? ent);
        const open = (this._tasks[ent] ?? []).filter((t) => t.status === "needs_action");
        const draft = this._listDraft[ent];
        return html`<section class="list" aria-label=${name}>
          <div class="listhead">
            <span class="listname">${name}</span><span class="listcount">${open.length}</span>
          </div>
          <div class="listitems" role="list">
            ${open.map(
              (it) =>
                html`<div class="listitem" role="listitem">
                  <button
                    class="taskbox check"
                    aria-label="${this._t("task_check")}: ${it.summary}"
                    title=${this._t("task_check")}
                    @click=${() =>
                      this._checkTask({ entity: ent, uid: it.uid, summary: it.summary }, true)}
                  ></button>
                  <span class="listtext"
                    >${this._autoIcon(it.summary) ? `${this._autoIcon(it.summary)} ` : ""}${
                      it.summary
                    }</span
                  >
                </div>`,
            )}
          </div>
          <form class="listform" @submit=${(e: Event) => this._listAdd(e, ent)}>
            <input
              aria-label="${this._t("list_add")}: ${name}"
              placeholder="＋ ${this._t("list_add")}"
              .value=${draft ?? ""}
              @input=${(e: Event) =>
                (this._listDraft = {
                  ...this._listDraft,
                  [ent]: (e.target as HTMLInputElement).value,
                })}
            />
          </form>
        </section>`;
      })}
    </div>`;
  }

  private async _listAdd(e: Event, entity: string): Promise<void> {
    e.preventDefault();
    const text = (this._listDraft[entity] ?? "").trim();
    this._listDraft = { ...this._listDraft, [entity]: "" };
    if (!text) return;
    try {
      await this.hass.callService("todo", "add_item", { entity_id: entity, item: text });
      this._taskSig[entity] = ""; // read the list again
      this._maybeFetchTasks();
    } catch (_e) {
      this._fail();
    }
  }

  /** Notes of the pin board list, newest first. */
  private _pinboard() {
    const ent = this._config.pinboard;
    if (!ent || !this.hass.states[ent]) return nothing;
    const notes = (this._tasks[ent] ?? []).filter((t) => t.status === "needs_action");
    const colors = ["#FEF08A", "#BBF7D0", "#BFDBFE", "#FBCFE8", "#FED7AA"];
    // phones: the notes fold into one button, so the plan stays on the first screen
    if (this._narrow && !this._pinsOpen && this._pinDraft === undefined) {
      return html`<div class="pinboard folded">
        <button class="pinfold" aria-expanded="false" @click=${() => (this._pinsOpen = true)}>
          📌 ${this._t("pins_n").replace("{n}", String(notes.length))}
        </button>
      </div>`;
    }
    return html`<div class="pinboard">
      <div class="pinlist" role="list" aria-label=${this._t("pinboard")}>
        ${notes.map(
          (n, k) =>
            html`<div
              class="pin"
              role="listitem"
              style="--pin:${colors[k % colors.length]};--tilt:${((k % 3) - 1) * 1.2}deg"
            >
              <span class="pintext">${n.summary}</span>
              <button
                class="pindone"
                aria-label=${`${this._t("pin_done")}: ${n.summary}`}
                title=${this._t("pin_done")}
                @click=${() => this._pinDone(ent, n.uid)}
              >
                ✓
              </button>
            </div>`,
        )}
      </div>
      ${
        this._pinDraft === undefined
          ? html`<button class="pinadd" @click=${() => (this._pinDraft = "")}>
              ＋ ${this._t("pin_add")}
            </button>`
          : html`<form class="pinform" @submit=${(e: Event) => this._pinSave(e, ent)}>
              <input
                class="pininput"
                aria-label=${this._t("pin_add")}
                .value=${this._pinDraft}
                @input=${(e: Event) => (this._pinDraft = (e.target as HTMLInputElement).value)}
                @keydown=${(k: KeyboardEvent) => {
                  if (k.key === "Escape") this._pinDraft = undefined;
                }}
              />
              <button type="submit" class="pinsave">${this._t("save")}</button>
            </form>`
      }
      ${
        this._narrow
          ? html`<button
              class="pinfold"
              aria-expanded="true"
              aria-label=${this._t("pinboard")}
              @click=${() => (this._pinsOpen = false)}
            >
              ▴
            </button>`
          : nothing
      }
    </div>`;
  }

  private async _pinDone(entity: string, uid: string): Promise<void> {
    try {
      await this.hass.callService("todo", "update_item", {
        entity_id: entity,
        item: uid,
        status: "completed",
      });
      this._taskSig[entity] = ""; // read the list again
      this._maybeFetchTasks();
    } catch (e) {
      this._fail();
    }
  }

  private async _pinSave(e: Event, entity: string): Promise<void> {
    e.preventDefault();
    const text = (this._pinDraft ?? "").trim();
    this._pinDraft = undefined;
    if (!text) return;
    try {
      await this.hass.callService("todo", "add_item", { entity_id: entity, item: text });
      this._taskSig[entity] = "";
      this._maybeFetchTasks();
    } catch (err) {
      this._fail();
    }
  }

  /** Where everyone really was today, from the history of their person entities (timeline only). */
  private async _maybeFetchPresence(): Promise<void> {
    if (!this._config.show_presence || this._view !== "timeline") return;
    const ids = this._persons.map((p) => p.person).filter((e): e is string => !!e);
    if (!ids.length) return;
    const now = new Date();
    const sig = ids.map((e) => this.hass.states[e]?.last_changed ?? "").join("|");
    const key = `${toLocalDate(now)}|${sig}|${Math.floor(now.getTime() / 300000)}`;
    if (key === this._presenceKey) return;
    this._presenceKey = key;
    const from = startOfDay(now);
    try {
      const res: any = await this.hass.callWS({
        type: "history/history_during_period",
        start_time: from.toISOString(),
        end_time: now.toISOString(),
        entity_ids: ids,
        minimal_response: true,
        no_attributes: true,
        significant_changes_only: false,
      });
      const out: Record<string, PresenceSpan[]> = {};
      for (const id of ids) out[id] = presenceSpans(res?.[id] ?? [], from, now);
      this._presence = out;
    } catch (e) {
      this._presence = {};
    }
  }

  /** A thin strip under a person's timeline row: home, away and named places, today. */
  private _presenceStrip(p: PersonConfig, _i: number, day: number, startMin: number, px: number) {
    if (!this._config.show_presence || !p.person || !this._isRealToday(day)) return nothing;
    const spans = this._presence[p.person] ?? [];
    if (!spans.length) return nothing;
    return html`<div class="tlpresence" aria-hidden="true">
      ${spans.map((s) => {
        const a = s.from.getHours() * 60 + s.from.getMinutes();
        const b = s.to.getHours() * 60 + s.to.getMinutes() || 1440;
        const left = Math.max(0, (a - startMin) * px);
        const width = Math.max(0, (b - startMin) * px - left);
        if (width <= 0) return nothing;
        const bg =
          s.state === "home"
            ? "var(--success-color, #22c55e)"
            : s.state === "not_home"
              ? "var(--secondary-text-color, #888)"
              : "var(--info-color, #3b82f6)"; // a named place – never mistaken for home
        return html`<span
          style="left:${left}px;width:${width}px;background:${bg}"
          title="${this._statusLabel(s.state)} ${formatTime(this.hass, s.from)}–${formatTime(
            this.hass,
            s.to,
          )}"
        ></span>`;
      })}
    </div>`;
  }

  /** Push upcoming rides to the driver's phone, and take them away again. */
  private _ridePush(): void {
    const lead = Number(this._config?.ride_push) || 0;
    if (lead <= 0 || !this._ridesOn || !this.hass) return;
    const now = Date.now();
    let sent: Record<string, { home: boolean; until: number; service: string }> = {};
    try {
      sent = JSON.parse(localStorage.getItem("fb-ride-push") ?? "{}") || {};
    } catch (e) {
      sent = {};
    }
    let changed = false;
    for (const r of this._rawAll) {
      if (r.allDay || this._rideDriver(r) == null) continue;
      const d = findDriver(r, this._drivers);
      const driver = d === undefined ? undefined : this._persons[d];
      const service = driver ? this._notifyOf(driver) : undefined;
      if (!driver || !service) continue;
      const key = `${r.uid ?? r.summary}-${r.start.getTime()}`.replace(/[^\w-]/g, "");
      const start = r.start.getTime();
      if (!sent[key] && start - lead * 60000 <= now && now < start) {
        const home = driver.person ? this.hass.states[driver.person]?.state === "home" : false;
        const call = rideCall(
          key,
          `🚗 ${r.summary}`,
          `${formatTime(this.hass, r.start)}${r.location ? ` · ${r.location}` : ""}`,
          r.start,
        );
        this.hass.callService("notify", service, call).catch(() => undefined);
        sent[key] = { home, until: start + 10 * 60000, service };
        changed = true;
      }
    }
    // gone: the driver left home, or the ride has started a while ago
    for (const [key, s] of Object.entries(sent)) {
      const driverLeft = s.home && this._leftHome(s.service);
      if (now > s.until || driverLeft) {
        this.hass.callService("notify", s.service, clearCall(key)).catch(() => undefined);
        delete sent[key];
        changed = true;
      }
    }
    if (changed) {
      try {
        localStorage.setItem("fb-ride-push", JSON.stringify(sent));
      } catch (e) {
        // no storage: a reload may push once more, the tag keeps it a single notification
      }
    }
  }

  /** The person whose phone this is has left home. */
  private _leftHome(service: string): boolean {
    const p = this._persons.find((x) => this._notifyOf(x) === service);
    const st = p?.person ? this.hass.states[p.person]?.state : undefined;
    return st !== undefined && st !== "home";
  }

  private _statusLabel(state: string): string {
    if (state === "home") return this._t("status_home");
    if (state === "not_home") return this._t("status_away");
    if (state === "unknown" || state === "unavailable") return "–";
    return state;
  }

  /* ---- create / edit / delete ---------------------------------- */
  private _onColClick(
    ev: MouseEvent,
    idx: number,
    day: number,
    px: number,
    startMin: number,
  ): void {
    const p = this._persons[idx];
    if (!this._personCanCreate(p)) return;
    const target = ev.currentTarget as HTMLElement;
    const rect = target.getBoundingClientRect();
    const offsetY = ev.clientY - rect.top;
    let min = startMin + offsetY / px;
    const grid = this._grid;
    min = Math.round(min / grid) * grid;
    min = Math.max(0, Math.min(min, 24 * 60 - grid));
    this._openCreate(idx, day, min);
  }

  private _openCreate(idx: number, day: number, startMin?: number): void {
    this._openCreateAt(idx, startOfDay(this._dateForDay(day)), startMin);
  }

  /** The new-event dialog for a person on a date; `init` fills fields (quick add). */
  private _openCreateAt(
    idx: number,
    base: Date,
    startMin?: number,
    init: Partial<DialogState> = {},
  ): void {
    const p = this._persons[idx];
    const writable = this._writableCals(p);
    if (writable.length === 0) return;
    const sMin = startMin ?? Math.max(this._startMin, 9 * 60);
    // wall-clock minutes, not ms after midnight: on the day the clocks change
    // that would propose 8:00 or 10:00 for a 9:00 slot
    const start = new Date(base);
    start.setHours(0, sMin, 0, 0);
    const end = new Date(start.getTime() + 60 * 60000);
    this._dialog = {
      mode: "create",
      personIdx: idx,
      calendar: writable[0],
      calendarOptions: writable.length > 1 ? writable : undefined,
      canUpdate: true,
      canDelete: false,
      summary: "",
      location: "",
      description: "",
      allDay: false,
      start: toLocalInput(start),
      end: toLocalInput(end),
      recurrenceRange: "",
      repeat: "",
      repeatUntil: "",
      ...init,
    };
  }

  private _openEvent(e: BoardEvent): void {
    this._qr = undefined;
    const raw: RawEvent = e.ref;
    if (raw.private) return; // nothing to show, and editing would overwrite the real title
    const cal = raw.calendar;
    const canUpdate = this._canUpdate(cal) && !!raw.uid;
    const canDelete = this._canDelete(cal) && !!raw.uid;
    this._dialog = {
      mode: "edit",
      personIdx: raw.personIdx,
      calendar: cal,
      uid: raw.uid,
      recurrence_id: raw.recurrence_id,
      recurring: !!(raw.recurrence_id || raw.rrule),
      recurrenceRange: "",
      repeat: "",
      repeatUntil: "",
      canUpdate,
      canDelete,
      // the real title, not the cleaned-up one shown on the board
      // (strip_prefix, replace_patterns and title_field change only the view)
      summary: raw.source ?? raw.summary,
      location: raw.location ?? "",
      description: raw.description ?? "",
      allDay: raw.allDay,
      start: raw.allDay ? toLocalDate(raw.start) : toLocalInput(raw.start),
      // all-day end is exclusive in HA; show the inclusive last day to the user
      end: raw.allDay ? toLocalDate(addDays(raw.end, -1)) : toLocalInput(raw.end),
    };
  }

  private _dlgField<K extends keyof DialogState>(key: K, value: DialogState[K]): void {
    if (!this._dialog) return;
    this._dialog = { ...this._dialog, [key]: value, error: undefined };
  }

  private _toggleAllDay(allDay: boolean): void {
    if (!this._dialog) return;
    const d = this._dialog;
    if (allDay && !d.allDay) {
      this._dialog = {
        ...d,
        allDay,
        start: d.start.slice(0, 10),
        end: d.end.slice(0, 10),
        error: undefined,
      };
    } else if (!allDay && d.allDay) {
      this._dialog = {
        ...d,
        allDay,
        start: `${d.start}T09:00`,
        end: `${d.end}T10:00`,
        error: undefined,
      };
    }
  }

  /** Build the event payload expected by calendar/event/* WS commands. */
  private _buildPayload(d: DialogState): Record<string, string> {
    const ev: Record<string, string> = { summary: d.summary.trim() || this._t("default_title") };
    if (d.location.trim()) ev.location = d.location.trim();
    if (d.description.trim()) ev.description = d.description.trim();
    if (d.allDay) {
      const endExcl = new Date(`${d.end}T00:00:00`);
      endExcl.setDate(endExcl.getDate() + 1); // end date is exclusive
      ev.dtstart = d.start;
      ev.dtend = toLocalDate(endExcl);
    } else {
      ev.dtstart = new Date(d.start).toISOString();
      ev.dtend = new Date(d.end).toISOString();
    }
    const rrule = d.mode === "create" ? buildRrule(d.repeat, d.repeatUntil, d.allDay) : "";
    if (rrule) ev.rrule = rrule;
    return ev;
  }

  private _validate(d: DialogState): string | null {
    const s = d.allDay ? new Date(`${d.start}T00:00:00`) : new Date(d.start);
    const e = d.allDay ? new Date(`${d.end}T00:00:00`) : new Date(d.end);
    if (isNaN(s.getTime()) || isNaN(e.getTime())) return this._t("err_invalid");
    if (e.getTime() < s.getTime()) return this._t("err_end_before");
    if (!d.allDay && e.getTime() === s.getTime()) return this._t("err_end_equal");
    if (d.repeat && d.repeatUntil && d.repeatUntil < d.start.slice(0, 10)) {
      return this._t("err_until_before");
    }
    return null;
  }

  /* ---- drag & drop -------------------------------------------- */
  /** Whether an event may be dragged: feature on, timed, writable, non-recurring. */
  /**
   * Start/end of an event in minute space, including the live offset while it
   * is being dragged. Shared by the day grid and the timeline.
   */
  private _dragPreview(e: BoardEvent): { sMin: number; eMin: number; dragging: boolean } {
    const drag = this._drag;
    if (!drag || drag.raw !== e.ref) return { sMin: e.startMin, eMin: e.endMin, dragging: false };
    const g = this._dragGrid;
    if (drag.mode === "move") {
      const ns = Math.round((e.startMin + drag.deltaMin) / g) * g;
      return { sMin: ns, eMin: e.endMin + (ns - e.startMin), dragging: true };
    }
    const dur = Math.max(g, Math.round((e.endMin - e.startMin + drag.deltaMin) / g) * g);
    return { sMin: e.startMin, eMin: e.startMin + dur, dragging: true };
  }

  private _draggable(e: BoardEvent): boolean {
    return (
      this._config.drag_drop !== false &&
      !e.allDay &&
      !e.ref.private &&
      !e.ref.rrule &&
      !!e.ref.uid &&
      this._canUpdate(e.ref.calendar) &&
      !e.continuesBefore &&
      !e.continuesAfter
    );
  }

  private _onEventPointerDown(
    ev: PointerEvent,
    e: BoardEvent,
    mode: "move" | "resize",
    axis: "x" | "y" = "y",
  ): void {
    if (ev.button !== 0 || !this._draggable(e)) return;
    ev.stopPropagation();
    this._dragStartY = ev.clientY;
    this._dragStartX = ev.clientX;
    this._dragAxis = axis;
    this._dragPx = axis === "x" ? this._tlPxPerMin : this._pxPerMin;
    this._dragGrid = this._grid;
    this._drag = { raw: e.ref, mode, deltaMin: 0, moved: false, busy: false };
    (ev.target as HTMLElement).setPointerCapture?.(ev.pointerId);
    window.addEventListener("pointermove", this._onDragMove);
    window.addEventListener("pointerup", this._onDragUp);
  }

  private _onDragMove = (ev: PointerEvent): void => {
    if (!this._drag) return;
    ev.preventDefault();
    const d =
      this._dragAxis === "x" ? ev.clientX - this._dragStartX : ev.clientY - this._dragStartY;
    const moved = this._drag.moved || Math.abs(d) > 4;
    this._drag = { ...this._drag, deltaMin: d / this._dragPx, moved };
  };

  private _onDragUp = (): void => {
    window.removeEventListener("pointermove", this._onDragMove);
    window.removeEventListener("pointerup", this._onDragUp);
    const drag = this._drag;
    if (!drag) return;
    if (!drag.moved) {
      this._drag = undefined; // a plain click -> let @click open the dialog
      return;
    }
    this._suppressClick = true;
    void this._commitDrag(drag);
  };

  private async _commitDrag(drag: NonNullable<FamilyBoardCard["_drag"]>): Promise<void> {
    const raw = drag.raw;
    const { start, end } = dragTimes(raw.start, raw.end, drag.deltaMin, drag.mode, this._dragGrid);
    if (start.getTime() === raw.start.getTime() && end.getTime() === raw.end.getTime()) {
      this._drag = undefined;
      return;
    }
    this._drag = { ...drag, busy: true };
    try {
      const event: Record<string, string> = {
        summary: raw.summary,
        dtstart: start.toISOString(),
        dtend: end.toISOString(),
      };
      if (raw.location) event.location = raw.location;
      if (raw.description) event.description = raw.description;
      await this.hass.callWS({
        type: "calendar/event/update",
        entity_id: raw.calendar,
        uid: raw.uid,
        recurrence_id: raw.recurrence_id,
        recurrence_range: "",
        event,
      });
      this._drag = undefined;
      await this._refetch();
    } catch (_e) {
      this._drag = undefined;
      this._loadError = false;
      await this._refetch(); // reset to server state on failure
    }
  }

  private async _saveDialog(): Promise<void> {
    if (!this._dialog) return;
    const d = this._dialog;
    const err = this._validate(d);
    if (err) {
      this._dialog = { ...d, error: err };
      return;
    }
    this._dialog = { ...d, busy: true, error: undefined };
    try {
      const event = this._buildPayload(d);
      if (d.mode === "create") {
        const failed = await this._createForAll(d, event);
        if (failed.length) {
          // what went in stays; say who is missing, so it can be added alone
          // a second save tries just the missing people, not the ones that have it
          const [first, ...rest] = failed;
          this._dialog = {
            ...d,
            busy: false,
            personIdx: first,
            calendar: this._writableCals(this._persons[first])[0],
            calendarOptions: undefined,
            also: rest,
            error: `${this._t("save_failed_for")} ${failed
              .map((i) => this._personName(this._persons[i], i))
              .join(", ")}`,
          };
          await this._refetch();
          return;
        }
      } else {
        await this.hass.callWS({
          type: "calendar/event/update",
          entity_id: d.calendar,
          uid: d.uid,
          recurrence_id: d.recurrence_id,
          recurrence_range: d.recurring ? d.recurrenceRange : "",
          event,
        });
      }
      this._dialog = undefined;
      this._haptic("success");
      await this._refetch();
    } catch (e: any) {
      this._dialog = { ...d, busy: false, error: e?.message || this._t("save_failed") };
    }
  }

  /**
   * A new event goes to its person and to everyone ticked under "also for",
   * each in their first writable calendar. A calendar two people share gets
   * it once (unless its title flag differs). Returns who did not get it.
   */
  private async _createForAll(d: DialogState, event: Record<string, unknown>): Promise<number[]> {
    const base = String(event.summary ?? "");
    const targets: Array<{ idx: number; cal: string; summary: string }> = [
      { idx: d.personIdx, cal: d.calendar, summary: this._withFlag(d.personIdx, d.calendar, base) },
    ];
    for (const idx of d.also ?? []) {
      if (idx === d.personIdx) continue;
      const cal = this._writableCals(this._persons[idx])[0];
      if (!cal) continue;
      const summary = this._withFlag(idx, cal, base);
      if (targets.some((t) => t.cal === cal && t.summary === summary)) continue;
      targets.push({ idx, cal, summary });
    }
    const failed: number[] = [];
    for (const [k, t] of targets.entries()) {
      try {
        await this.hass.callWS({
          type: "calendar/event/create",
          entity_id: t.cal,
          event: { ...event, summary: t.summary },
        });
      } catch (e) {
        if (k === 0) throw e; // the person the dialog was opened for: nothing went in
        failed.push(t.idx);
      }
    }
    return failed;
  }

  /** People a new event can also go to: everyone else with a calendar the card may write to. */
  private _alsoCandidates(d: DialogState): number[] {
    return this._persons
      .map((_p, i) => i)
      .filter((i) => i !== d.personIdx && this._writableCals(this._persons[i]).length > 0);
  }

  private _alsoRow(d: DialogState) {
    const who = this._alsoCandidates(d);
    if (!who.length) return nothing;
    return html`<div class="dlg-also" role="group" aria-label=${this._t("also_for")}>
      <span class="dlg-also-l">${this._t("also_for")}</span>
      ${who.map((i) => {
        const p = this._persons[i];
        const on = (d.also ?? []).includes(i);
        return html`<button
          type="button"
          class="pfchip ${on ? "on" : ""}"
          aria-pressed=${on ? "true" : "false"}
          ?disabled=${d.busy}
          @click=${() => this._toggleAlso(i)}
        >
          ${this._avatar(p, i)}<span class="pfname">${this._personName(p, i)}</span>
        </button>`;
      })}
    </div>`;
  }

  private _toggleAlso(idx: number): void {
    const d = this._dialog;
    if (!d) return;
    const also = d.also ?? [];
    this._dialog = {
      ...d,
      also: also.includes(idx) ? also.filter((i) => i !== idx) : [...also, idx],
    };
  }

  private async _deleteDialog(): Promise<void> {
    if (!this._dialog || !this._dialog.uid) return;
    const d = this._dialog;
    this._dialog = { ...d, busy: true, error: undefined };
    try {
      await this.hass.callWS({
        type: "calendar/event/delete",
        entity_id: d.calendar,
        uid: d.uid,
        recurrence_id: d.recurrence_id,
        recurrence_range: d.recurring ? d.recurrenceRange : "",
      });
      this._dialog = undefined;
      this._haptic("success");
      await this._refetch();
    } catch (e: any) {
      this._dialog = { ...d, busy: false, error: e?.message || this._t("delete_failed") };
    }
  }

  private _closeDialog(): void {
    this._dialog = undefined;
    this._qr = undefined;
  }

  private _renderDialog() {
    const d = this._dialog!;
    const readOnly = d.mode === "edit" && !d.canUpdate;
    const calName = this._calLabel(d.calendar);
    const heading =
      d.mode === "create"
        ? this._t("new_event")
        : readOnly
          ? this._t("event")
          : this._t("edit_event");
    return html`
      <div
        class="overlay"
        @click=${(e: MouseEvent) => {
          if (e.target === e.currentTarget) this._closeDialog();
        }}
      >
        <div class="dialog" role="dialog" aria-modal="true" aria-label=${heading} tabindex="-1">
          <div class="dlg-head">
            <span>${heading}</span>
            <button class="icon" aria-label=${this._t("close")} @click=${this._closeDialog}>
              ✕
            </button>
          </div>
          ${
            d.calendarOptions && d.calendarOptions.length > 1
              ? html`<label class="fld">
                  <span>${this._t("field_calendar")}</span>
                  <select
                    .value=${d.calendar}
                    @change=${(e: Event) =>
                      this._dlgField("calendar", (e.target as HTMLSelectElement).value)}
                  >
                    ${d.calendarOptions.map(
                      (c) =>
                        html`<option value=${c} ?selected=${c === d.calendar}>
                          ${this._calLabel(c)}
                        </option>`,
                    )}
                  </select>
                </label>`
              : html`<div class="dlg-cal">${calName}</div>`
          }

          <label class="fld">
            <span>${this._t("field_title")}</span>
            <input
              type="text"
              .value=${d.summary}
              ?disabled=${readOnly}
              autofocus
              @input=${(e: Event) =>
                this._dlgField("summary", (e.target as HTMLInputElement).value)}
            />
          </label>
          ${d.mode === "create" ? this._alsoRow(d) : nothing}

          <label class="chk">
            <input
              type="checkbox"
              .checked=${d.allDay}
              ?disabled=${readOnly}
              @change=${(e: Event) => this._toggleAllDay((e.target as HTMLInputElement).checked)}
            />
            <span>${this._t("field_all_day")}</span>
          </label>

          <div class="row">
            <label class="fld">
              <span>${this._t("field_start")}</span>
              <input
                type=${d.allDay ? "date" : "datetime-local"}
                .value=${d.start}
                ?disabled=${readOnly}
                @input=${(e: Event) =>
                  this._dlgField("start", (e.target as HTMLInputElement).value)}
              />
            </label>
            <label class="fld">
              <span>${this._t("field_end")}</span>
              <input
                type=${d.allDay ? "date" : "datetime-local"}
                .value=${d.end}
                ?disabled=${readOnly}
                @input=${(e: Event) => this._dlgField("end", (e.target as HTMLInputElement).value)}
              />
            </label>
          </div>

          ${
            d.mode === "create" && !readOnly
              ? html`<div class="row">
                  <label class="fld">
                    <span>${this._t("field_repeat")}</span>
                    <select
                      .value=${d.repeat}
                      @change=${(e: Event) =>
                        this._dlgField(
                          "repeat",
                          (e.target as HTMLSelectElement).value as RepeatFreq,
                        )}
                    >
                      ${(
                        ["", "DAILY", "WEEKLY", "BIWEEKLY", "MONTHLY", "YEARLY"] as RepeatFreq[]
                      ).map(
                        (f) =>
                          html`<option value=${f} ?selected=${d.repeat === f}>
                            ${this._t(`repeat_${f.toLowerCase() || "none"}`)}
                          </option>`,
                      )}
                    </select>
                  </label>
                  ${
                    d.repeat
                      ? html`<label class="fld">
                          <span>${this._t("field_repeat_until")}</span>
                          <input
                            type="date"
                            .value=${d.repeatUntil}
                            min=${d.start.slice(0, 10)}
                            @input=${(e: Event) =>
                              this._dlgField("repeatUntil", (e.target as HTMLInputElement).value)}
                          />
                        </label>`
                      : nothing
                  }
                </div>`
              : nothing
          }

          <label class="fld">
            <span>
              ${this._t("field_location")}
              ${
                d.location.trim()
                  ? html`<a
                      class="maplink"
                      href=${this._mapUrl(d.location)}
                      target="_blank"
                      rel="noopener noreferrer"
                      @click=${(e: Event) => e.stopPropagation()}
                      >${this._t("open_map")}</a
                    >`
                  : nothing
              }
            </span>
            <input
              type="text"
              .value=${d.location}
              ?disabled=${readOnly}
              @input=${(e: Event) =>
                this._dlgField("location", (e.target as HTMLInputElement).value)}
            />
          </label>

          <label class="fld">
            <span>${this._t("field_note")}</span>
            <textarea
              rows="2"
              .value=${d.description}
              ?disabled=${readOnly}
              @input=${(e: Event) =>
                this._dlgField("description", (e.target as HTMLTextAreaElement).value)}
            ></textarea>
          </label>

          ${
            d.mode === "edit" && d.recurring && !readOnly
              ? html`<div class="recur">
                  <span class="recur-label">${this._t("recurring")}</span>
                  <label class="recur-opt">
                    <input
                      type="radio"
                      name="recur"
                      ?checked=${d.recurrenceRange === ""}
                      @change=${() => this._dlgField("recurrenceRange", "")}
                    />
                    <span>${this._t("recur_this")}</span>
                  </label>
                  <label class="recur-opt">
                    <input
                      type="radio"
                      name="recur"
                      ?checked=${d.recurrenceRange === "THISANDFUTURE"}
                      @change=${() => this._dlgField("recurrenceRange", "THISANDFUTURE")}
                    />
                    <span>${this._t("recur_future")}</span>
                  </label>
                </div>`
              : nothing
          }
          ${readOnly ? html`<div class="ro-note">${this._t("read_only")}</div>` : nothing}
          ${d.error ? html`<div class="dlg-error">${d.error}</div>` : nothing}
          ${this._config.event_qr && d.mode === "edit" ? this._dialogQr(d) : nothing}

          <div class="dlg-actions">
            ${
              d.mode === "edit" && d.canDelete
                ? html`<button class="danger" ?disabled=${d.busy} @click=${this._deleteDialog}>
                    ${this._t("delete")}
                  </button>`
                : nothing
            }
            <span class="spacer"></span>
            <button class="ghost" ?disabled=${d.busy} @click=${this._closeDialog}>
              ${this._t("cancel")}
            </button>
            ${
              !readOnly
                ? html`<button class="primary" ?disabled=${d.busy} @click=${this._saveDialog}>
                    ${d.busy ? "…" : this._t("save")}
                  </button>`
                : nothing
            }
          </div>
        </div>
      </div>
    `;
  }

  /** "On the phone": a QR code with the event, or the way to its place. */
  private _dialogQr(d: DialogState) {
    const place = d.location.trim();
    const kind = this._qr === "map" && place ? "map" : this._qr;
    let qr: { size: number; path: string } | undefined;
    if (kind === "event") {
      const start = d.allDay ? new Date(`${d.start}T00:00:00`) : new Date(d.start);
      const end = d.allDay ? addDays(new Date(`${d.end}T00:00:00`), 1) : new Date(d.end);
      if (!isNaN(start.getTime()) && !isNaN(end.getTime())) {
        qr = qrPath(
          eventVCal({
            summary: d.summary.trim() || this._t("default_title"),
            start,
            end,
            allDay: d.allDay,
            location: place,
            description: d.description,
          }),
        );
      }
    } else if (kind === "map") {
      qr = qrPath(this._mapUrl(place));
    }
    const pick = (k: "event" | "map") => (this._qr = this._qr === k ? undefined : k);
    return html`<div class="dlg-qr">
      <div class="qrbtns">
        <button class="ghost" aria-pressed=${kind === "event"} @click=${() => pick("event")}>
          📱 ${this._t("qr_event")}
        </button>
        ${
          place
            ? html`<button class="ghost" aria-pressed=${kind === "map"} @click=${() => pick("map")}>
                🧭 ${this._t("qr_map")}
              </button>`
            : nothing
        }
      </div>
      ${
        qr
          ? html`<svg
                class="qrcode"
                role="img"
                aria-label=${kind === "map" ? this._t("qr_map") : this._t("qr_event")}
                viewBox="-4 -4 ${qr.size + 8} ${qr.size + 8}"
                shape-rendering="crispEdges"
              >
                <rect x="-4" y="-4" width=${qr.size + 8} height=${qr.size + 8} fill="#fff" />
                <path d=${qr.path} fill="#000" />
              </svg>
              <div class="qrhint">
                ${this._t(kind === "map" ? "qr_map_hint" : "qr_event_hint")}
              </div>`
          : nothing
      }
    </div>`;
  }

  /* ---- styles (theme-aware) ------------------------------------ */
  static styles = css`
    :host {
      font-family: var(--ha-font-family-body, var(--mdc-typography-font-family, inherit));
      /* grid tokens — theme-aware, calm by default */
      --fb-hourline: var(--divider-color, #8884);
      --fb-halfhour: color-mix(in srgb, var(--divider-color, #8884) 45%, transparent);
      --fb-row-shade: color-mix(in srgb, var(--secondary-text-color, #888) 5%, transparent);
      /* secondary text on tinted event backgrounds: the theme's secondary grey
         drops below a readable contrast there (2.8:1 in dark mode), so derive
         it from the primary text colour instead */
      --fb-soft-text: color-mix(in srgb, var(--primary-text-color, #212121) 85%, transparent);
      /* small grey text (agenda times and places, weather chips): a step
         towards the primary text, so it stays readable on tinted rows and
         grey chips too (4.5:1) */
      --fb-small-text: color-mix(
        in srgb,
        var(--secondary-text-color, #727272) 80%,
        var(--primary-text-color, #212121)
      );
      /* customization tokens — override via theme or card-mod */
      --fb-accent: var(--primary-color);
      --fb-now-color: var(--error-color, #ff5252);
      --fb-radius: 7px;
      --fb-radius-sm: 5px;
      --fb-avatar-size: 34px;
      --fb-past-opacity: 0.5;
      --fb-title-size: 16px;
      --fb-name-size: 13px;
      --fb-event-size: 11.5px;
      --fb-time-size: 9.5px;
      --fb-chip-size: 10.5px;
    }
    ha-card {
      overflow: hidden;
      color: var(--primary-text-color);
    }
    /* background_image: the picture, with the card colour laid over it.
       Doubled class: it must win over the backgrounds of the ready-made styles. */
    :host ha-card.hasbg.hasbg {
      background:
        linear-gradient(
          color-mix(in srgb, var(--card-background-color, #fff) var(--fb-bg-dim), transparent),
          color-mix(in srgb, var(--card-background-color, #fff) var(--fb-bg-dim), transparent)
        ),
        var(--fb-bg-image) center / cover no-repeat;
    }
    .top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 12px 16px;
      border-bottom: 1px solid var(--divider-color);
    }
    /* ---- ready-made looks (style:) ------------------------------
       Complete designs: a drawn scene behind the board (CSS/SVG, a few
       bytes, no photos), their own surface and text colours, type,
       event cards and avatar rings. Classic keeps the HA theme. */
    :host([fbstyle]) ha-card {
      display: block; /* it is in Home Assistant; say so for any other host */
      background-color: var(--fb-scene-base, var(--card-background-color));
      background-image: var(--fb-scene, none);
      background-size: var(--fb-scene-size, auto);
    }
    :host([fbstyle]) .event,
    :host([fbstyle]) .tlbar {
      box-shadow: var(--fb-event-shadow, none);
    }
    :host([fbstyle]) .avatar {
      box-shadow: var(--fb-avatar-ring, none);
    }

    /* Planner: a dotted notebook page, serif headings, index cards */
    :host([fbstyle="planner"]) {
      --fb-scene-base: #fbf8f1;
      --fb-scene: radial-gradient(circle, #d6ccb6 1px, transparent 1.4px);
      --fb-scene-size: 18px 18px;
      --card-background-color: #fbf8f1;
      --ha-card-background: #fbf8f1;
      --primary-background-color: #f3eee2;
      --secondary-background-color: #efe8d8;
      --primary-text-color: #2b2620;
      --secondary-text-color: #675d4e;
      --divider-color: #e2d9c6;
      --primary-color: #b4473a;
      --text-primary-color: #fff;
      --fb-accent: #b4473a;
      --fb-now-color: #b4473a;
      --fb-soft-text: #4a4237;
      --fb-radius: 4px;
      --fb-radius-sm: 3px;
      --fb-fill: 0%;
      --fb-fill-chip: 14%;
      --fb-event-shadow: 0 1px 2px rgba(70, 50, 20, 0.12), 0 3px 8px rgba(70, 50, 20, 0.1);
      --fb-avatar-ring: 0 0 0 2px #fff, 0 1px 4px rgba(70, 50, 20, 0.25);
      --fb-title-size: 19px;
    }
    :host([fbstyle="planner"]) :is(.title, .nowclock, .pname, .nname, .dayhead, .weeknav) {
      font-family: Georgia, "Iowan Old Style", "Palatino Linotype", "Book Antiqua", serif;
    }
    :host([fbstyle="planner"]) .event {
      border-top: 3px solid var(--pc);
    }

    /* Clear: a calm system look - grouped background, white inset panels,
       system type, soft tinted events, a translucent bar; light and dark
       follow Home Assistant's mode */
    :host([fbstyle="clear"]) {
      --fb-scene-base: #f2f2f7;
      --card-background-color: #ffffff;
      --ha-card-background: #ffffff;
      --primary-background-color: #f2f2f7;
      --secondary-background-color: rgba(118, 118, 128, 0.12);
      --primary-text-color: #000000;
      --secondary-text-color: #6c6c70;
      --divider-color: rgba(60, 60, 67, 0.16);
      /* the increased-contrast system blue: small blue text stays readable */
      --primary-color: #1e6ef4;
      --text-primary-color: #ffffff;
      --fb-accent: #1e6ef4;
      --fb-now-color: #ff383c;
      --fb-soft-text: #3a3a3c;
      --fb-hourline: rgba(60, 60, 67, 0.12);
      --fb-halfhour: rgba(60, 60, 67, 0.05);
      --fb-row-shade: transparent;
      --fb-fill: 16%;
      --fb-fill-chip: 18%;
      --fb-radius: 9px;
      --fb-radius-sm: 6px;
      --fb-panel: #ffffff;
      --fb-bar: rgba(249, 249, 249, 0.82);
      --fb-seg: rgba(118, 118, 128, 0.12);
      --fb-seg-on: #ffffff;
      --fb-avatar-ring: 0 0 0 2px #ffffff, 0 1px 3px rgba(0, 0, 0, 0.12);
      --fb-title-size: 22px;
      --fb-name-size: 13px;
      font-family:
        -apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", "Helvetica Neue",
        system-ui, sans-serif;
    }
    :host([fbstyle="clear"][fbdark]) {
      --fb-scene-base: #000000;
      --card-background-color: #1c1c1e;
      --ha-card-background: #1c1c1e;
      --primary-background-color: #000000;
      --secondary-background-color: rgba(118, 118, 128, 0.24);
      --primary-text-color: #ffffff;
      --secondary-text-color: #98989f;
      --divider-color: rgba(84, 84, 88, 0.6);
      --primary-color: #0091ff;
      --fb-accent: #0091ff;
      --fb-now-color: #ff4245;
      --fb-soft-text: #e5e5ea;
      --fb-hourline: rgba(84, 84, 88, 0.45);
      --fb-halfhour: rgba(84, 84, 88, 0.2);
      --fb-fill: 30%;
      --fb-fill-chip: 32%;
      --fb-panel: #1c1c1e;
      --fb-bar: rgba(22, 22, 24, 0.8);
      --fb-seg: rgba(118, 118, 128, 0.24);
      --fb-seg-on: #636366;
      --fb-avatar-ring: 0 0 0 2px #1c1c1e;
    }
    :host([fbstyle="clear"]) ha-card {
      border: none;
      border-radius: 22px;
      box-shadow: none;
    }
    :host([fbstyle="clear"]) .top {
      position: sticky;
      top: 0;
      z-index: 8;
      background: var(--fb-bar);
      backdrop-filter: saturate(180%) blur(20px);
      -webkit-backdrop-filter: saturate(180%) blur(20px);
      border-bottom: 0.5px solid var(--divider-color);
      padding: 14px 20px;
    }
    :host([fbstyle="clear"]) .title {
      font-weight: 700;
      letter-spacing: -0.02em;
    }
    /* the view switch as a segmented control */
    :host([fbstyle="clear"]) .switch {
      background: var(--fb-seg);
      border-radius: 9px;
      padding: 2px;
      gap: 0;
    }
    :host([fbstyle="clear"]) .switch button {
      border-radius: 7px;
      font-weight: 500;
      color: var(--primary-text-color);
      background: transparent;
    }
    :host([fbstyle="clear"]) .switch button.on {
      background: var(--fb-seg-on);
      color: var(--primary-text-color);
      font-weight: 600;
      box-shadow:
        0 3px 8px rgba(0, 0, 0, 0.12),
        0 3px 1px rgba(0, 0, 0, 0.04);
    }
    /* content on inset panels, like grouped lists */
    :host([fbstyle="clear"]) :is(.board, .tlwrap, .weekwrap, .monthwrap, .agenda) {
      background: var(--fb-panel);
      border-radius: 14px;
      margin: 0 12px 12px;
    }
    :host([fbstyle="clear"]) .focus {
      padding: 10px 12px;
    }
    :host([fbstyle="clear"]) .event,
    :host([fbstyle="clear"]) .wchip {
      border-left: 3px solid var(--pc);
      font-weight: 600;
    }
    :host([fbstyle="clear"]) :is(.pname, .nname) {
      font-weight: 600;
      letter-spacing: -0.01em;
    }

    /* Blueprint: an architect's drawing, major and minor grid, technical type */
    :host([fbstyle="blueprint"]) {
      --fb-scene-base: #123a63;
      --fb-scene:
        linear-gradient(rgba(198, 222, 255, 0.16) 1px, transparent 1px),
        linear-gradient(90deg, rgba(198, 222, 255, 0.16) 1px, transparent 1px),
        linear-gradient(rgba(198, 222, 255, 0.06) 1px, transparent 1px),
        linear-gradient(90deg, rgba(198, 222, 255, 0.06) 1px, transparent 1px);
      --fb-scene-size: 100px 100px, 100px 100px, 20px 20px, 20px 20px;
      --card-background-color: #123a63;
      --ha-card-background: #123a63;
      --primary-background-color: #0f3155;
      --secondary-background-color: rgba(255, 255, 255, 0.08);
      --primary-text-color: #eef5ff;
      --secondary-text-color: #b3cbe6;
      --divider-color: rgba(198, 222, 255, 0.28);
      --primary-color: #f6c445;
      --text-primary-color: #10233a;
      --fb-accent: #f6c445;
      --fb-now-color: #ff8a65;
      --fb-soft-text: #d5e4f6;
      --fb-hourline: rgba(198, 222, 255, 0.24);
      --fb-halfhour: rgba(198, 222, 255, 0.1);
      --fb-row-shade: rgba(255, 255, 255, 0.03);
      --fb-radius: 2px;
      --fb-radius-sm: 2px;
      --fb-fill: 14%;
      --fb-fill-chip: 18%;
      --fb-avatar-ring: 0 0 0 1.5px #eef5ff;
    }
    :host([fbstyle="blueprint"])
      :is(.title, .nowclock, .etime, .hour, .tlhours, .nuntil, .weeknav) {
      font-family: ui-monospace, "SF Mono", "Cascadia Mono", Menlo, Consolas, monospace;
      letter-spacing: 0.02em;
    }
    :host([fbstyle="blueprint"]) .title {
      text-transform: uppercase;
      letter-spacing: 0.12em;
    }
    :host([fbstyle="blueprint"]) :is(.event, .tlbar) {
      outline: 1.5px solid var(--pc, currentColor);
      outline-offset: -1.5px;
    }

    /* Aurora: soft colour clouds behind frosted surfaces */
    :host([fbstyle="aurora"]) {
      --fb-scene-base: #f3f1fb;
      --fb-scene:
        radial-gradient(at 12% 8%, #c4b5fd 0, transparent 46%),
        radial-gradient(at 88% 4%, #99f6e4 0, transparent 42%),
        radial-gradient(at 72% 92%, #fbcfe8 0, transparent 46%),
        radial-gradient(at 8% 88%, #bfdbfe 0, transparent 42%);
      --fb-scene-size: 100% 100%;
      --card-background-color: rgba(255, 255, 255, 0.62);
      --ha-card-background: rgba(255, 255, 255, 0.62);
      --primary-background-color: #f3f1fb;
      --secondary-background-color: rgba(255, 255, 255, 0.5);
      --primary-text-color: #1d1b2f;
      --secondary-text-color: #4a4566;
      --divider-color: rgba(40, 30, 90, 0.12);
      --primary-color: #6d28d9;
      --text-primary-color: #fff;
      --fb-accent: #6d28d9;
      --fb-soft-text: #34304d;
      --fb-radius: 14px;
      --fb-radius-sm: 10px;
      --fb-fill: 34%;
      --fb-fill-chip: 30%;
      --fb-event-shadow: 0 4px 14px rgba(80, 60, 160, 0.14);
      --fb-avatar-ring: 0 0 0 2px rgba(255, 255, 255, 0.9), 0 4px 10px rgba(80, 60, 160, 0.25);
    }

    /* Concrete & wood: calm materials, square edges, a wooden header */
    :host([fbstyle="concrete"]) {
      --fb-scene-base: #d9d6d0;
      --fb-scene: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .35 0 0 0 0 .34 0 0 0 0 .32 0 0 0 .5 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
      --fb-scene-size: 240px 240px;
      --card-background-color: #efede9;
      --ha-card-background: #efede9;
      --primary-background-color: #e6e3de;
      --secondary-background-color: #e3e0da;
      --primary-text-color: #24221f;
      --secondary-text-color: #5a554d;
      --divider-color: rgba(0, 0, 0, 0.12);
      --primary-color: #8a5230;
      --text-primary-color: #fff;
      --fb-accent: #8a5230;
      --fb-now-color: #b5462e;
      --fb-soft-text: #3d3934;
      --fb-radius: 0px;
      --fb-radius-sm: 0px;
      --fb-fill: 0%;
      --fb-fill-chip: 10%;
      --fb-event-shadow: 0 1px 0 rgba(0, 0, 0, 0.12), 0 2px 6px rgba(0, 0, 0, 0.06);
      --fb-avatar-ring: 0 0 0 2px #efede9;
    }
    :host([fbstyle="concrete"]) ha-card {
      font-family: "Avenir Next", "Segoe UI", "Helvetica Neue", Arial, sans-serif;
    }
    :host([fbstyle="concrete"]) .top {
      background-color: #8d5b37;
      background-image:
        url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='600' height='120'><filter id='w'><feTurbulence type='fractalNoise' baseFrequency='.004 .18' numOctaves='3' seed='7'/><feColorMatrix values='0 0 0 0 .38 0 0 0 0 .22 0 0 0 0 .1 0 0 0 .55 0'/></filter><rect width='100%' height='100%' filter='url(%23w)'/></svg>"),
        linear-gradient(180deg, #a06a42, #7e4f2e);
      background-size:
        600px 100%,
        auto;
      border-bottom: none;
    }
    :host([fbstyle="concrete"]) .top .title {
      color: #fff7ec;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      text-shadow: 0 1px 2px rgba(0, 0, 0, 0.35);
    }
    :host([fbstyle="concrete"]) .top .switch {
      background: rgba(255, 247, 236, 0.92);
    }

    /* Night: a starry sky, glowing event edges */
    :host([fbstyle="night"]) {
      --fb-scene-base: #0d1230;
      --fb-scene:
        url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='320' height='320'><circle cx='231' cy='286' r='1' fill='%23fff' opacity='0.9'/><circle cx='260' cy='300' r='0.7' fill='%23fff' opacity='0.5'/><circle cx='262' cy='243' r='1.5' fill='%23fff' opacity='0.5'/><circle cx='48' cy='228' r='0.8' fill='%23fff' opacity='0.5'/><circle cx='46' cy='275' r='1.5' fill='%23fff' opacity='0.35'/><circle cx='304' cy='202' r='1' fill='%23fff' opacity='0.5'/><circle cx='319' cy='7' r='1.2' fill='%23fff' opacity='0.35'/><circle cx='30' cy='18' r='0.7' fill='%23fff' opacity='0.5'/><circle cx='307' cy='15' r='1' fill='%23fff' opacity='0.7'/><circle cx='225' cy='302' r='0.7' fill='%23fff' opacity='0.5'/><circle cx='150' cy='255' r='0.6' fill='%23fff' opacity='0.35'/><circle cx='234' cy='142' r='1' fill='%23fff' opacity='0.35'/><circle cx='130' cy='161' r='0.7' fill='%23fff' opacity='0.7'/><circle cx='15' cy='35' r='1.2' fill='%23fff' opacity='0.35'/><circle cx='205' cy='55' r='0.8' fill='%23fff' opacity='0.9'/><circle cx='34' cy='8' r='1.5' fill='%23fff' opacity='0.35'/><circle cx='109' cy='107' r='0.6' fill='%23fff' opacity='0.9'/><circle cx='192' cy='203' r='1' fill='%23fff' opacity='0.35'/><circle cx='289' cy='101' r='1.5' fill='%23fff' opacity='0.7'/><circle cx='172' cy='44' r='0.8' fill='%23fff' opacity='0.7'/><circle cx='7' cy='209' r='0.6' fill='%23fff' opacity='0.5'/><circle cx='126' cy='51' r='0.6' fill='%23fff' opacity='0.35'/><circle cx='238' cy='249' r='0.7' fill='%23fff' opacity='0.5'/><circle cx='229' cy='260' r='0.7' fill='%23fff' opacity='0.5'/><circle cx='214' cy='196' r='0.6' fill='%23fff' opacity='0.9'/><circle cx='215' cy='108' r='0.6' fill='%23fff' opacity='0.7'/><circle cx='303' cy='155' r='0.6' fill='%23fff' opacity='0.5'/><circle cx='95' cy='201' r='1.2' fill='%23fff' opacity='0.35'/><circle cx='21' cy='74' r='0.7' fill='%23fff' opacity='0.9'/><circle cx='132' cy='4' r='1.2' fill='%23fff' opacity='0.7'/><circle cx='151' cy='197' r='0.6' fill='%23fff' opacity='0.35'/><circle cx='46' cy='106' r='1.2' fill='%23fff' opacity='0.5'/><circle cx='7' cy='307' r='0.8' fill='%23fff' opacity='0.7'/><circle cx='318' cy='232' r='0.7' fill='%23fff' opacity='0.9'/></svg>"),
        radial-gradient(ellipse at 80% 0%, rgba(139, 156, 255, 0.25), transparent 55%),
        linear-gradient(160deg, #0b1026 0%, #1b1446 100%);
      --fb-scene-size: 320px 320px, 100% 100%, 100% 100%;
      --card-background-color: rgba(20, 24, 58, 0.78);
      --ha-card-background: rgba(20, 24, 58, 0.78);
      --primary-background-color: #0d1230;
      --secondary-background-color: rgba(255, 255, 255, 0.08);
      --primary-text-color: #eceefa;
      --secondary-text-color: #aeb4d6;
      --divider-color: rgba(255, 255, 255, 0.12);
      --primary-color: #8b9cff;
      --text-primary-color: #0d1230;
      --fb-accent: #8b9cff;
      --fb-now-color: #ff8a8a;
      --fb-soft-text: #d6daf2;
      --fb-hourline: rgba(255, 255, 255, 0.1);
      --fb-halfhour: rgba(255, 255, 255, 0.04);
      --fb-fill: 24%;
      --fb-fill-chip: 26%;
      --fb-radius: 10px;
      --fb-avatar-ring: 0 0 0 2px rgba(139, 156, 255, 0.6), 0 0 12px rgba(139, 156, 255, 0.45);
    }
    :host([fbstyle="night"]) :is(.event, .tlbar) {
      box-shadow:
        0 0 0 1px color-mix(in srgb, var(--pc, #8b9cff) 55%, transparent),
        0 0 14px color-mix(in srgb, var(--pc, #8b9cff) 30%, transparent);
    }

    /* translucent surfaces: headers that stay put need body and blur */
    :host(:is([fbstyle="aurora"], [fbstyle="night"]))
      :is(
        .header-row,
        .allday-row,
        .axis,
        .axis-spacer,
        .corner,
        .tlhead,
        .tlperson,
        .tlcorner,
        .wday,
        .wphead,
        .monthhead,
        .agenda-date
      ) {
      background: color-mix(in srgb, var(--primary-background-color) 88%, transparent);
      -webkit-backdrop-filter: blur(14px);
      backdrop-filter: blur(14px);
    }

    /* High contrast: no tint, a full outline in the person's colour */
    :host([fbstyle="contrast"]) {
      --fb-fill: 0%;
      --fb-fill-chip: 0%;
      --fb-radius: 4px;
      --fb-radius-sm: 4px;
      --fb-event-size: 13px;
      --fb-time-size: 11px;
      --fb-past-opacity: 0.7;
      --fb-hourline: var(--primary-text-color, #212121);
      --fb-soft-text: var(--primary-text-color, #212121);
    }
    :host([fbstyle="contrast"]) .event,
    :host([fbstyle="contrast"]) .tlbar {
      outline: 2px solid var(--pc, currentColor);
      outline-offset: -2px;
      font-weight: 600;
    }
    :host([fbstyle="contrast"]) .nowline {
      border-top-width: 3px;
    }

    /* simple: big type and big targets for grandparents and kids */
    :host([simple]) {
      --fb-title-size: 22px;
      --fb-name-size: 17px;
      --fb-event-size: 16px;
      --fb-time-size: 13px;
      --fb-chip-size: 15px;
      --fb-avatar-size: 48px;
      --fb-event-pad: 8px 10px;
      --fb-head-pad: 10px 6px;
    }
    :host([simple]) .taskbox.check {
      width: 26px;
      height: 26px;
      line-height: 23px;
      font-size: 15px;
    }
    :host([simple]) .titem,
    :host([simple]) .listitem {
      font-size: 17px;
    }
    :host([simple]) .switch button {
      font-size: 17px;
      padding: 10px 18px;
    }

    /* one-switch compact density */
    :host([compact]) {
      --fb-title-size: 14px;
      --fb-name-size: 11.5px;
      --fb-event-size: 10.5px;
      --fb-time-size: 9px;
      --fb-chip-size: 9.5px;
      --fb-avatar-size: 26px;
      --fb-event-pad: 2px 5px;
      --fb-head-pad: 5px 4px;
      --fb-axis-width: 44px;
    }
    :host([compact]) .top,
    :host([compact]) .dayhead,
    :host([compact]) .weekhead {
      padding: 6px 10px;
    }
    :host([compact]) .tabs {
      margin: 4px 10px 0;
    }
    :host([compact]) .focus {
      padding: 5px 10px;
    }
    :host([compact]) .fchip {
      padding: 4px 8px;
    }
    /* "now / next" glance bar */
    .alerts {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      padding: 0 12px 6px;
    }
    .alert {
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 4px 9px;
      border-radius: 999px;
      font-size: var(--fb-chip-size, 10.5px);
      line-height: 1.3;
      border: 1px solid var(--divider-color);
      background: var(--secondary-background-color);
      color: var(--primary-text-color);
    }
    .alert.a-conflict {
      border-color: color-mix(in srgb, var(--error-color, #db4437) 55%, transparent);
      background: color-mix(in srgb, var(--error-color, #db4437) 12%, transparent);
    }
    .alert.a-late {
      border-color: color-mix(in srgb, var(--error-color, #db4437) 70%, transparent);
      background: color-mix(in srgb, var(--error-color, #db4437) 18%, transparent);
      font-weight: 600;
    }
    .alert.a-ride {
      border-color: color-mix(in srgb, var(--warning-color, #ffa600) 60%, transparent);
      background: color-mix(in srgb, var(--warning-color, #ffa600) 16%, transparent);
    }
    .eride {
      margin-left: 6px;
      font-weight: 600;
      white-space: nowrap;
    }
    .eride.none {
      color: var(--error-color, #db4437);
    }
    /* ---- companion app ---- */
    /* the day header cell takes the column width; the head inside fills it */
    .pcell {
      position: relative;
      display: flex;
      flex: 1 1 0;
      min-width: var(--fb-col-min, 120px);
    }
    .pcell:has(> .phead.off) {
      flex: 0 0 48px;
      min-width: 48px;
    }
    .pcell > .phead {
      flex: 1;
      min-width: 0;
    }
    .pcell > .pingbtn {
      position: absolute;
      top: 6px;
      right: 6px;
    }
    .pingbtn {
      border: none;
      background: color-mix(in srgb, var(--fb-accent, #03a9f4) 14%, transparent);
      border-radius: 999px;
      padding: 2px 7px;
      margin-left: 4px;
      font-size: 13px;
      cursor: pointer;
      line-height: 1.4;
    }
    .backdrop {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.35);
      z-index: 20;
    }
    .pingmenu {
      position: fixed;
      left: 50%;
      top: 50%;
      transform: translate(-50%, -50%);
      z-index: 21;
      display: flex;
      flex-direction: column;
      gap: 8px;
      min-width: 260px;
      max-width: calc(100vw - 32px);
      padding: 16px;
      border-radius: 16px;
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color);
      box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
    }
    .pinghead {
      display: flex;
      align-items: center;
      gap: 10px;
      font-weight: 700;
      margin-bottom: 4px;
    }
    .pingtopic,
    .pingcancel {
      text-align: left;
      border: 1px solid var(--divider-color);
      background: var(--secondary-background-color);
      color: var(--primary-text-color);
      border-radius: 12px;
      padding: 12px 14px;
      font: inherit;
      font-size: 15px;
      cursor: pointer;
    }
    button.famchip.meal {
      font-family: inherit;
      cursor: pointer;
    }
    button.famchip.meal:hover,
    button.famchip.meal:focus-visible {
      border-style: solid;
    }
    .impmenu {
      width: min(520px, calc(100vw - 32px));
      max-height: calc(100vh - 48px);
      overflow: auto;
    }
    .imptext {
      font: inherit;
      font-size: 14px;
      padding: 8px 10px;
      border-radius: 8px;
      border: 1px solid var(--divider-color);
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color);
      resize: vertical;
    }
    .impfile {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
      font-size: 14px;
    }
    .impfile input {
      font: inherit;
      font-size: 13px;
      max-width: 100%;
    }
    .impfile small {
      color: var(--secondary-text-color);
    }
    .imperr {
      color: var(--error-color, #db4437);
      font-size: 13px;
    }
    .impgo {
      text-align: center;
      font-weight: 600;
    }
    .impgo:disabled {
      opacity: 0.6;
      cursor: default;
    }
    .impfound {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .improw {
      display: grid;
      grid-template-columns: auto minmax(0, 1fr) auto;
      gap: 8px;
      align-items: center;
      padding: 6px 8px;
      border-radius: 8px;
      background: var(--secondary-background-color);
    }
    .improw input {
      width: 20px;
      height: 20px;
    }
    .impwhat {
      display: flex;
      flex-direction: column;
      font-size: 14px;
      font-weight: 600;
      min-width: 0;
    }
    .impwhat small {
      font-weight: 400;
      color: var(--secondary-text-color);
    }
    .improw select {
      font: inherit;
      font-size: 13px;
      padding: 4px;
      border-radius: 6px;
      border: 1px solid var(--divider-color);
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color);
    }
    .mealmenu {
      max-width: min(440px, calc(100vw - 32px));
    }
    .mealday,
    .meallabel {
      font-size: 13px;
      color: var(--secondary-text-color);
    }
    .meallabel {
      font-weight: 600;
      margin-top: 4px;
    }
    .mealtext {
      font-size: 14px;
      white-space: pre-line;
    }
    .mealing {
      margin: 0;
      padding-left: 20px;
      font-size: 14px;
      max-height: 40vh;
      overflow: auto;
    }
    .mealing li.have {
      color: var(--secondary-text-color);
    }
    .mealshop:disabled {
      opacity: 0.6;
      cursor: default;
    }
    .pingnote {
      font-size: 13px;
      padding: 8px 10px;
      border-radius: 10px;
      background: var(--secondary-background-color);
    }
    .pingtopic small {
      color: var(--secondary-text-color);
    }
    .pingcancel {
      text-align: center;
      background: transparent;
    }
    .toast {
      position: fixed;
      left: 50%;
      bottom: 24px;
      transform: translateX(-50%);
      z-index: 22;
      background: #222;
      color: #fff;
      padding: 10px 16px;
      border-radius: 999px;
      font-size: 14px;
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3);
    }
    .wallmsg {
      display: flex;
      align-items: center;
      gap: 10px;
      margin: 8px 16px;
      padding: 10px 12px;
      border-radius: 14px;
      background: color-mix(
        in srgb,
        var(--fb-accent, #03a9f4) 14%,
        var(--card-background-color, #fff)
      );
      border: 1px solid color-mix(in srgb, var(--fb-accent, #03a9f4) 40%, transparent);
      font-size: 16px;
    }
    .wallmsg .walltext {
      flex: 1;
      min-width: 0;
    }
    .wallmsg small {
      color: var(--fb-soft-text); /* the theme grey falls short on the tint */
      margin-left: 6px;
      font-size: 12px;
    }
    .wallicon {
      font-size: 22px;
    }
    .wallclose {
      border: none;
      background: transparent;
      color: var(--secondary-text-color);
      font-size: 16px;
      cursor: pointer;
      padding: 4px 8px;
    }
    .wallmsg.onsaver {
      position: absolute;
      left: 24px;
      right: 24px;
      top: 20px;
      margin: 0;
      font-size: 22px;
      background: rgba(0, 0, 0, 0.55);
      border-color: rgba(255, 255, 255, 0.25);
      color: #fff;
      z-index: 1;
    }
    .wallmsg.onsaver small {
      color: #ddd;
    }
    .pinboard {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      padding: 8px 16px 4px;
      align-items: flex-start;
    }
    .pinlist {
      display: contents;
    }
    .pin {
      position: relative;
      display: flex;
      align-items: flex-start;
      gap: 6px;
      max-width: 220px;
      padding: 10px 10px 10px 12px;
      background: var(--pin);
      color: #1f2937;
      border-radius: 4px;
      box-shadow: 0 3px 8px rgba(0, 0, 0, 0.15);
      transform: rotate(var(--tilt));
      font-size: 14px;
      line-height: 1.35;
    }
    .pintext {
      flex: 1;
      overflow-wrap: anywhere;
    }
    .pindone {
      border: none;
      background: rgba(0, 0, 0, 0.08);
      color: #1f2937;
      border-radius: 999px;
      width: 24px;
      height: 24px;
      flex: none;
      cursor: pointer;
    }
    .pinadd {
      border: 1.5px dashed var(--divider-color);
      background: transparent;
      color: var(--secondary-text-color);
      border-radius: 8px;
      padding: 10px 12px;
      font: inherit;
      font-size: 13px;
      cursor: pointer;
    }
    .pinform {
      display: flex;
      gap: 6px;
    }
    .pininput {
      font: inherit;
      padding: 8px 10px;
      border-radius: 8px;
      border: 1px solid var(--divider-color);
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color);
      min-width: 180px;
    }
    .pinsave {
      border: none;
      border-radius: 8px;
      padding: 8px 12px;
      background: var(--primary-color);
      color: var(--text-primary-color, #fff);
      font: inherit;
      cursor: pointer;
    }
    .tlpresence {
      position: absolute;
      left: 0;
      right: 0;
      bottom: 1px;
      height: 5px;
      pointer-events: none;
    }
    .tlpresence span {
      position: absolute;
      top: 0;
      bottom: 0;
      border-radius: 2px;
      opacity: 0.85;
    }
    .nlate {
      font-size: 14px;
      font-weight: 700;
      color: var(--error-color, #db4437);
    }
    .alert.a-gap {
      border-color: color-mix(in srgb, var(--warning-color, #ffa600) 60%, transparent);
      background: color-mix(in srgb, var(--warning-color, #ffa600) 14%, transparent);
    }
    .alert small {
      opacity: 0.7;
      margin-left: 3px;
    }
    .focus {
      display: flex;
      gap: 8px;
      overflow-x: auto;
      padding: 8px 16px;
      border-bottom: 1px solid var(--divider-color);
      scrollbar-width: thin;
    }
    .fchip {
      display: flex;
      align-items: center;
      gap: 8px;
      flex: 1 1 0;
      min-width: 160px;
      background: var(--secondary-background-color);
      border-radius: 12px;
      padding: 6px 10px;
    }
    .fchip .avatar {
      flex: 0 0 auto;
    }
    .fbody {
      display: flex;
      flex-direction: column;
      min-width: 0;
      line-height: 1.25;
    }
    .fname {
      font-size: 11px;
      color: var(--secondary-text-color);
      font-weight: 600;
    }
    /* block, not flex: on a flex container text-overflow has no effect and a
       chip too narrow for its text would be cut mid-character */
    .fnow,
    .fnext,
    .ffree {
      font-size: 12.5px;
      font-weight: 600;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .fnow small,
    .fnext small {
      margin-left: 3px;
    }
    .ffree {
      color: var(--secondary-text-color);
      font-weight: 500;
    }
    .fnow small,
    .fnext small {
      color: var(--secondary-text-color);
      font-weight: 500;
      font-variant-numeric: tabular-nums;
    }
    .fdot {
      display: inline-block;
      vertical-align: middle;
      width: 8px;
      height: 8px;
      margin-right: 4px;
      border-radius: 50%;
      flex: 0 0 8px;
      animation: fb-pulse 2s ease-out infinite;
    }
    .title {
      font-weight: 600;
      font-size: var(--fb-title-size);
    }
    .titlewrap {
      display: flex;
      align-items: center;
      gap: 6px;
      min-width: 0;
    }
    .searchbtn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 32px;
      height: 32px;
      border: none;
      border-radius: 50%;
      background: transparent;
      color: var(--secondary-text-color);
      cursor: pointer;
      flex: none;
    }
    .searchbtn:hover,
    .searchbtn.active {
      background: var(--secondary-background-color);
      color: var(--primary-text-color);
    }
    .searchbar {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 8px 16px;
      border-bottom: 1px solid var(--divider-color);
    }
    .searchbar input {
      flex: 1 1 auto;
      min-width: 0;
      font: inherit;
      font-size: 14px;
      padding: 7px 12px;
      border-radius: 999px;
      border: 1px solid var(--divider-color);
      background: var(--secondary-background-color);
      color: var(--primary-text-color);
    }
    .searchbar input::-webkit-search-cancel-button {
      display: none; /* the bar has its own close button */
    }
    .searchcount {
      flex: none;
      font-size: 12px;
      color: var(--fb-small-text);
      white-space: nowrap;
    }
    .quickpreview {
      white-space: normal;
      max-width: 45%;
      text-align: right;
    }
    .searchclose {
      flex: none;
      width: 32px;
      height: 32px;
      border: none;
      border-radius: 50%;
      background: transparent;
      color: var(--secondary-text-color);
      font-size: 20px;
      line-height: 1;
      cursor: pointer;
    }

    .switch,
    .tabs {
      display: inline-flex;
      gap: 2px;
      background: var(--secondary-background-color);
      border-radius: 9px;
      padding: 2px;
    }
    /* with many views the toggle may not fit a phone: scroll it, never the card */
    .switch {
      max-width: 100%;
      overflow-x: auto;
      scrollbar-width: none;
    }
    .switch::-webkit-scrollbar {
      display: none;
    }
    /* more tabs to the side: a soft edge says "swipe" */
    .switch.fade-r {
      mask-image: linear-gradient(to right, #000 calc(100% - 28px), transparent);
    }
    .switch.fade-l {
      mask-image: linear-gradient(to left, #000 calc(100% - 28px), transparent);
    }
    .switch.fade-l.fade-r {
      mask-image: linear-gradient(
        to right,
        transparent,
        #000 28px,
        #000 calc(100% - 28px),
        transparent
      );
    }
    .switch button {
      flex: none;
    }
    .switch button,
    .tabs button {
      border: none;
      cursor: pointer;
      background: transparent;
      color: var(--secondary-text-color);
      padding: 5px 12px;
      border-radius: 999px;
      font: inherit;
      font-size: 13px;
      transition:
        background 0.12s ease,
        color 0.12s ease;
    }
    .switch button:hover:not(.on),
    .tabs button:hover:not(.on) {
      background: var(--secondary-background-color);
      color: var(--primary-text-color);
    }
    .switch button.on,
    .tabs button.on {
      background: var(--primary-color);
      color: var(--text-primary-color, #fff);
      font-weight: 600;
      box-shadow: 0 1px 4px color-mix(in srgb, var(--primary-color) 45%, transparent);
    }
    .tabs button.today:not(.on) {
      box-shadow: inset 0 -2px 0 var(--fb-accent);
    }
    .tabs {
      margin: 8px 16px 0;
      flex-wrap: wrap;
    }
    .dayhead,
    .weekhead {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 10px 16px;
      border-bottom: 1px solid var(--divider-color);
      flex-wrap: wrap;
    }
    /* Wrapper only exists for the slim header; normally it must not affect
       layout at all, which is what display: contents buys us. */
    .pmeta {
      display: contents;
    }
    :host([slim]) .pmeta {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      min-width: 0;
    }
    :host([slim]) .phead {
      flex-direction: row;
      align-items: center;
      justify-content: center;
      gap: 7px;
      padding: 5px 6px;
    }
    :host([slim]) .pname,
    :host([slim]) .pstatus {
      text-align: left;
    }
    :host([slim]) .dayhead,
    :host([slim]) .weekhead {
      padding: 5px 12px;
    }
    :host([slim]) .tabs {
      margin: 0;
    }
    .dayname {
      font-weight: 700;
      font-size: 15.5px;
      display: inline-flex;
      align-items: center;
    }
    .weeknav {
      display: inline-flex;
      align-items: center;
      gap: 4px;
    }
    .nav,
    .nav-now {
      border: none;
      background: var(--secondary-background-color);
      color: var(--primary-text-color);
      border-radius: 7px;
      cursor: pointer;
      font: inherit;
      font-size: 13px;
      padding: 5px 10px;
    }
    .nav {
      font-size: 16px;
      line-height: 1;
      padding: 4px 9px;
    }
    .nav-now {
      font-weight: 600;
      font-variant-numeric: tabular-nums;
    }
    .banner {
      margin: 8px 16px 0;
      padding: 8px 12px;
      border-radius: 8px;
      font-size: 12.5px;
      color: var(--text-primary-color, #fff);
      background: var(--error-color, #ff5252);
    }
    .spinner {
      display: inline-block;
      width: 12px;
      height: 12px;
      margin-left: 8px;
      vertical-align: middle;
      border: 2px solid var(--divider-color);
      border-top-color: var(--primary-color);
      border-radius: 50%;
      animation: fb-spin 0.7s linear infinite;
    }
    @keyframes fb-spin {
      to {
        transform: rotate(360deg);
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .spinner {
        animation-duration: 2s;
      }
    }
    .empty {
      position: absolute;
      top: 0;
      left: var(--fb-axis-width, 56px);
      right: 0;
      bottom: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--secondary-text-color);
      font-size: 13px;
      pointer-events: none;
    }
    .board {
      max-height: var(--fb-board-max-height, 58vh);
      overflow: auto;
      margin-top: 8px;
    }
    /* keep header, all-day and body columns pixel-aligned: borders must not
       change box width, or the vertical dividers break between the rows. */
    .axis-spacer,
    .phead,
    .axis,
    .col,
    .allday-cell,
    .allday-label {
      box-sizing: border-box;
    }
    .header-row {
      display: flex;
      position: sticky;
      top: 0;
      z-index: 5;
      background: var(--card-background-color, var(--ha-card-background));
      border-bottom: 1px solid var(--divider-color);
    }
    .axis-spacer {
      width: var(--fb-axis-width, 56px);
      flex: 0 0 var(--fb-axis-width, 56px);
      position: sticky;
      left: 0;
      background: inherit;
    }
    .phead {
      flex: 1 1 0;
      min-width: var(--fb-col-min, 120px);
      padding: var(--fb-head-pad, 10px 6px);
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 4px;
      border-left: 1px solid var(--divider-color);
      position: relative;
    }
    .taskchip {
      display: flex;
      align-items: center;
      gap: 5px;
      margin-bottom: 3px;
      padding: 2px 6px;
      border-radius: var(--fb-radius-sm, 5px);
      font-size: var(--fb-chip-size, 10.5px);
      line-height: 1.35;
      cursor: pointer;
      border: 1px dashed var(--divider-color);
      color: var(--primary-text-color);
      background: var(--secondary-background-color);
    }
    .taskchip.overdue {
      border-style: solid;
      border-color: color-mix(in srgb, var(--warning-color, #ffa600) 65%, transparent);
      background: color-mix(in srgb, var(--warning-color, #ffa600) 14%, transparent);
    }
    .taskchip .taskbox {
      flex: 0 0 auto;
      width: 12px;
      height: 12px;
      border-radius: 3px;
      border: 1px solid var(--divider-color);
      font-size: 9px;
      line-height: 11px;
      text-align: center;
      opacity: 0.75;
    }
    .taskchip.overdue .taskbox {
      border-color: var(--warning-color, #ffa600);
      color: var(--warning-color, #ffa600);
      font-weight: 700;
      opacity: 1;
    }
    .taskchip .tasktime {
      flex: 0 0 auto;
      margin-left: auto;
      opacity: 0.7;
      font-variant-numeric: tabular-nums;
    }
    .taskchip .tasktext {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    /* task_check: a real box to tap, big enough for a finger on the wall */
    .taskchip.checkable {
      cursor: default;
      padding: 0 6px 0 0;
    }
    .taskopen {
      all: unset;
      display: flex;
      align-items: center;
      gap: 5px;
      flex: 1 1 auto;
      min-width: 0;
      min-height: 26px;
      cursor: pointer;
    }
    .taskopen:focus-visible,
    .taskbox.check:focus-visible,
    .toastbtn:focus-visible {
      outline: 2px solid var(--fb-accent, var(--primary-color));
      outline-offset: 1px;
    }
    .taskbox.check {
      all: unset;
      box-sizing: border-box;
      flex: 0 0 auto;
      width: 18px;
      height: 18px;
      margin: 4px 2px 4px 5px;
      border-radius: 4px;
      border: 1.5px solid currentColor;
      font-size: 11px;
      font-weight: 700;
      line-height: 15px;
      text-align: center;
      cursor: pointer;
      opacity: 0.8;
      background: var(--card-background-color, #fff);
    }
    .taskbox.check:hover {
      opacity: 1;
      background: color-mix(in srgb, currentColor 12%, transparent);
    }
    .taskchip.overdue .taskbox.check,
    .agenda-row.overdue .taskbox.check {
      border-color: var(--warning-color, #ffa600);
      color: var(--warning-color, #ffa600);
      opacity: 1;
    }
    .agenda-row.checkable .agenda-title {
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .agenda-row.checkable .taskbox.check {
      margin: 0;
      width: 22px;
      height: 22px;
      line-height: 19px;
    }
    .agenda-row.checkable .taskopen {
      display: inline;
      min-height: 0;
    }
    .tasksview {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 12px;
      padding: 12px;
    }
    .tasksview.empty {
      display: block;
      color: var(--fb-small-text, var(--secondary-text-color));
      text-align: center;
      padding: 32px 16px;
    }
    .tcol {
      display: flex;
      flex-direction: column;
      gap: 6px;
      min-width: 0;
      padding: 10px;
      border-radius: var(--fb-radius, 10px);
      border-top: 4px solid var(--pc);
      background: var(--secondary-background-color);
    }
    .thead {
      display: flex;
      align-items: center;
      gap: 8px;
      font-weight: 600;
    }
    .tname {
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .tcount {
      margin-left: auto;
      font-size: 12px;
      font-weight: 500;
      color: var(--fb-small-text, var(--secondary-text-color));
      white-space: nowrap;
    }
    .tgroup {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .tglabel {
      font-size: 12px;
      font-weight: 600;
      color: var(--fb-small-text, var(--secondary-text-color));
      margin-top: 4px;
    }
    .tgroup.late .tglabel {
      color: var(--primary-text-color);
    }
    .titem {
      display: flex;
      align-items: center;
      gap: 4px;
      padding-right: 8px;
      border-radius: var(--fb-radius-sm, 6px);
      background: var(--card-background-color, #fff);
      font-size: 14px;
      color: var(--pc);
    }
    .titem.overdue {
      box-shadow: inset 0 0 0 1px var(--warning-color, #ffa600);
    }
    .titem .taskopen {
      color: var(--primary-text-color);
      min-height: 36px;
    }
    .titem .tasktext {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      min-width: 0;
    }
    .titem .tasktime {
      margin-left: auto;
      font-size: 12px;
      color: var(--fb-small-text, var(--secondary-text-color));
      white-space: nowrap;
    }
    .titem .taskbox.check {
      width: 22px;
      height: 22px;
      line-height: 19px;
      margin: 6px 4px 6px 8px;
    }
    .tdone {
      font-size: 13px;
      color: var(--fb-small-text, var(--secondary-text-color));
      padding: 6px 0;
    }
    .lists {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
      gap: 10px;
      padding: 10px 12px 12px;
      border-top: 1px solid var(--divider-color);
    }
    .list {
      border: 1px solid var(--divider-color);
      border-radius: var(--fb-radius, 10px);
      padding: 8px 10px;
      display: flex;
      flex-direction: column;
      gap: 4px;
      min-width: 0;
    }
    .listhead {
      display: flex;
      align-items: baseline;
      gap: 6px;
      font-weight: 600;
      font-size: 14px;
    }
    .listcount {
      margin-left: auto;
      font-weight: 500;
      font-size: 12px;
      color: var(--secondary-text-color);
    }
    .listitem {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 14px;
      min-height: 28px;
    }
    .listitem .taskbox.check {
      margin: 0;
      width: 20px;
      height: 20px;
      line-height: 17px;
    }
    .listtext {
      min-width: 0;
      overflow-wrap: anywhere;
    }
    .listform input {
      width: 100%;
      box-sizing: border-box;
      font: inherit;
      font-size: 13px;
      padding: 5px 8px;
      border-radius: var(--fb-radius-sm, 5px);
      border: 1px dashed var(--divider-color);
      background: transparent;
      color: var(--primary-text-color);
    }
    .taskadd {
      all: unset;
      box-sizing: border-box;
      display: block;
      width: 100%;
      margin-bottom: 3px;
      padding: 3px 8px;
      border-radius: var(--fb-radius-sm, 5px);
      border: 1px dashed var(--divider-color);
      font-size: var(--fb-chip-size, 10.5px);
      color: var(--secondary-text-color);
      cursor: pointer;
    }
    .taskadd:hover,
    .taskadd:focus-visible {
      color: var(--primary-text-color);
      border-color: var(--secondary-text-color);
    }
    .taskform {
      display: flex;
      gap: 4px;
      margin-bottom: 3px;
    }
    .taskform input {
      flex: 1 1 auto;
      min-width: 0;
      font: inherit;
      font-size: 13px;
      padding: 4px 6px;
      border-radius: var(--fb-radius-sm, 5px);
      border: 1px solid var(--divider-color);
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color);
    }
    .taskform button {
      border: none;
      border-radius: var(--fb-radius-sm, 5px);
      padding: 4px 8px;
      background: var(--primary-color);
      color: var(--text-primary-color, #fff);
      font: inherit;
      font-size: 12px;
      cursor: pointer;
    }
    .overdue-pill {
      flex: 0 0 auto;
      padding: 2px 10px;
      border-radius: 999px;
      font-size: 12.5px;
      font-weight: 600;
      white-space: nowrap;
      color: var(--primary-text-color);
      background: color-mix(in srgb, var(--warning-color, #ffa600) 22%, transparent);
      border: 1px solid color-mix(in srgb, var(--warning-color, #ffa600) 60%, transparent);
    }
    .toastbtn {
      all: unset;
      margin-left: 12px;
      font-weight: 700;
      text-decoration: underline;
      cursor: pointer;
    }
    /* Sticks right below the person header: the board scrolls to the current
       time on load, and an all-day row inside the scroller would be gone
       before anyone saw it. The offset is the measured header height. */
    .allday-row {
      display: flex;
      position: sticky;
      top: var(--fb-head-h, 0px);
      z-index: 4;
      border-bottom: 1px solid var(--divider-color);
      background: var(--card-background-color, var(--ha-card-background));
    }
    .allday-label {
      font-size: 10px;
      color: var(--secondary-text-color);
      display: flex;
      align-items: center;
      justify-content: flex-end;
      padding-right: 8px;
    }
    .allday-cell {
      flex: 1 1 0;
      min-width: var(--fb-col-min, 120px);
      border-left: 1px solid var(--divider-color);
      padding: 4px;
      display: flex;
      flex-direction: column;
      gap: 3px;
    }
    .adchip {
      border-radius: var(--fb-radius-sm);
      padding: 2px 6px;
      font-size: var(--fb-chip-size);
      font-weight: 600;
      cursor: pointer;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .avatar {
      width: var(--fb-avatar-size);
      height: var(--fb-avatar-size);
      border-radius: 50%;
      background-size: cover;
      background-position: center;
    }
    .avatar.initials {
      display: flex;
      align-items: center;
      justify-content: center;
      color: #11181f;
      font-weight: 700;
      font-size: 13px;
    }
    .pname {
      font-weight: 600;
      font-size: var(--fb-name-size);
    }
    .pstatus {
      font-size: 10.5px;
      color: var(--secondary-text-color);
    }
    .body {
      display: flex;
      position: relative;
    }
    .axis {
      width: var(--fb-axis-width, 56px);
      flex: 0 0 var(--fb-axis-width, 56px);
      position: sticky;
      left: 0;
      background: var(--card-background-color, var(--ha-card-background));
      z-index: 4;
      border-right: 1px solid var(--divider-color);
    }
    .hour {
      position: absolute;
      right: 8px;
      transform: translateY(-50%);
      font-size: 11px;
      color: var(--secondary-text-color);
      font-variant-numeric: tabular-nums;
    }
    /* first hour label would be clipped by the header above */
    .hour:first-child {
      transform: none;
      margin-top: 1px;
    }
    .col {
      flex: 1 1 0;
      min-width: var(--fb-col-min, 120px);
      position: relative;
      border-left: 1px solid var(--divider-color);
    }
    .col.creatable {
      cursor: copy;
    }
    .event {
      position: absolute;
      border-radius: var(--fb-radius);
      padding: var(--fb-event-pad, 4px 7px);
      overflow: hidden;
      display: flex;
      flex-direction: column;
      gap: 2px;
      box-sizing: border-box;
      cursor: pointer;
      z-index: 2;
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08);
      transition:
        box-shadow 0.12s ease,
        transform 0.12s ease;
    }
    .event:hover {
      box-shadow: 0 3px 10px rgba(0, 0, 0, 0.18);
      transform: translateY(-1px);
      z-index: 4;
    }
    /* long "background" events (OGS, Freispiel …): faint full-width band behind
       the normal event blocks so short lessons keep the full column width. */
    .band {
      position: absolute;
      left: 2px;
      right: 2px;
      border-radius: var(--fb-radius);
      padding: 3px 7px;
      overflow: hidden;
      box-sizing: border-box;
      cursor: pointer;
      z-index: 1;
      display: flex;
      justify-content: flex-end; /* keep label clear of left-aligned event blocks */
      align-items: flex-start;
    }
    .band .etitle {
      max-width: 90%;
      font-weight: 600;
      font-size: 10px;
      color: var(--primary-text-color);
      border-radius: 999px;
      padding: 1px 8px;
    }
    .cicon {
      --mdc-icon-size: 13px;
      width: 13px;
      height: 13px;
      vertical-align: -2px;
      margin-right: 3px;
      opacity: 0.85;
    }
    .event.draggable {
      touch-action: none;
      cursor: grab;
    }
    .event.dragging {
      cursor: grabbing;
      z-index: 20;
      box-shadow: 0 6px 18px rgba(0, 0, 0, 0.28);
      opacity: 0.94;
      transition: none;
    }
    /* resize grabber at the bottom edge */
    .rz {
      position: absolute;
      left: 0;
      right: 0;
      bottom: 0;
      height: 9px;
      cursor: ns-resize;
      touch-action: none;
    }
    .rz::after {
      content: "";
      position: absolute;
      left: 50%;
      bottom: 2px;
      width: 20px;
      height: 3px;
      transform: translateX(-50%);
      border-radius: 2px;
      background: currentColor;
      opacity: 0;
      transition: opacity 0.12s ease;
    }
    .event.draggable:hover .rz::after {
      opacity: 0.4;
    }
    .event.tentative {
      opacity: 0.72;
      border-style: dashed;
      background-image: repeating-linear-gradient(
        135deg,
        transparent 0 6px,
        rgba(255, 255, 255, 0.06) 6px 12px
      );
    }
    .event.overflow {
      background: var(--secondary-background-color);
      border: 1px dashed var(--divider-color);
      align-items: center;
      justify-content: center;
      color: var(--secondary-text-color);
      z-index: 6;
    }
    .event.overflow .etitle {
      font-weight: 700;
    }
    /* very short events (breaks etc.): thin single-line strip drawn on top so
       neighbours' min-height can't cover them */
    .event.slim {
      z-index: 3;
      flex-direction: row;
      align-items: center;
      gap: 4px;
      padding: 0 5px;
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
    }
    .event.slim .etitle {
      font-size: calc(var(--fb-event-size) - 1.5px);
      font-weight: 600;
    }
    .event.slim .etime,
    .event.slim .eprog {
      display: none;
    }
    .phead {
      cursor: pointer;
    }
    .phead.off,
    .col.off,
    .allday-cell.off {
      flex: 0 0 48px;
      min-width: 48px;
    }
    .phead.off .avatar,
    .wphead.off .avatar,
    .tlrow.off .avatar {
      opacity: 0.35;
      filter: grayscale(0.8);
    }
    .wphead {
      cursor: pointer;
    }
    .wphead.off span {
      opacity: 0.4;
    }
    .tlperson {
      cursor: pointer;
    }
    .tlrow.off .pname,
    .tlrow.off .pstatus {
      opacity: 0.4;
    }
    .pbadges {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 3px;
      margin-top: 2px;
    }
    .pbadge {
      display: inline-flex;
      align-items: center;
      gap: 2px;
      font-size: 10px;
      font-weight: 600;
      color: var(--secondary-text-color);
      background: var(--secondary-background-color);
      border-radius: 999px;
      padding: 1px 7px;
      cursor: pointer;
      white-space: nowrap;
    }
    .pbadge ha-icon {
      --mdc-icon-size: 12px;
      width: 12px;
      height: 12px;
      display: inline-flex;
      align-items: center;
    }
    @media (pointer: coarse) {
      .switch button,
      .tabs button {
        padding: 8px 14px;
      }
      /* fingers: small boxes keep their look but take a bigger touch area */
      .taskbox.check,
      .pindone,
      .weeknav .nav,
      .pfchip,
      .pinfold {
        position: relative;
      }
      .taskbox.check::after,
      .pindone::after,
      .weeknav .nav::after {
        content: "";
        position: absolute;
        inset: -10px;
      }
      .weeknav .nav {
        min-width: 36px;
        min-height: 36px;
      }
      .pindone {
        width: 30px;
        height: 30px;
      }
      .listitem {
        min-height: 40px;
      }
    }
    /* new event: who else it goes to */
    .dlg-also {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 6px;
      margin: -2px 0 10px;
    }
    .dlg-also-l {
      font-size: 12.5px;
      color: var(--secondary-text-color);
      margin-right: 2px;
    }
    /* person filter: who this device shows */
    .pfilter {
      display: flex;
      gap: 6px;
      padding: 6px 16px 2px;
      overflow-x: auto;
      scrollbar-width: none;
    }
    .pfilter::-webkit-scrollbar {
      display: none;
    }
    .pfall,
    .pfchip {
      position: relative;
      flex: none;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      min-height: 36px;
      padding: 3px 12px 3px 4px;
      border-radius: 999px;
      border: 1.5px solid var(--divider-color);
      background: transparent;
      color: var(--primary-text-color);
      font: inherit;
      font-size: 13px;
      cursor: pointer;
    }
    .pfall {
      padding: 3px 14px;
    }
    .pfchip .avatar {
      width: 28px;
      height: 28px;
      font-size: 11px;
    }
    .pfall.on,
    .pfchip.on {
      border-color: var(--fb-accent, var(--primary-color));
      background: color-mix(in srgb, var(--fb-accent, var(--primary-color)) 14%, transparent);
      font-weight: 600;
    }
    /* phones: avatars alone, so everyone fits in one row */
    @media (max-width: 600px) {
      .pfchip {
        padding: 3px;
      }
      /* the name stays for screen readers, only the eye skips it */
      .pfchip .pfname {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip-path: inset(50%);
        white-space: nowrap;
      }
    }
    .pinboard.folded {
      padding-top: 4px;
      padding-bottom: 4px;
    }
    .pinfold {
      border: 1.5px solid var(--divider-color);
      background: transparent;
      color: var(--primary-text-color);
      border-radius: 999px;
      min-height: 36px;
      padding: 4px 14px;
      font: inherit;
      font-size: 13px;
      cursor: pointer;
    }
    /* phones: tighter columns, smaller chrome, everything still scrollable */
    @media (max-width: 600px) {
      .focus {
        flex-wrap: wrap;
        overflow-x: visible;
      }
      .fchip {
        min-width: 140px;
      }
      :host {
        --fb-col-min: 96px;
        --fb-avatar-size: 28px;
        --fb-axis-width: 42px;
        --fb-title-size: 14px;
        --fb-name-size: 11.5px;
        --fb-event-size: 10.5px;
        --fb-chip-size: 10px;
      }
      .top {
        flex-wrap: wrap;
        gap: 6px;
      }
      .switch button {
        padding: 5px 9px;
      }
      .phead {
        padding: 6px 4px;
        gap: 2px;
      }
      .hour {
        font-size: 9.5px;
        right: 4px;
      }
      .weeknav {
        gap: 4px;
      }
      .band .etitle {
        font-size: 9px;
        padding: 1px 6px;
      }
      .pbadge {
        font-size: 9px;
        padding: 1px 5px;
      }
    }
    .wchip,
    .adchip,
    .mchip {
      transition: box-shadow 0.12s ease;
    }
    .wchip:hover,
    .adchip:hover,
    .mchip:hover {
      box-shadow: 0 1px 4px rgba(0, 0, 0, 0.15);
    }
    .agenda-row {
      transition: background 0.12s ease;
    }
    .agenda-row.task .agenda-title {
      font-weight: 600;
    }
    .agenda-row.task.overdue .agenda-title {
      color: var(--warning-color, #ffa600);
    }
    .agenda-row:hover {
      background: var(--secondary-background-color);
    }
    .wchip.tentative,
    .mchip.tentative,
    .adchip.tentative {
      opacity: 0.72;
      border-style: dashed;
    }
    .agenda-row.tentative .agenda-bar {
      opacity: 0.55;
    }
    .agenda-row.tentative .agenda-title {
      font-style: italic;
    }
    .etitle {
      font-size: var(--fb-event-size);
      font-weight: 600;
      line-height: 1.3;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .etime {
      font-size: var(--fb-time-size);
      color: var(--fb-soft-text);
      font-variant-numeric: tabular-nums;
    }
    .nowline {
      position: absolute;
      left: var(--fb-axis-width, 56px);
      right: 0;
      border-top: 2px solid var(--fb-now-color);
      z-index: 7;
      pointer-events: none;
    }
    .nowline::after {
      content: "";
      position: absolute;
      left: -3px;
      top: -5px;
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: var(--fb-now-color);
      animation: fb-pulse 2s ease-out infinite;
    }
    @keyframes fb-pulse {
      0%,
      100% {
        box-shadow: 0 0 0 0 color-mix(in srgb, var(--fb-now-color) 40%, transparent);
      }
      50% {
        box-shadow: 0 0 0 7px transparent;
      }
    }
    @keyframes fb-fade {
      from {
        opacity: 0;
        transform: translateY(4px);
      }
      to {
        opacity: 1;
        transform: none;
      }
    }
    .board,
    .weekwrap,
    .agenda,
    .monthgrid {
      animation: fb-fade 0.18s ease;
    }
    .board::-webkit-scrollbar,
    .weekwrap::-webkit-scrollbar,
    .agenda::-webkit-scrollbar {
      width: 8px;
      height: 8px;
    }
    .board::-webkit-scrollbar-thumb,
    .weekwrap::-webkit-scrollbar-thumb,
    .agenda::-webkit-scrollbar-thumb {
      background: var(--divider-color);
      border-radius: 8px;
    }
    @media (prefers-reduced-motion: reduce) {
      .board,
      .weekwrap,
      .agenda,
      .monthgrid,
      .nowline::after,
      .event {
        animation: none !important;
        transition: none !important;
      }
    }
    .nowline span {
      /* start at the axis' left edge, whatever its width; a long 12-hour label
         ("10:20 AM") may reach over the line, so it sits above the dot */
      position: absolute;
      left: calc(2px - var(--fb-axis-width, 56px));
      z-index: 1;
      white-space: nowrap;
      top: -8px;
      font-size: 10px;
      font-weight: 600;
      color: var(--text-primary-color, #fff);
      background: var(--fb-now-color);
      padding: 1px 5px;
      border-radius: 5px;
      font-variant-numeric: tabular-nums;
    }
    /* timeline (horizontal) */
    .tlwrap {
      overflow: auto;
      max-height: var(--fb-board-max-height, 58vh);
      margin-top: 8px;
      animation: fb-fade 0.18s ease;
    }
    .tlgrid {
      position: relative;
    }
    .tlhead {
      display: flex;
      position: sticky;
      top: 0;
      z-index: 5;
      background: var(--card-background-color, var(--ha-card-background));
      border-bottom: 1px solid var(--divider-color);
      height: 26px;
    }
    .tlcorner {
      width: var(--fb-tl-label, 150px);
      flex: 0 0 var(--fb-tl-label, 150px);
      position: sticky;
      left: 0;
      background: inherit;
      z-index: 2;
    }
    .tlhours {
      position: relative;
    }
    .tlhour {
      position: absolute;
      top: 5px;
      transform: translateX(-50%);
      font-size: 10.5px;
      color: var(--secondary-text-color);
      font-variant-numeric: tabular-nums;
    }
    /* the outer labels would be half cut off by the scroll box: pull the first
       one inside the grid and hang the last one to the left of its line */
    .tlhour:first-child {
      transform: none;
    }
    .tlhour:last-child {
      transform: translateX(-100%);
    }
    .tlrow {
      display: flex;
      border-bottom: 1px solid var(--divider-color);
    }
    .tlperson {
      width: var(--fb-tl-label, 150px);
      flex: 0 0 var(--fb-tl-label, 150px);
      position: sticky;
      left: 0;
      z-index: 4;
      background: var(--card-background-color, var(--ha-card-background));
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 6px 8px;
      box-sizing: border-box;
      border-right: 1px solid var(--divider-color);
    }
    .tlperson .pname {
      font-size: 12.5px;
    }
    .tlcanvas {
      position: relative;
      flex: 0 0 auto;
    }
    .tlcanvas.creatable {
      cursor: copy;
    }
    .tlbar {
      position: absolute;
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 0 7px;
      border-radius: var(--fb-radius);
      overflow: hidden;
      box-sizing: border-box;
      cursor: pointer;
      white-space: nowrap;
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08);
      transition:
        box-shadow 0.12s ease,
        transform 0.12s ease;
    }
    .tlbar.draggable {
      cursor: grab;
      touch-action: pan-y;
    }
    .tlbar.dragging {
      cursor: grabbing;
      z-index: 20;
      box-shadow: 0 6px 18px rgba(0, 0, 0, 0.28);
      opacity: 0.94;
      transition: none;
    }
    /* resize grabber on the right edge (timeline runs horizontally) */
    .rzx {
      position: absolute;
      top: 0;
      bottom: 0;
      right: 0;
      width: 9px;
      cursor: ew-resize;
      touch-action: none;
    }
    .rzx::after {
      content: "";
      position: absolute;
      top: 50%;
      right: 3px;
      transform: translateY(-50%);
      height: 12px;
      width: 2px;
      border-radius: 1px;
      background: currentColor;
      opacity: 0;
      transition: opacity 0.12s ease;
    }
    .tlbar:hover .rzx::after {
      opacity: 0.45;
    }
    .tlbar:hover {
      box-shadow: 0 3px 10px rgba(0, 0, 0, 0.18);
      transform: translateY(-1px);
      z-index: 3;
    }
    .tlbar.tentative {
      opacity: 0.72;
      border-style: dashed;
    }
    .tlbar .etime {
      flex: 0 0 auto;
    }
    .tlnow {
      position: absolute;
      top: 0;
      bottom: 0;
      border-left: 2px solid var(--fb-now-color);
      z-index: 6;
      pointer-events: none;
    }
    .tlnow span {
      position: absolute;
      top: 2px;
      left: -1px;
      transform: translateX(-50%);
      white-space: nowrap; /* "10:20 AM" broke onto two lines */
      font-size: 10px;
      font-weight: 600;
      color: var(--text-primary-color, #fff);
      background: var(--fb-now-color);
      padding: 1px 5px;
      border-radius: 5px;
      font-variant-numeric: tabular-nums;
    }
    /* agenda */
    .agenda {
      max-height: var(--fb-agenda-max-height, 60vh);
      overflow: auto;
      padding: 4px 0 8px;
    }
    .agenda-empty {
      padding: 28px 16px;
      text-align: center;
      color: var(--secondary-text-color);
      font-size: 13px;
    }
    .agenda-day {
      padding: 0 12px;
    }
    .agenda-date {
      position: sticky;
      top: 0;
      z-index: 2;
      background: var(--card-background-color, var(--ha-card-background));
      font-weight: 600;
      font-size: 13px;
      padding: 8px 4px 4px;
      border-bottom: 1px solid var(--divider-color);
    }
    .agenda-date.today {
      color: color-mix(in srgb, var(--fb-accent) 60%, var(--primary-text-color));
    }
    .agenda-row {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 8px 4px;
      cursor: pointer;
      border-bottom: 1px solid var(--divider-color);
    }
    .agenda-row:hover {
      background: var(--secondary-background-color);
    }
    .agenda-time {
      flex: 0 0 auto;
      min-width: 92px;
      white-space: nowrap;
      font-size: 12px;
      color: var(--fb-small-text);
      font-variant-numeric: tabular-nums;
    }
    .agenda-bar {
      flex: 0 0 4px;
      align-self: stretch;
      border-radius: 2px;
    }
    .agenda-main {
      display: flex;
      flex-direction: column;
      min-width: 0;
    }
    .agenda-title {
      font-size: 13.5px;
      font-weight: 600;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .agenda-meta {
      font-size: 11px;
      color: var(--fb-small-text);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    /* month */
    .monthwrap {
      overflow: auto;
      max-height: var(--fb-month-max-height, 62vh);
      padding: 0 8px 8px;
    }
    .monthhead {
      display: grid;
      grid-template-columns: repeat(7, 1fr);
      position: sticky;
      top: 0;
      z-index: 2;
      background: var(--card-background-color, var(--ha-card-background));
    }
    .mhcell {
      text-align: center;
      font-size: 11px;
      font-weight: 600;
      color: var(--secondary-text-color);
      padding: 6px 0;
      border-bottom: 1px solid var(--divider-color);
    }
    .monthgrid {
      display: grid;
      grid-template-columns: repeat(7, 1fr);
      grid-auto-rows: minmax(64px, 1fr);
    }
    .mcell {
      border-right: 1px solid var(--divider-color);
      border-bottom: 1px solid var(--divider-color);
      padding: 3px;
      cursor: pointer;
      overflow: hidden;
      box-sizing: border-box;
    }
    .mcell:nth-child(7n) {
      border-right: none;
    }
    .mcell.out {
      background: color-mix(in srgb, var(--secondary-text-color, #888) 4%, transparent);
    }
    .mcell.out .mdate {
      opacity: 0.45;
    }
    .mcell:hover {
      background: var(--secondary-background-color);
    }
    .mcell.today {
      background: color-mix(in srgb, var(--fb-accent) 7%, transparent);
      box-shadow: inset 0 0 0 1.5px var(--fb-accent);
    }
    .mcell.wkend:not(.today) {
      background: color-mix(in srgb, var(--secondary-text-color, #888) 3.5%, transparent);
    }
    .mdate {
      font-size: 12px;
      font-weight: 600;
      width: 22px;
      height: 22px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-variant-numeric: tabular-nums;
    }
    .mdate.today {
      background: var(--fb-accent);
      color: var(--text-primary-color, #fff);
      border-radius: 50%;
    }
    .mchips {
      display: flex;
      flex-direction: column;
      gap: 2px;
      margin-top: 2px;
    }
    .mchip {
      font-size: 10px;
      font-weight: 600;
      padding: 1px 4px;
      border-radius: 3px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .mmore {
      font-size: 9.5px;
      color: var(--secondary-text-color);
      padding-left: 4px;
    }
    /* text only for screen readers (the visible text stays part of the name) */
    .sr {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip: rect(0 0 0 0);
      clip-path: inset(50%);
      white-space: nowrap;
    }
    /* containing block for .sr (the week's .wday already is one: sticky) */
    .mcell {
      position: relative;
    }

    /* shared family calendars: holidays, bin collection … above the people */
    .famband {
      display: flex;
      flex-wrap: wrap;
      gap: 4px 6px;
      padding: 6px 16px;
      border-bottom: 1px solid var(--divider-color);
    }
    .now .famband,
    .agenda .famband {
      padding: 0 0 8px;
      border-bottom: none;
    }
    .agenda .famband {
      padding-top: 6px;
    }
    .famchip {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      max-width: 100%;
      min-width: 0;
      font-size: 12px;
      font-weight: 600;
      line-height: 1.3;
      padding: 2px 8px;
      border-radius: 999px;
      border: 1px dashed var(--fc);
      background: color-mix(in srgb, var(--fc) 10%, var(--card-background-color, #fff));
      color: var(--primary-text-color);
    }
    .famchip ha-icon {
      --mdc-icon-size: 14px;
      color: var(--fc);
      flex: none;
    }
    .famchip b {
      font-weight: 700;
      font-variant-numeric: tabular-nums;
    }
    .famtext {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      min-width: 0;
    }
    .wday .famchip,
    .mchips .famchip {
      font-size: 10px;
      padding: 1px 6px;
      align-self: stretch;
    }
    /* the week's day column is narrow: let a title take two lines there */
    .wday .famchip {
      border-radius: 8px;
      flex-wrap: wrap;
      row-gap: 0;
    }
    .wday .famtext {
      white-space: normal;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow-wrap: break-word;
      hyphens: auto;
    }
    .wday:has(.famchip) {
      flex-direction: column;
      align-items: flex-start;
      justify-content: center;
      gap: 3px;
    }

    /* night screen: dark, dimmed, calm - for the hours nobody looks closely.
       Colours set outright (no opacity), so it stays dark on any theme and
       any page behind the card. */
    ha-card.saver {
      display: block;
      position: relative;
      overflow: hidden;
      height: 100%;
      min-height: 60vh;
      background: #000;
      cursor: pointer;
    }
    .saverbg {
      position: absolute;
      inset: -40px;
      background-size: cover;
      background-position: center;
      filter: blur(28px) brightness(0.55);
    }
    .saverimg {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: contain;
      animation: saverin 1.2s ease;
    }
    @keyframes saverin {
      from {
        opacity: 0;
      }
      to {
        opacity: 1;
      }
    }
    .saverclock {
      position: absolute;
      left: 24px;
      bottom: 20px;
      display: flex;
      flex-direction: column;
      color: #fff;
      text-shadow: 0 2px 12px rgba(0, 0, 0, 0.7);
    }
    .savertime {
      font-size: 64px;
      font-weight: 700;
      line-height: 1;
      font-variant-numeric: tabular-nums;
    }
    .saverdate {
      font-size: 20px;
      margin-top: 6px;
    }
    @media (prefers-reduced-motion: reduce) {
      .saverimg {
        animation: none;
      }
    }
    :host([night]) ha-card {
      --ha-card-background: #000;
      --card-background-color: #000;
      --primary-text-color: #a3a3a3;
      --secondary-text-color: #747474;
      --divider-color: #1c1c1c;
      --secondary-background-color: #111;
      /* derived from the day's text colour on :host - redo it for the night */
      --fb-soft-text: #8c8c8c;
      display: block;
      background: #000;
      color: var(--primary-text-color);
    }
    :host([night]) .now {
      padding-top: 24px;
    }
    :host([night]) .nowclock {
      font-size: clamp(56px, 14vw, 120px);
      font-weight: 300;
      letter-spacing: -0.02em;
    }
    :host([night]) .nrow {
      background: #0b0b0b;
      border-left-color: color-mix(in srgb, var(--pc) 45%, #000);
    }
    :host([night]) .famchip,
    :host([night]) .cdchip {
      background: #111;
      border-color: #2a2a2a;
    }
    :host([night]) .avatar,
    :host([night]) .nprog,
    :host([night]) .ndot {
      filter: grayscale(0.5) brightness(0.6);
    }

    /* countdowns in the now view: "🏖️ Holiday · in 12 days" */
    .cdband {
      display: flex;
      flex-wrap: wrap;
      gap: 6px 8px;
      margin: -2px 0 12px;
    }
    .cdchip {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      max-width: 100%;
      min-width: 0;
      font-size: 13px;
      font-weight: 600;
      padding: 3px 10px;
      border-radius: 999px;
      background: color-mix(in srgb, var(--fc) 14%, var(--card-background-color, #fff));
      border: 1px solid color-mix(in srgb, var(--fc) 45%, transparent);
    }
    .cdchip ha-icon {
      --mdc-icon-size: 15px;
      color: var(--fc);
      flex: none;
    }
    .cdchip b {
      font-weight: 700;
      white-space: nowrap;
      color: var(--fb-soft-text);
    }

    /* "now" view: large, calm glance for wall tablets and small displays */
    .now {
      padding: 12px 16px 16px;
    }
    .nowhead {
      display: flex;
      align-items: baseline;
      flex-wrap: wrap;
      gap: 4px 14px;
      margin-bottom: 12px;
    }
    .nowclock {
      font-size: clamp(32px, 7vw, 56px);
      font-weight: 700;
      line-height: 1;
      font-variant-numeric: tabular-nums;
    }
    .nowdate {
      font-size: clamp(14px, 2.4vw, 18px);
      color: var(--secondary-text-color);
    }
    .nowhead .wx {
      align-self: center;
      margin-left: 0;
    }
    .nowlist {
      list-style: none;
      margin: 0;
      padding: 0;
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr));
      gap: 10px;
    }
    .nrow {
      display: flex;
      gap: 12px;
      align-items: flex-start;
      padding: 12px 14px;
      border-radius: var(--fb-radius);
      background: color-mix(in srgb, var(--pc) 9%, var(--card-background-color, #fff));
      border-left: 4px solid var(--pc);
      min-width: 0;
    }
    .nrow .avatar {
      width: 44px;
      height: 44px;
      flex: none;
      font-size: 15px;
    }
    .nbody {
      min-width: 0;
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .nname {
      font-weight: 700;
      font-size: 15px;
      display: flex;
      align-items: baseline;
      gap: 8px;
    }
    .nstat {
      font-weight: 400;
      font-size: 12px;
      color: var(--fb-soft-text);
    }
    .nallday {
      align-self: flex-start;
      font-size: 12px;
      font-weight: 600;
      padding: 1px 8px;
      border-radius: 999px;
      background: color-mix(in srgb, var(--pc) 22%, transparent);
    }
    .ncur {
      display: flex;
      flex-wrap: wrap;
      align-items: baseline;
      gap: 2px 8px;
      font-size: clamp(17px, 2.6vw, 22px);
      font-weight: 700;
      line-height: 1.25;
    }
    .ncur .ntitle {
      min-width: 0;
      overflow-wrap: anywhere;
    }
    .ndot {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: var(--pc);
      align-self: center;
      flex: none;
    }
    .nuntil {
      font-size: 13px;
      font-weight: 500;
      color: var(--fb-soft-text);
    }
    .nfree {
      color: var(--secondary-text-color);
      font-weight: 500;
    }
    .nprog {
      flex-basis: 100%;
      height: 4px;
      border-radius: 2px;
      background: color-mix(in srgb, var(--pc) 20%, transparent);
      overflow: hidden;
      margin-top: 2px;
    }
    .nprog i {
      display: block;
      height: 100%;
      background: var(--pc);
    }
    .nnext {
      font-size: 14px;
      color: var(--fb-soft-text);
      overflow-wrap: anywhere;
    }
    .nnext b {
      color: var(--primary-text-color);
      font-weight: 600;
      white-space: nowrap;
    }
    /* weather chip */
    .wx {
      display: inline-flex;
      align-items: center;
      gap: 3px;
      font-size: 12px;
      font-weight: 600;
      color: var(--fb-small-text);
      vertical-align: middle;
      font-variant-numeric: tabular-nums;
      background: var(--secondary-background-color);
      border-radius: 999px;
      padding: 2px 9px 2px 5px;
      margin-left: 6px;
    }
    .wx ha-icon {
      --mdc-icon-size: 18px;
      color: var(--primary-text-color);
    }
    .agenda-date .wx {
      margin-left: 4px;
    }
    .wx.short {
      font-size: 11px;
      padding: 1px 6px 1px 3px;
      margin-left: 4px;
    }
    .wx.short ha-icon {
      --mdc-icon-size: 15px;
    }
    /* the week's day column is narrow: weather goes under the weekday */
    .wday:has(.wx) {
      flex-direction: column;
      align-items: flex-start;
      justify-content: center;
      gap: 3px;
    }
    .wday .wx.short {
      margin-left: 0;
    }
    .wx.icon {
      background: none;
      padding: 0;
      margin: 0;
    }
    .wx.icon ha-icon {
      --mdc-icon-size: 15px;
      color: var(--secondary-text-color);
    }
    .mtop {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    /* faded past events + map link */
    .past {
      opacity: var(--fb-past-opacity);
    }
    /* progress bar inside a running day event */
    .eprog {
      position: absolute;
      left: 0;
      right: 0;
      bottom: 0;
      height: 3px;
      background: var(--divider-color);
    }
    .eprog > div {
      height: 100%;
      background: var(--fb-now-color);
    }
    /* agenda: countdown + running progress */
    .agenda-cd {
      flex: 0 0 auto;
      font-size: 11px;
      font-weight: 600;
      /* the accent alone is too light for small text (HA's blue: 2.4:1) */
      color: color-mix(in srgb, var(--fb-accent) 60%, var(--primary-text-color));
      font-variant-numeric: tabular-nums;
      white-space: nowrap;
    }
    .agenda-row.current {
      background: color-mix(in srgb, var(--fb-accent) 6%, transparent);
    }
    .agenda-prog {
      display: block;
      height: 3px;
      margin-top: 4px;
      border-radius: 2px;
      background: var(--divider-color);
      overflow: hidden;
    }
    .agenda-prog > span {
      display: block;
      height: 100%;
    }
    .maplink {
      margin-left: 8px;
      font-size: 11px;
      color: var(--primary-color);
      text-decoration: none;
    }
    .maplink:hover {
      text-decoration: underline;
    }
    /* week */
    .weekwrap {
      overflow: auto;
      max-height: var(--fb-week-max-height, 60vh);
    }
    .weekgrid {
      display: grid;
    }
    .corner {
      position: sticky;
      left: 0;
      top: 0;
      z-index: 6;
      background: var(--card-background-color, var(--ha-card-background));
      border-bottom: 1px solid var(--divider-color);
    }
    .wphead {
      position: sticky;
      top: 0;
      z-index: 5;
      background: var(--card-background-color, var(--ha-card-background));
      border-bottom: 1px solid var(--divider-color);
      border-left: 1px solid var(--divider-color);
      padding: 8px 6px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 4px;
      font-size: 12px;
      font-weight: 600;
    }
    .wphead .avatar {
      width: 28px;
      height: 28px;
    }
    .wday {
      position: sticky;
      left: 0;
      z-index: 4;
      background: var(--card-background-color, var(--ha-card-background));
      border-right: 1px solid var(--divider-color);
      border-bottom: 1px solid var(--divider-color);
      padding: 8px;
      cursor: pointer;
      display: flex;
      align-items: center;
      font-size: 12.5px;
    }
    .wday .wdname {
      display: inline-flex;
      flex-direction: column;
      line-height: 1.15;
    }
    .wday .wdname small {
      font-size: 11px;
      opacity: 0.75;
      font-variant-numeric: tabular-nums;
    }
    .wcell {
      min-height: 70px;
      border-left: 1px solid var(--divider-color);
      border-bottom: 1px solid var(--divider-color);
      padding: 4px;
      display: flex;
      flex-direction: column;
      gap: 3px;
    }
    .wcell.creatable {
      cursor: copy;
    }
    .wday.today,
    .wcell.today {
      background: color-mix(in srgb, var(--fb-accent) 8%, transparent);
    }
    .wchip {
      border-radius: var(--fb-radius-sm);
      padding: 3px 5px;
      display: flex;
      align-items: center;
      gap: 4px;
      overflow: hidden;
      cursor: pointer;
    }
    .wchip span {
      font-size: var(--fb-chip-size);
      font-weight: 600;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .wchip small {
      margin-left: auto;
      font-size: 8.5px;
      color: var(--fb-soft-text);
      font-variant-numeric: tabular-nums;
    }
    /* focus visibility for a11y */
    button:focus-visible,
    .event:focus-visible,
    .wchip:focus-visible,
    .adchip:focus-visible {
      outline: 2px solid var(--primary-color);
      outline-offset: 1px;
    }
    /* dialog */
    .overlay {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.45);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 99;
      padding: 16px;
    }
    .dialog {
      background: var(--card-background-color, var(--ha-card-background, #fff));
      color: var(--primary-text-color);
      border-radius: 14px;
      padding: 16px;
      width: 100%;
      max-width: 420px;
      max-height: 90vh;
      overflow: auto;
      box-shadow: 0 12px 40px rgba(0, 0, 0, 0.4);
      box-sizing: border-box;
    }
    .dlg-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-weight: 600;
      font-size: 16px;
    }
    .dlg-cal {
      font-size: 12px;
      color: var(--secondary-text-color);
      margin: 2px 0 10px;
    }
    .icon {
      border: none;
      background: transparent;
      color: var(--secondary-text-color);
      cursor: pointer;
      font-size: 16px;
    }
    .fld {
      display: flex;
      flex-direction: column;
      gap: 3px;
      margin-bottom: 10px;
    }
    .fld > span {
      font-size: 12px;
      color: var(--secondary-text-color);
    }
    .row {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
    }
    /* Start and end sit side by side only while both actually fit. A flex item
       defaults to min-width: auto, so without the wrap the end field used to be
       pushed out past the dialog edge. How wide a datetime-local control is
       depends on the BROWSER locale (a 12-hour "09:50 AM" needs noticeably more
       room than "09:50"), so the breakpoint cannot be a fixed pixel value -
       min-content lets the browser decide and the row stacks when it must. */
    .row > .fld {
      flex: 1 1 auto;
      min-width: min-content;
    }
    .row .fld {
      flex: 1;
    }
    input,
    textarea,
    select {
      font: inherit;
      font-size: 14px;
      color: var(--primary-text-color);
      background: var(--secondary-background-color);
      border: 1px solid var(--divider-color);
      border-radius: 8px;
      padding: 8px 10px;
      box-sizing: border-box;
      width: 100%;
    }
    input:disabled,
    textarea:disabled {
      opacity: 0.7;
    }
    .recur {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 4px 12px;
      margin-bottom: 10px;
      padding: 8px 10px;
      border-radius: 8px;
      background: var(--secondary-background-color);
    }
    .recur-label {
      font-size: 12px;
      color: var(--secondary-text-color);
      width: 100%;
    }
    .recur-opt {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-size: 13px;
      cursor: pointer;
    }
    .recur-opt input {
      width: auto;
    }
    .chk {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 10px;
      font-size: 13px;
    }
    .chk input {
      width: auto;
    }
    .ro-note {
      font-size: 12px;
      color: var(--secondary-text-color);
      background: var(--secondary-background-color);
      border-radius: 8px;
      padding: 8px 10px;
      margin-bottom: 10px;
    }
    .dlg-error {
      font-size: 12.5px;
      color: var(--error-color, #ff5252);
      margin-bottom: 10px;
    }
    .dlg-qr {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
      margin-top: 4px;
    }
    .qrbtns {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      justify-content: center;
    }
    .qrbtns button {
      border: 2px solid transparent;
      border-radius: 8px;
      padding: 6px 12px;
      cursor: pointer;
      font: inherit;
      font-size: 13px;
      font-weight: 600;
    }
    .qrbtns button[aria-pressed="true"] {
      border-color: var(--fb-accent, var(--primary-color));
    }
    .qrcode {
      width: min(220px, 70vw);
      height: auto;
      border-radius: 8px;
    }
    .qrhint {
      font-size: 13px;
      color: var(--secondary-text-color);
      text-align: center;
    }
    .dlg-actions {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-top: 4px;
    }
    .dlg-actions .spacer {
      flex: 1;
    }
    .dlg-actions button {
      border: none;
      border-radius: 8px;
      padding: 8px 14px;
      cursor: pointer;
      font: inherit;
      font-size: 13px;
      font-weight: 600;
    }
    .primary {
      background: var(--primary-color);
      color: var(--text-primary-color, #fff);
    }
    .ghost {
      background: var(--secondary-background-color);
      color: var(--primary-text-color);
    }
    .danger {
      background: var(--error-color, #ff5252);
      color: #fff;
    }
    button:disabled {
      opacity: 0.6;
      cursor: default;
    }
  `;
}

if (!customElements.get("family-board-card")) {
  customElements.define("family-board-card", FamilyBoardCard);
}

// register in the card picker
(window as any).customCards = (window as any).customCards || [];
(window as any).customCards.push({
  type: "family-board-card",
  name: "Family Board Card",
  description:
    "Family calendar / who-is-where board for multiple people \u2013 day, timeline, week, month and agenda views.",
  preview: true,
  documentationURL: "https://github.com/renespeaker/ha-family-board-card",
});

console.info(
  "%c FAMILY-BOARD-CARD %c v0.43.0 ",
  "background:#5B8CFF;color:#fff;border-radius:3px 0 0 3px",
  "background:#222;color:#fff;border-radius:0 3px 3px 0",
);
