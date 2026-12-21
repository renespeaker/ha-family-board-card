import { LitElement, html, css, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import type { HomeAssistant, LovelaceCardEditor } from "custom-card-helpers";
import { autoDetectPersons, PALETTES, paletteOf, STYLES } from "./ha-family-board-card";
import type { FamilyBoardConfig } from "./ha-family-board-card";
import { langOf, localize } from "./localize";
import { et } from "./editor-i18n";

interface PersonConfig {
  title_prefix?: string | string[];
  claim_prefix?: string | string[];
  name?: string;
  tasks?: string | string[];
  person?: string;
  calendar?: string | string[];
  color?: string;
  badges?: string[];
  hidden?: boolean;
  driver?: boolean;
  notify?: string;
  eta?: string;
  dnd_entity?: string;
}

const VIEW_VALUES = ["now", "day", "timeline", "week", "month", "agenda", "tasks"];
/** What the card shows when `views` is unset ("now" is opt-in). */
const DEFAULT_VIEWS = ["day", "timeline", "week", "month", "agenda"];
/** Card switches that are on unless set to false. */
const DEFAULT_ON = ["drag_drop", "show_now_line", "show_progress", "dim_past", "show_tasks"];

// One ha-form per person row, with entity pickers filtered by domain.
const PERSON_SCHEMA = [
  { name: "name", selector: { text: {} } },
  { name: "person", selector: { entity: { filter: { domain: "person" } } } },
  { name: "calendar", selector: { entity: { filter: { domain: "calendar" }, multiple: true } } },
  { name: "title_prefix", selector: { text: {} } },
  { name: "claim_prefix", selector: { text: {} } },
  { name: "badges", selector: { entity: { multiple: true } } },
  { name: "color", selector: { text: {} } },
  { name: "hidden", selector: { boolean: {} } },
  { name: "driver", selector: { boolean: {} } },
  {
    name: "dnd_entity",
    selector: { entity: { filter: [{ domain: "sensor" }, { domain: "binary_sensor" }] } },
  },
  { name: "present_entity", selector: { entity: {} } },
  { name: "present_state", selector: { text: { multiple: true } } },
  { name: "present_from", selector: { date: {} } },
  {
    name: "present_every",
    selector: { number: { min: 1, max: 8, step: 1, mode: "box" } },
  },
];
const TASKS_FIELD = {
  name: "tasks",
  selector: { entity: { filter: { domain: "todo" }, multiple: true } },
};

/** Expandable group for ha-form (flat data, name must stay empty). */
const group = (title: string, icon: string, schema: unknown[]) => ({
  name: "",
  type: "expandable",
  title,
  icon,
  schema,
});

export class FamilyBoardCardEditor extends LitElement implements LovelaceCardEditor {
  @property({ attribute: false }) public hass!: HomeAssistant;
  @state() private _config!: FamilyBoardConfig;
  /** Creating a Local Calendar / Local To-do for a person, right in the editor (admins). */
  @state() private _make?: {
    idx: number;
    kind: "calendar" | "tasks";
    name: string;
    busy?: boolean;
    error?: string;
  };

  public setConfig(config: FamilyBoardConfig): void {
    this._config = config;
  }

  private get _persons(): PersonConfig[] {
    return Array.isArray(this._config.persons) ? this._config.persons : [];
  }

  /** Two-letter UI language of the running Home Assistant. */
  private get _lang(): string {
    return langOf(this.hass);
  }

  /** Editor string by key (EN fallback). */
  private _t = (key: string): string => et(this._lang, key);

  /** ha-form label for an option, falling back to the raw option name. */
  private _label = (s: { name: string }): string => {
    const key = `l_${s.name}`;
    const val = et(this._lang, key);
    return val === key ? s.name : val;
  };

  /** ha-form helper text for an option, or undefined when there is none. */
  private _helper = (s: { name: string }): string | undefined => {
    const key = `h_${s.name}`;
    const val = et(this._lang, key);
    return val === key ? undefined : val;
  };

  /**
   * The task field only appears for someone who actually keeps todo lists in
   * Home Assistant. Without any, the board says nothing about tasks and no
   * switch points at something that does not exist.
   */
  private _personSchema(): unknown[] {
    const hasTodo = Object.keys(this.hass?.states ?? {}).some((e) => e.startsWith("todo."));
    const base = hasTodo ? [...PERSON_SCHEMA, TASKS_FIELD] : [...PERSON_SCHEMA];
    // phones of the companion app, as Home Assistant knows them
    const phones = Object.keys((this.hass?.services as any)?.notify ?? {})
      .filter((s) => s.startsWith("mobile_app_"))
      .sort();
    return [
      ...base,
      {
        name: "notify",
        selector: {
          select: {
            mode: "dropdown",
            custom_value: true,
            options: [
              { value: "auto", label: this._t("o_auto_phone") },
              ...phones.map((s) => ({ value: s, label: s.replace(/^mobile_app_/, "") })),
            ],
          },
        },
      },
      { name: "eta", selector: { entity: { filter: { domain: "sensor" } } } },
    ];
  }

  /** Localized view options for the dropdown / multi-select. */
  private _viewOptions() {
    return VIEW_VALUES.map((v) => ({ value: v, label: localize(this.hass, v) }));
  }

  /** True when nothing meaningful is configured yet -> show the wizard. */
  private get _isFresh(): boolean {
    return !this._persons.some((p) => p.name || p.person || p.calendar);
  }

  private get _settingsData() {
    const data: Record<string, unknown> = {
      ...this._config,
      time_grid: String(this._config.time_grid ?? 30),
      show_me: this._config.show_me ?? "off",
    };
    // switches that are on unless turned off must also look on in the editor
    for (const k of DEFAULT_ON) data[k] = (this._config as Record<string, unknown>)[k] !== false;
    return data;
  }

  /** Grouped settings schema; irrelevant fields are hidden contextually. */
  private _schema(): unknown[] {
    const cfg = this._config;
    const views = Array.isArray(cfg.views) && cfg.views.length ? cfg.views : DEFAULT_VIEWS;
    const hasDay = views.includes("day");
    const hasTimeline = views.includes("timeline");
    const hasWeek = views.includes("week");
    const hasTasks = (this._persons ?? []).some((p) =>
      Array.isArray(p.tasks) ? p.tasks.length > 0 : !!p.tasks,
    );

    const layout: unknown[] = [];
    if (hasDay || hasTimeline) {
      layout.push(
        { name: "start_hour", selector: { number: { min: 0, max: 23, mode: "box" } } },
        { name: "end_hour", selector: { number: { min: 1, max: 24, mode: "box" } } },
        { name: "trim_hours", selector: { boolean: {} } },
      );
    }
    if (hasDay) {
      layout.push(
        {
          name: "hour_height",
          selector: {
            number: { min: 40, max: 96, step: 4, mode: "slider", unit_of_measurement: "px" },
          },
        },
        { name: "fit_height", selector: { boolean: {} } },
        {
          name: "col_min_width",
          selector: {
            number: { min: 60, max: 400, step: 10, mode: "slider", unit_of_measurement: "px" },
          },
        },
        { name: "max_columns", selector: { number: { min: 1, max: 8, step: 1, mode: "slider" } } },
        {
          name: "background_hours",
          selector: {
            number: { min: 0, max: 12, step: 1, mode: "slider", unit_of_measurement: "h" },
          },
        },
      );
    }
    if (hasTimeline) {
      layout.push({
        name: "hour_width",
        selector: {
          number: { min: 48, max: 240, step: 8, mode: "slider", unit_of_measurement: "px" },
        },
      });
    }
    layout.push(
      { name: "slim_header", selector: { boolean: {} } },
      { name: "full_height", selector: { boolean: {} } },
    );

    const extras: unknown[] = [
      {
        name: "auto_return",
        selector: { number: { min: 0, max: 60, step: 1, mode: "box", unit_of_measurement: "min" } },
      },
      { name: "scroll_to_now", selector: { boolean: {} } },
      { name: "lock", selector: { boolean: {} } },
      { name: "swipe", selector: { boolean: {} } },
      { name: "night_start", selector: { time: {} } },
      { name: "night_end", selector: { time: {} } },
      { name: "screensaver_media", selector: { text: {} } },
      ...(cfg.screensaver_media
        ? [
            {
              name: "screensaver_after",
              selector: {
                number: { min: 1, max: 120, step: 1, mode: "slider", unit_of_measurement: "min" },
              },
            },
            {
              name: "screensaver_interval",
              selector: {
                number: { min: 5, max: 300, step: 5, mode: "slider", unit_of_measurement: "s" },
              },
            },
          ]
        : []),
      ...(cfg.night_start
        ? [
            {
              name: "night_wake_entity",
              selector: {
                entity: { filter: { domain: ["binary_sensor", "input_boolean"] }, multiple: true },
              },
            },
          ]
        : []),
      { name: "show_now_line", selector: { boolean: {} } },
      { name: "show_progress", selector: { boolean: {} } },
      {
        name: "family_calendars",
        selector: { entity: { filter: { domain: "calendar" }, multiple: true } },
      },
      ...(views.includes("now")
        ? [{ name: "countdowns", selector: { text: { multiple: true } } }]
        : []),
      ...(views.includes("now") && (cfg.countdowns?.length ?? 0) > 0
        ? [
            {
              name: "countdown_days",
              selector: { number: { min: 1, max: 366, mode: "box", unit_of_measurement: "d" } },
            },
          ]
        : []),
      { name: "weather_entity", selector: { entity: { filter: { domain: "weather" } } } },
      { name: "map_url", selector: { text: {} } },
    ];
    if (cfg.weather_entity) extras.push({ name: "show_weather", selector: { boolean: {} } });
    extras.push({
      name: "refresh_interval",
      selector: { number: { min: 0, max: 3600, mode: "box", unit_of_measurement: "s" } },
    });

    return [
      { name: "title", selector: { text: {} } },
      group(this._t("g_views"), "mdi:calendar-multiselect", [
        {
          name: "view",
          selector: { select: { mode: "dropdown", options: this._viewOptions() } },
        },
        {
          name: "views",
          selector: { select: { multiple: true, options: this._viewOptions() } },
        },
        {
          name: "time_grid",
          selector: {
            select: {
              mode: "dropdown",
              options: [
                { value: "60", label: "60 min" },
                { value: "30", label: "30 min" },
                { value: "15", label: "15 min" },
              ],
            },
          },
        },
        {
          name: "first_day",
          selector: {
            select: {
              mode: "dropdown",
              options: [
                { value: "monday", label: this._t("o_monday") },
                { value: "sunday", label: this._t("o_sunday") },
                { value: "today", label: this._t("o_today") },
              ],
            },
          },
        },
        { name: "show_weekends", selector: { boolean: {} } },
        {
          name: "day_offset",
          selector: {
            number: { min: -14, max: 14, step: 1, mode: "box", unit_of_measurement: "d" },
          },
        },
      ]),
      // everything about to-dos, lists and meals in one place
      group(this._t("g_tasks"), "mdi:checkbox-marked-outline", [
        { name: "show_tasks", selector: { boolean: {} } },
        // checking off and the counter only mean something while the to-dos show
        ...(hasTasks && cfg.show_tasks !== false
          ? [
              { name: "task_check", selector: { boolean: {} } },
              { name: "show_overdue", selector: { boolean: {} } },
            ]
          : []),
        { name: "lists", selector: { entity: { filter: { domain: "todo" }, multiple: true } } },
        ...((Array.isArray(cfg.lists) ? cfg.lists.length : cfg.lists)
          ? [{ name: "lists_by_name", selector: { boolean: {} } }]
          : []),
        {
          name: "meal_calendars",
          selector: { entity: { filter: { domain: "calendar" }, multiple: true } },
        },
        ...(cfg.meal_calendars
          ? [
              { name: "shopping_list", selector: { entity: { filter: { domain: "todo" } } } },
              { name: "mealie_entry", selector: { config_entry: { integration: "mealie" } } },
            ]
          : []),
      ]),
      group(this._t("g_layout"), "mdi:resize", layout),
      group(this._t("g_filters"), "mdi:broom", [
        { name: "hide_patterns", selector: { text: { multiple: true } } },
        { name: "show_patterns", selector: { text: { multiple: true } } },
        { name: "replace_patterns", selector: { text: { multiple: true } } },
        { name: "filter_duplicates", selector: { boolean: {} } },
        ...(views.includes("agenda") ? [{ name: "hide_past", selector: { boolean: {} } }] : []),
        { name: "tentative_patterns", selector: { text: { multiple: true } } },
        { name: "birthday_age", selector: { boolean: {} } },
        { name: "private_patterns", selector: { text: { multiple: true } } },
        { name: "ride_patterns", selector: { text: { multiple: true } } },
        ...(hasWeek
          ? [
              { name: "hide_empty_persons", selector: { boolean: {} } },
              { name: "week_dates", selector: { boolean: {} } },
            ]
          : []),
      ]),
      group(this._t("g_looks"), "mdi:palette", [
        { name: "show_focus", selector: { boolean: {} } },
        { name: "simple", selector: { boolean: {} } },
        { name: "show_search", selector: { boolean: {} } },
        { name: "event_qr", selector: { boolean: {} } },
        { name: "quick_add", selector: { boolean: {} } },
        { name: "ai_import", selector: { entity: { filter: { domain: "ai_task" } } } },
        { name: "show_alerts", selector: { boolean: {} } },
        {
          name: "late_warning",
          selector: {
            number: { min: 0, max: 120, step: 5, mode: "slider", unit_of_measurement: "min" },
          },
        },
        ...(cfg.show_alerts
          ? [
              {
                name: "gap_min",
                selector: {
                  number: {
                    min: 0,
                    max: 240,
                    step: 15,
                    mode: "slider",
                    unit_of_measurement: "min",
                  },
                },
              },
            ]
          : []),
        { name: "drag_drop", selector: { boolean: {} } },
        { name: "compact", selector: { boolean: {} } },
        { name: "auto_icons", selector: { boolean: {} } },
        ...(cfg.auto_icons
          ? [{ name: "icon_patterns", selector: { text: { multiple: true } } }]
          : []),
        {
          name: "color_by",
          selector: {
            select: {
              mode: "dropdown",
              options: [
                { value: "person", label: this._t("o_person") },
                { value: "location", label: this._t("o_location") },
                { value: "calendar", label: this._t("o_calendar") },
              ],
            },
          },
        },
        { name: "dim_past", selector: { boolean: {} } },
        {
          name: "event_size",
          selector: {
            number: { min: 9, max: 16, step: 0.5, mode: "slider", unit_of_measurement: "px" },
          },
        },
        {
          name: "radius",
          selector: {
            number: { min: 0, max: 18, step: 1, mode: "slider", unit_of_measurement: "px" },
          },
        },
        {
          name: "past_opacity",
          selector: {
            number: { min: 10, max: 100, step: 5, mode: "slider", unit_of_measurement: "%" },
          },
        },
      ]),
      group(this._t("g_kiosk"), "mdi:tablet-dashboard", extras),
      group(this._t("g_phone"), "mdi:cellphone-message", [
        { name: "pinboard", selector: { entity: { filter: { domain: "todo" } } } },
        { name: "message_entity", selector: { entity: { filter: { domain: "input_text" } } } },
        ...(cfg.message_entity
          ? [
              {
                name: "message_hours",
                selector: {
                  number: { min: 1, max: 24, step: 1, mode: "slider", unit_of_measurement: "h" },
                },
              },
            ]
          : []),
        { name: "show_presence", selector: { boolean: {} } },
        { name: "person_filter", selector: { boolean: {} } },
        {
          name: "show_me",
          selector: {
            select: {
              mode: "dropdown",
              options: [
                { value: "off", label: this._t("o_me_off") },
                { value: "first", label: this._t("o_me_first") },
                { value: "only", label: this._t("o_me_only") },
              ],
            },
          },
        },
        { name: "ping_topics", selector: { text: { multiple: true } } },
        {
          name: "ride_push",
          selector: {
            number: { min: 0, max: 60, step: 5, mode: "slider", unit_of_measurement: "min" },
          },
        },
      ]),
    ];
  }

  private _emit(config: FamilyBoardConfig): void {
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config } }));
  }

  private _settingsChanged(ev: CustomEvent): void {
    ev.stopPropagation();
    const next = { ...ev.detail.value };
    if (typeof next.time_grid === "string") next.time_grid = Number(next.time_grid);
    // "off" means no key at all
    const dropOff = next.show_me === "off" || next.show_me === undefined;

    // keep persons + calendars untouched by the settings form
    // a default-on switch that is on stays out of the YAML, as before
    const base = { ...this._config } as Record<string, unknown>;
    for (const k of DEFAULT_ON) {
      if (next[k] !== false) {
        delete next[k];
        delete base[k];
      }
    }
    if (dropOff) {
      delete next.show_me;
      delete base.show_me;
    }
    this._emit({
      ...(base as FamilyBoardConfig),
      ...next,
      persons: this._persons,
      ...(this._config.calendars ? { calendars: this._config.calendars } : {}),
    });
  }

  /* ---- presets --------------------------------------------------- */
  private _applyPreset(kind: "tablet" | "phone" | "reset"): void {
    const cfg: FamilyBoardConfig = { ...this._config, persons: this._persons };
    const clear = (keys: string[]) =>
      keys.forEach((k) => delete (cfg as Record<string, unknown>)[k]);
    if (kind === "tablet") {
      Object.assign(cfg, {
        view: "day",
        full_height: true,
        fit_height: true,
        trim_hours: true,
        scroll_to_now: true,
        swipe: true,
        auto_return: 5,
      });
    } else if (kind === "phone") {
      Object.assign(cfg, { view: "agenda", col_min_width: 96, swipe: true });
      clear(["full_height", "fit_height", "auto_return"]);
    } else {
      clear([
        "full_height",
        "fit_height",
        "trim_hours",
        "auto_return",
        "col_min_width",
        "hour_height",
        "hour_width",
        "max_columns",
        "background_hours",
        "event_size",
        "radius",
        "past_opacity",
      ]);
      cfg.view = "day";
    }
    this._emit(cfg);
  }

  /* ---- persons ---------------------------------------------------- */
  private _personChanged(idx: number, ev: CustomEvent): void {
    ev.stopPropagation();
    const value = { ...ev.detail.value } as PersonConfig;
    // drop empty optional fields so the YAML stays clean
    if (!value.color) delete value.color;
    if (Array.isArray(value.badges) && value.badges.length === 0) delete value.badges;
    if (!value.hidden) delete value.hidden;
    if (!value.driver) delete value.driver;
    if (!value.notify) delete value.notify;
    if (!value.eta) delete value.eta;
    if (!value.title_prefix) delete value.title_prefix;
    if (!value.claim_prefix) delete value.claim_prefix;
    // collapse a single-calendar array back to a string for tidy YAML
    if (Array.isArray(value.calendar)) {
      if (value.calendar.length === 0) delete value.calendar;
      else if (value.calendar.length === 1) value.calendar = value.calendar[0];
    }
    const persons = this._persons.map((p, i) => (i === idx ? value : p));
    this._emit({ ...this._config, persons });
  }

  /** Normalize a person's calendar to an array for the multi-entity picker. */
  private _personData(p: PersonConfig): PersonConfig {
    const calendar = Array.isArray(p.calendar) ? p.calendar : p.calendar ? [p.calendar] : [];
    // prefix lists from YAML show as "R:; R+B" in the text field
    const joined = (v?: string | string[]) => (Array.isArray(v) ? v.join("; ") : v);
    return {
      ...p,
      calendar,
      title_prefix: joined(p.title_prefix),
      claim_prefix: joined(p.claim_prefix),
    };
  }

  private _setPersonColor(idx: number, color?: string): void {
    const persons = this._persons.map((p, i) => {
      if (i !== idx) return p;
      const next = { ...p };
      if (color) next.color = color;
      else delete next.color;
      return next;
    });
    this._emit({ ...this._config, persons });
  }

  private _addPerson(): void {
    const persons = [...this._persons, { name: "", person: "", calendar: "" }];
    this._emit({ ...this._config, persons });
  }

  /** One-click setup: detect person.* entities and their matching calendars. */
  private _autoDetect(): void {
    const detected = autoDetectPersons(this.hass);
    if (detected.length === 0) return;
    const known = new Set(this._persons.map((p) => p.person).filter(Boolean));
    const merged = [...this._persons.filter((p) => p.name || p.person || p.calendar)];
    for (const d of detected) if (!known.has(d.person)) merged.push(d);
    this._emit({ ...this._config, persons: merged });
  }

  /* ---- new calendar / list in Home Assistant (admins) -------------- */
  private _isAdmin(): boolean {
    return (this.hass as { user?: { is_admin?: boolean } } | undefined)?.user?.is_admin === true;
  }

  private _startMake(idx: number, kind: "calendar" | "tasks"): void {
    const p = this._persons[idx];
    const who = p.name || `${this._t("person_n")} ${idx + 1}`;
    this._make = {
      idx,
      kind,
      name: kind === "calendar" ? who : `${who} ${this._t("mk_tasks_suffix")}`,
    };
  }

  /**
   * Runs Home Assistant's own setup of Local Calendar or Local To-do with the
   * typed name, then puts the new entity on the person. Nothing is kept on the
   * card that Home Assistant did not create.
   */
  private async _doMake(): Promise<void> {
    const m = this._make;
    if (!m || !m.name.trim()) return;
    this._make = { ...m, busy: true, error: undefined };
    const cal = m.kind === "calendar";
    const name = m.name.trim();
    try {
      const flow = await this.hass.callApi<{ flow_id: string }>(
        "POST",
        "config/config_entries/flow",
        { handler: cal ? "local_calendar" : "local_todo", show_advanced_options: false },
      );
      const res = await this.hass.callApi<{
        type: string;
        reason?: string;
        result?: { entry_id?: string };
      }>(
        "POST",
        `config/config_entries/flow/${flow.flow_id}`,
        cal ? { calendar_name: name } : { todo_list_name: name },
      );
      if (res.type !== "create_entry") {
        throw new Error(res.reason === "already_configured" ? this._t("mk_exists") : res.reason);
      }
      const entity = await this._entityOf(res.result?.entry_id, cal ? "calendar" : "todo");
      if (!entity) throw new Error(this._t("mk_no_entity"));
      const persons = [...this._persons];
      const p = { ...persons[m.idx] };
      const key = cal ? "calendar" : "tasks";
      const had = p[key];
      const list = Array.isArray(had) ? had : had ? [had] : [];
      p[key] = list.length ? [...list, entity] : entity;
      persons[m.idx] = p;
      this._make = undefined;
      this._emit({ ...this._config, persons });
    } catch (e) {
      this._make = { ...m, busy: false, error: (e as Error)?.message || this._t("mk_failed") };
    }
  }

  /** The entity a new config entry brought, read from the entity registry (it may lag a moment). */
  private async _entityOf(
    entryId: string | undefined,
    domain: string,
  ): Promise<string | undefined> {
    if (!entryId) return undefined;
    for (let i = 0; i < 10; i++) {
      const list = await this.hass.callWS<Array<{ entity_id: string; config_entry_id?: string }>>({
        type: "config/entity_registry/list",
      });
      const hit = list?.find(
        (r) => r.config_entry_id === entryId && r.entity_id.startsWith(`${domain}.`),
      );
      if (hit) return hit.entity_id;
      await new Promise((ok) => setTimeout(ok, 300));
    }
    return undefined;
  }

  private _makeRow(idx: number) {
    if (!this._isAdmin()) return nothing;
    const m = this._make;
    if (!m || m.idx !== idx) {
      return html`<div class="mkrow">
        <button class="mk" @click=${() => this._startMake(idx, "calendar")}>
          ${this._t("mk_calendar")}
        </button>
        <button class="mk" @click=${() => this._startMake(idx, "tasks")}>
          ${this._t("mk_list")}
        </button>
      </div>`;
    }
    return html`<form
      class="mkform"
      @submit=${(e: Event) => {
        e.preventDefault();
        this._doMake();
      }}
    >
      <label>
        <span>${this._t(m.kind === "calendar" ? "mk_calendar_name" : "mk_list_name")}</span>
        <input
          type="text"
          .value=${m.name}
          ?disabled=${m.busy}
          @input=${(e: Event) =>
            (this._make = { ...m, name: (e.target as HTMLInputElement).value })}
        />
      </label>
      <button type="submit" class="mk primary" ?disabled=${m.busy || !m.name.trim()}>
        ${m.busy ? this._t("mk_busy") : this._t("mk_create")}
      </button>
      <button type="button" class="mk" ?disabled=${m.busy} @click=${() => (this._make = undefined)}>
        ${this._t("mk_cancel")}
      </button>
      ${m.error ? html`<div class="mkerr" role="alert">${m.error}</div>` : nothing}
      <div class="mkhint">${this._t("mk_hint")}</div>
    </form>`;
  }

  private _removePerson(idx: number): void {
    const persons = this._persons.filter((_, i) => i !== idx);
    this._emit({ ...this._config, persons });
  }

  private _movePerson(idx: number, delta: number): void {
    const persons = [...this._persons];
    const target = idx + delta;
    if (target < 0 || target >= persons.length) return;
    [persons[idx], persons[target]] = [persons[target], persons[idx]];
    this._emit({ ...this._config, persons });
  }

  /* ---- calendars mapping ------------------------------------------ */
  private _calsUsed(): string[] {
    const all: string[] = [];
    for (const p of this._persons) {
      const cals = Array.isArray(p.calendar) ? p.calendar : p.calendar ? [p.calendar] : [];
      for (const c of cals) if (c && !all.includes(c)) all.push(c);
    }
    return all;
  }

  private _setCalMeta(
    entity: string,
    patch: {
      color?: string | null;
      label?: string | null;
      icon?: string | null;
      title_field?: string | null;
      private?: boolean;
      route_by_prefix?: boolean;
      strip_prefix?: boolean;
      name_flags?: boolean;
    },
  ): void {
    const map = { ...(this._config.calendars ?? {}) };
    const entry = { ...(map[entity] ?? {}) } as Record<string, string | boolean>;
    for (const flag of ["private", "route_by_prefix", "strip_prefix"] as const) {
      if (patch[flag] === undefined) continue;
      if (patch[flag]) entry[flag] = true;
      else delete entry[flag];
    }
    // on by default: only "off" is written
    if (patch.name_flags !== undefined) {
      if (patch.name_flags) delete entry.name_flags;
      else entry.name_flags = false;
    }
    for (const key of ["color", "label", "icon", "title_field"] as const) {
      const val = patch[key];
      if (val === undefined) continue;
      if (val) entry[key] = val;
      else delete entry[key];
    }
    if (Object.keys(entry).length === 0) delete map[entity];
    else map[entity] = entry;
    const cfg = { ...this._config, persons: this._persons } as FamilyBoardConfig;
    if (Object.keys(map).length === 0) delete (cfg as Record<string, unknown>).calendars;
    else cfg.calendars = map;
    this._emit(cfg);
  }

  private _calName(entity: string): string {
    return (this.hass.states[entity]?.attributes?.friendly_name as string | undefined) || entity;
  }

  /* ---- look: style, person colours, theme colours ----------------- */
  private _setLook(key: string, value?: string): void {
    const cfg = { ...this._config, persons: this._persons } as Record<string, unknown>;
    const isDefault =
      !value ||
      (key === "style" && value === "classic") ||
      (key === "palette" && value === "default");
    if (isDefault) delete cfg[key];
    else cfg[key] = value;
    this._emit(cfg as unknown as FamilyBoardConfig);
  }

  /** A tiny board in the given style: header line, two people, three events. */
  private _styleTile(style: string) {
    const on = (this._config.style ?? "classic") === style;
    const cols = paletteOf({ palette: this._config.palette, style });
    return html`
      <button
        class="look ${on ? "on" : ""}"
        data-style=${style}
        aria-pressed=${on ? "true" : "false"}
        @click=${() => this._setLook("style", style)}
      >
        <span class="mini mini-${style}" aria-hidden="true">
          <span class="mini-top"></span>
          <span class="mini-ev" style="--c:${cols[0]};top:12px;height:12px"></span>
          <span class="mini-ev r" style="--c:${cols[1]};top:16px;height:16px"></span>
          <span class="mini-ev" style="--c:${cols[0]};top:28px;height:8px"></span>
        </span>
        <span class="look-name">${this._t(`st_${style}`)}</span>
      </button>
    `;
  }

  private _colorRow(key: string, choices: string[]) {
    const current = (this._config as Record<string, unknown>)[key] as string | undefined;
    return html`
      <div class="color-row">
        <span class="color-label">${this._t(`l_${key}`)}</span>
        <div class="swatches">
          ${choices.map(
            (c) =>
              html`<button
                class="swatch ${current?.toLowerCase() === c.toLowerCase() ? "on" : ""}"
                style="background:${c}"
                title=${c}
                aria-label=${`${this._t(`l_${key}`)} ${c}`}
                @click=${() => this._setLook(key, c)}
              ></button>`,
          )}
          <button
            class="swatch none ${!current ? "on" : ""}"
            title=${this._t("b_auto")}
            aria-label=${`${this._t(`l_${key}`)} ${this._t("b_auto")}`}
            @click=${() => this._setLook(key)}
          >
            A
          </button>
        </div>
      </div>
    `;
  }

  private _renderLook() {
    const palette = this._config.palette ?? "default";
    return html`
      <div class="section-title">${this._t("s_look")}</div>
      <div class="looks">${STYLES.map((s) => this._styleTile(s))}</div>
      <div class="palettes">
        ${Object.entries(PALETTES).map(
          ([name, cols]) => html`
            <button
              class="pal ${palette === name ? "on" : ""}"
              aria-pressed=${palette === name ? "true" : "false"}
              @click=${() => this._setLook("palette", name)}
            >
              <span class="pal-dots" aria-hidden="true"
                >${cols.slice(0, 5).map((c) => html`<i style="background:${c}"></i>`)}</span
              >
              ${this._t(`pal_${name}`)}
            </button>
          `,
        )}
      </div>
      <ha-form
        class="ha-theme"
        .hass=${this.hass}
        .data=${{ ha_theme: this._config.ha_theme ?? "" }}
        .schema=${[{ name: "ha_theme", selector: { theme: {} } }]}
        .computeLabel=${this._label}
        .computeHelper=${this._helper}
        @value-changed=${(e: CustomEvent) =>
          this._setLook(
            "ha_theme",
            (e.detail.value as { ha_theme?: string }).ha_theme || undefined,
          )}
      ></ha-form>
      ${this._colorRow("accent_color", [
        "#03a9f4",
        "#2563eb",
        "#7c3aed",
        "#db2777",
        "#ea580c",
        "#16a34a",
        "#0f766e",
      ])}
      ${this._colorRow("now_color", ["#ef4444", "#f97316", "#eab308", "#22c55e", "#3b82f6", "#a855f7"])}
      ${this._colorRow("background_color", [
        "#ffffff",
        "#f8f5ee",
        "#fdf2f8",
        "#eef6ff",
        "#f0fdf4",
        "#1c1c1e",
        "#0f172a",
      ])}
      <ha-form
        class="bg-image"
        .hass=${this.hass}
        .data=${{
          background_image: this._config.background_image ?? "",
          background_dim: this._config.background_dim ?? 70,
        }}
        .schema=${[
          { name: "background_image", selector: { text: {} } },
          ...(this._config.background_image
            ? [
                {
                  name: "background_dim",
                  selector: {
                    number: { min: 0, max: 95, step: 5, mode: "slider", unit_of_measurement: "%" },
                  },
                },
              ]
            : []),
        ]}
        .computeLabel=${this._label}
        .computeHelper=${this._helper}
        @value-changed=${(e: CustomEvent) => {
          const v = e.detail.value as { background_image?: string; background_dim?: number };
          const cfg = { ...this._config, persons: this._persons } as Record<string, unknown>;
          const img = v.background_image?.trim();
          if (img) {
            cfg.background_image = img;
            cfg.background_dim = v.background_dim;
          } else {
            delete cfg.background_image;
            delete cfg.background_dim;
          }
          this._emit(cfg as unknown as FamilyBoardConfig);
        }}
      ></ha-form>
      <div class="hint">${this._t("look_hint")}</div>
    `;
  }

  /* ---- render ------------------------------------------------------ */
  private _swatches(current: string | undefined, pick: (c?: string) => void) {
    return html`
      <div class="swatches">
        ${paletteOf(this._config).map(
          (c) => html`
            <button
              class="swatch ${current?.toLowerCase() === c ? "on" : ""}"
              style="background:${c}"
              title=${c}
              @click=${() => pick(c)}
            ></button>
          `,
        )}
        <button
          class="swatch none ${!current ? "on" : ""}"
          title=${this._t("b_auto")}
          @click=${() => pick()}
        >
          A
        </button>
      </div>
    `;
  }

  protected render() {
    if (!this._config) return nothing;

    if (this._isFresh) {
      return html`
        <div class="wizard">
          <div class="wtitle">${this._t("w_title")}</div>
          <div class="wtext">${this._t("w_text")}</div>
          <button class="wbtn primary" @click=${this._autoDetect}>${this._t("w_detect")}</button>
          <div class="wtext small">${this._t("w_hint")}</div>
          <button class="wbtn" @click=${this._addPerson}>${this._t("w_empty")}</button>
        </div>
      `;
    }

    const persons = this._persons;
    const cals = this._calsUsed();
    return html`
      <div class="presets">
        <button title=${this._t("p_tablet_title")} @click=${() => this._applyPreset("tablet")}>
          ${this._t("p_tablet")}
        </button>
        <button title=${this._t("p_phone_title")} @click=${() => this._applyPreset("phone")}>
          ${this._t("p_phone")}
        </button>
        <button title=${this._t("p_reset_title")} @click=${() => this._applyPreset("reset")}>
          ${this._t("p_reset")}
        </button>
      </div>

      ${this._renderLook()}

      <div class="section-title">${this._t("s_persons")}</div>
      <div class="persons">
        ${persons.map(
          (p, idx) => html`
            <div class="person">
              <div class="person-head">
                <span
                  class="pdot"
                  style="background:${
                    p.color || paletteOf(this._config)[idx % paletteOf(this._config).length]
                  }"
                ></span>
                <span class="pidx">${p.name || `${this._t("person_n")} ${idx + 1}`}</span>
                <div class="ptools">
                  <button
                    class="icon"
                    title=${this._t("b_up")}
                    ?disabled=${idx === 0}
                    @click=${() => this._movePerson(idx, -1)}
                  >
                    ↑
                  </button>
                  <button
                    class="icon"
                    title=${this._t("b_down")}
                    ?disabled=${idx === persons.length - 1}
                    @click=${() => this._movePerson(idx, 1)}
                  >
                    ↓
                  </button>
                  <button
                    class="icon danger"
                    title=${this._t("b_remove")}
                    @click=${() => this._removePerson(idx)}
                  >
                    ✕
                  </button>
                </div>
              </div>
              ${this._swatches(p.color, (c) => this._setPersonColor(idx, c))}
              <ha-form
                .hass=${this.hass}
                .data=${this._personData(p)}
                .schema=${this._personSchema()}
                .computeLabel=${this._label}
                .computeHelper=${this._helper}
                @value-changed=${(e: CustomEvent) => this._personChanged(idx, e)}
              ></ha-form>
              ${this._makeRow(idx)}
            </div>
          `,
        )}
        <div class="addrow">
          <button class="add" @click=${this._addPerson}>${this._t("b_add_person")}</button>
          <button class="add detect" @click=${this._autoDetect}>${this._t("b_detect")}</button>
        </div>
      </div>

      ${
        cals.length > 1 || this._config.calendars
          ? html`
              <div class="section-title">${this._t("s_calendars")}</div>
              <div class="cals">
                ${cals.map((c) => {
                  const meta = this._config.calendars?.[c] ?? {};
                  return html`
                    <div class="cal">
                      <div class="cal-head">
                        <span
                          class="pdot"
                          style="background:${meta.color || "var(--divider-color)"}"
                        ></span>
                        <span class="cal-name" title=${c}>${this._calName(c)}</span>
                        <input
                          class="cal-label"
                          type="text"
                          placeholder=${this._t("ph_label")}
                          .value=${meta.label ?? ""}
                          @change=${(e: Event) =>
                            this._setCalMeta(c, {
                              label: (e.target as HTMLInputElement).value || null,
                            })}
                        />
                      </div>
                      ${this._swatches(meta.color, (col) =>
                        this._setCalMeta(c, { color: col ?? null }),
                      )}
                      <div class="cal-extra">
                        <input
                          type="text"
                          placeholder=${this._t("ph_icon")}
                          .value=${meta.icon ?? ""}
                          @change=${(e: Event) =>
                            this._setCalMeta(c, {
                              icon: (e.target as HTMLInputElement).value || null,
                            })}
                        />
                        <input
                          type="text"
                          placeholder=${this._t("ph_title_field")}
                          .value=${meta.title_field ?? ""}
                          @change=${(e: Event) =>
                            this._setCalMeta(c, {
                              title_field: (e.target as HTMLInputElement).value || null,
                            })}
                        />
                      </div>
                      <label class="cal-private">
                        <input
                          type="checkbox"
                          .checked=${meta.private === true}
                          @change=${(e: Event) =>
                            this._setCalMeta(c, {
                              private: (e.target as HTMLInputElement).checked,
                            })}
                        />
                        ${this._t("cal_private")}
                      </label>
                      <label class="cal-private cal-route">
                        <input
                          type="checkbox"
                          .checked=${meta.route_by_prefix === true}
                          @change=${(e: Event) =>
                            this._setCalMeta(c, {
                              route_by_prefix: (e.target as HTMLInputElement).checked,
                            })}
                        />
                        ${this._t("cal_route")}
                      </label>
                      ${
                        meta.route_by_prefix
                          ? html`<label class="cal-private cal-route">
                                <input
                                  type="checkbox"
                                  .checked=${meta.strip_prefix === true}
                                  @change=${(e: Event) =>
                                    this._setCalMeta(c, {
                                      strip_prefix: (e.target as HTMLInputElement).checked,
                                    })}
                                />
                                ${this._t("cal_strip")}
                              </label>
                              <label class="cal-private cal-route">
                                <input
                                  type="checkbox"
                                  .checked=${meta.name_flags !== false}
                                  @change=${(e: Event) =>
                                    this._setCalMeta(c, {
                                      name_flags: (e.target as HTMLInputElement).checked,
                                    })}
                                />
                                ${this._t("cal_names")}
                              </label>`
                          : nothing
                      }
                    </div>
                  `;
                })}
                <div class="hint">
                  ${this._t("cal_hint_1")} <code>description</code> ${this._t("cal_hint_2")}
                  <code>summary</code> ${this._t("cal_hint_3")}
                </div>
              </div>
            `
          : nothing
      }

      <div class="section-title">${this._t("s_settings")}</div>
      <ha-form
        .hass=${this.hass}
        .data=${this._settingsData}
        .schema=${this._schema()}
        .computeLabel=${this._label}
        .computeHelper=${this._helper}
        @value-changed=${this._settingsChanged}
      ></ha-form>
    `;
  }

  static styles = css`
    .wizard {
      border: 1px dashed var(--divider-color);
      border-radius: 12px;
      padding: 20px 16px;
      display: flex;
      flex-direction: column;
      gap: 12px;
      text-align: center;
    }
    .wtitle {
      font-size: 17px;
      font-weight: 700;
    }
    .wtext {
      font-size: 13px;
      color: var(--secondary-text-color);
      line-height: 1.5;
    }
    .wtext.small {
      font-size: 12px;
    }
    .wbtn {
      border: 1px solid var(--divider-color);
      background: var(--secondary-background-color);
      color: var(--primary-text-color);
      border-radius: 10px;
      padding: 12px;
      cursor: pointer;
      font: inherit;
      font-size: 14px;
      font-weight: 600;
    }
    .wbtn.primary {
      background: var(--primary-color);
      color: var(--text-primary-color, #fff);
      border: none;
    }
    .presets {
      display: flex;
      gap: 8px;
      margin-bottom: 4px;
    }
    .presets button {
      flex: 1;
      border: 1px solid var(--divider-color);
      background: var(--secondary-background-color);
      color: var(--primary-text-color);
      border-radius: 999px;
      padding: 8px 10px;
      cursor: pointer;
      font: inherit;
      font-size: 12.5px;
      font-weight: 600;
    }
    .presets button:hover {
      border-color: var(--primary-color);
    }
    .looks {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(92px, 1fr));
      gap: 8px;
    }
    .look {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 4px;
      padding: 6px;
      border: 2px solid var(--divider-color);
      border-radius: 10px;
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color);
      cursor: pointer;
      font: inherit;
      font-size: 12px;
    }
    .look.on,
    .pal.on {
      border-color: var(--primary-color);
    }
    .mini {
      position: relative;
      width: 100%;
      height: 42px;
      border-radius: 6px;
      background: var(--secondary-background-color, #f5f5f5);
      overflow: hidden;
    }
    .mini-top {
      position: absolute;
      inset: 0 0 auto 0;
      height: 7px;
      background: var(--divider-color);
    }
    .mini-ev {
      position: absolute;
      left: 8%;
      width: 40%;
      border-left: 3px solid var(--c);
      border-radius: 3px;
      background: color-mix(in srgb, var(--c) 32%, transparent);
    }
    .mini-ev.r {
      left: 54%;
    }
    .mini-planner {
      background: #fbf8f1 radial-gradient(circle, #d6ccb6 1px, transparent 1.4px) 0 0 / 7px 7px;
    }
    .mini-planner .mini-ev {
      background: #fff;
      border-top: 2px solid var(--c);
      box-shadow: 0 1px 2px rgba(70, 50, 20, 0.25);
    }
    .mini-blueprint {
      background: #123a63 linear-gradient(rgba(198, 222, 255, 0.2) 1px, transparent 1px) 0 0 / 8px
        8px;
    }
    .mini-blueprint .mini-top {
      background: rgba(198, 222, 255, 0.35);
    }
    .mini-blueprint .mini-ev {
      background: transparent;
      outline: 1.5px solid var(--c);
      outline-offset: -1.5px;
      border-left: none;
    }
    .mini-aurora {
      background:
        radial-gradient(at 15% 10%, #c4b5fd 0, transparent 55%),
        radial-gradient(at 85% 90%, #fbcfe8 0, transparent 55%),
        radial-gradient(at 90% 5%, #99f6e4 0, transparent 50%), #f3f1fb;
    }
    .mini-aurora .mini-ev {
      border-radius: 6px;
      border-left: none;
      background: rgba(255, 255, 255, 0.7);
      box-shadow: inset 3px 0 0 var(--c);
    }
    .mini-concrete {
      background: #d9d6d0;
    }
    .mini-concrete .mini-top {
      height: 9px;
      background: linear-gradient(180deg, #a06a42, #7e4f2e);
    }
    .mini-concrete .mini-ev {
      border-radius: 0;
      background: #fbfaf7;
      box-shadow: 0 1px 0 rgba(0, 0, 0, 0.15);
    }
    .mini-night {
      background:
        radial-gradient(1px 1px at 10px 30px, #fff 50%, transparent 51%),
        radial-gradient(1px 1px at 70% 12px, #fff 50%, transparent 51%),
        linear-gradient(160deg, #0b1026, #1b1446);
    }
    .mini-night .mini-top {
      background: rgba(255, 255, 255, 0.12);
    }
    .mini-night .mini-ev {
      background: color-mix(in srgb, var(--c) 25%, #14183a);
      box-shadow: 0 0 6px color-mix(in srgb, var(--c) 60%, transparent);
    }
    .mini-clear {
      background: #f2f2f7;
    }
    .mini-clear .mini-top {
      background: rgba(118, 118, 128, 0.14);
      border-radius: 4px;
    }
    .mini-clear .mini-ev {
      background: color-mix(in srgb, var(--c) 16%, #fff);
      border-left: 2px solid var(--c);
      border-radius: 3px;
    }
    .mini-contrast .mini-ev {
      background: transparent;
      outline: 2px solid var(--c);
      outline-offset: -2px;
      border-left: none;
    }
    .palettes {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-top: 10px;
    }
    .pal {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 4px 10px 4px 6px;
      border: 2px solid var(--divider-color);
      border-radius: 999px;
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color);
      cursor: pointer;
      font: inherit;
      font-size: 12px;
    }
    .pal-dots {
      display: inline-flex;
    }
    .pal-dots i {
      width: 12px;
      height: 12px;
      border-radius: 50%;
      margin-left: -3px;
      border: 1.5px solid var(--card-background-color, #fff);
    }
    .color-row {
      display: flex;
      flex-direction: column;
      gap: 4px;
      margin-top: 10px;
    }
    .color-label {
      font-size: 12.5px;
      color: var(--secondary-text-color);
    }
    .section-title {
      font-weight: 600;
      font-size: 14px;
      margin: 14px 2px 8px;
    }
    .hint {
      font-size: 12px;
      color: var(--secondary-text-color);
      line-height: 1.4;
      padding: 2px 2px 0;
    }
    .persons,
    .cals {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .person,
    .cal {
      border: 1px solid var(--divider-color);
      border-radius: 10px;
      padding: 8px 10px 6px;
    }
    .person-head,
    .cal-head {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 4px;
    }
    .pdot {
      width: 12px;
      height: 12px;
      border-radius: 50%;
      flex: 0 0 12px;
    }
    .pidx {
      font-weight: 600;
      font-size: 13px;
      flex: 1;
    }
    .cal-name {
      font-weight: 600;
      font-size: 12.5px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .cal-private {
      display: flex;
      align-items: center;
      gap: 6px;
      margin-top: 4px;
      font-size: 13px;
    }
    .cal-extra {
      display: flex;
      gap: 6px;
      margin-top: 2px;
    }
    .cal-extra input {
      flex: 1;
      min-width: 0;
      border: 1px solid var(--divider-color);
      border-radius: 6px;
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color);
      font: inherit;
      font-size: 12px;
      padding: 4px 8px;
    }
    .cal-label {
      margin-left: auto;
      border: 1px solid var(--divider-color);
      border-radius: 6px;
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color);
      font: inherit;
      font-size: 12px;
      padding: 4px 8px;
      width: 130px;
    }
    .ptools {
      display: inline-flex;
      gap: 2px;
    }
    .icon {
      border: none;
      background: var(--secondary-background-color);
      color: var(--primary-text-color);
      border-radius: 6px;
      width: 26px;
      height: 26px;
      cursor: pointer;
      font-size: 14px;
      line-height: 1;
    }
    .icon:disabled {
      opacity: 0.4;
      cursor: default;
    }
    .icon.danger:hover {
      background: var(--error-color, #ff5252);
      color: #fff;
    }
    .swatches {
      display: flex;
      flex-wrap: wrap;
      gap: 5px;
      margin: 2px 0 6px;
    }
    .swatch {
      width: 22px;
      height: 22px;
      border-radius: 50%;
      border: 2px solid transparent;
      cursor: pointer;
      padding: 0;
    }
    .swatch.on {
      border-color: var(--primary-text-color);
      box-shadow: 0 0 0 2px var(--card-background-color, #fff) inset;
    }
    .swatch.none {
      background: var(--secondary-background-color);
      color: var(--secondary-text-color);
      font-size: 11px;
      font-weight: 700;
      line-height: 1;
    }
    .mkrow,
    .mkform {
      display: flex;
      flex-wrap: wrap;
      align-items: flex-end;
      gap: 8px;
      margin-top: 8px;
    }
    .mkform label {
      display: flex;
      flex-direction: column;
      gap: 2px;
      flex: 1 1 180px;
      font-size: 12px;
      color: var(--secondary-text-color);
    }
    .mkform input {
      font: inherit;
      font-size: 14px;
      padding: 6px 8px;
      border-radius: 6px;
      border: 1px solid var(--divider-color);
      background: var(--card-background-color);
      color: var(--primary-text-color);
    }
    .mk {
      font: inherit;
      font-size: 13px;
      padding: 6px 12px;
      border-radius: 999px;
      border: 1px dashed var(--divider-color);
      background: transparent;
      color: var(--primary-text-color);
      cursor: pointer;
    }
    .mk.primary {
      border-style: solid;
      background: var(--primary-color);
      color: var(--text-primary-color, #fff);
    }
    .mkerr {
      flex-basis: 100%;
      color: var(--error-color, #db4437);
      font-size: 12.5px;
    }
    .mkhint {
      flex-basis: 100%;
      font-size: 12px;
      color: var(--secondary-text-color);
    }
    .addrow {
      display: flex;
      gap: 8px;
    }
    .addrow .add {
      flex: 1;
    }
    .add.detect {
      border-style: solid;
    }
    .add {
      border: 1px dashed var(--divider-color);
      background: transparent;
      color: var(--primary-color);
      border-radius: 10px;
      padding: 10px;
      cursor: pointer;
      font: inherit;
      font-size: 13px;
      font-weight: 600;
    }
  `;
}

customElements.define("ha-family-board-card-editor", FamilyBoardCardEditor);
