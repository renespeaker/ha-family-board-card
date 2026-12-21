# Family Board Card

**English** · [Deutsch](README.de.md)

![Family Board Card – day view](docs/preview-day-en.png)

<table>
<tr>
<td valign="top"><b>Now</b> – the wall tablet at a glance: who is doing what, and what comes next<br><img src="docs/preview-now-en.png" alt="Family Board Card – Now"></td>
<td valign="top"><b>Week</b> – everyone's week, with weather and family events under each day<br><img src="docs/preview-week-en.png" alt="Family Board Card – Week"></td>
</tr>
<tr>
<td valign="top"><b>Month</b> – holidays, bin days and everyone's plans in one grid<br><img src="docs/preview-month-en.png" alt="Family Board Card – Month"></td>
<td valign="top"><b>Timeline</b> – people as rows, the day running left to right<br><img src="docs/preview-timeline-en.png" alt="Family Board Card – Timeline"></td>
</tr>
<tr>
<td valign="top"><b>Agenda</b> – a list for the phone that opens on today<br><img src="docs/preview-agenda-en.png" alt="Family Board Card – Agenda"></td>
<td valign="top"><b>On the phone</b> – your own column first, the pin board folded, avatars to pick who is shown<br><img src="docs/preview-phone-en.png" alt="Family Board Card – On the phone"></td>
</tr>
<tr>
<td valign="top"><b>Dark mode</b> – follows your Home Assistant theme<br><img src="docs/preview-dark-en.png" alt="Family Board Card – Dark mode"></td>
<td valign="top"><b>Night screen</b> – calm and dim from `night_start` to `night_end`; a tap wakes the board<br><img src="docs/preview-night-en.png" alt="Family Board Card – Night screen"></td>
</tr>
<tr>
<td valign="top"><b>Rides</b> – who drives whom: “🚗 Ben” on the pick-up, and a warning when the driver is busy<br><img src="docs/preview-rides-en.png" alt="Family Board Card – Rides"></td>
<td valign="top"><b>Photo screensaver</b> – family photos from a Media folder with a large clock; a tap brings the board back<br><img src="docs/preview-saver-en.png" alt="Family Board Card – Photo screensaver"></td>
</tr>
<tr>
<td valign="top"><b>Phone and wall tablet</b> – pin board, a message from the phone, and a 📣 button per person<br><img src="docs/preview-companion-en.png" alt="Family Board Card – Phone and wall tablet"></td>
<td valign="top"><b>Where everyone really was</b> – today's real places under the plan in the timeline<br><img src="docs/preview-presence-en.png" alt="Family Board Card – Where everyone really was"></td>
</tr>
<tr>
<td valign="top"><b>To-dos, lists and meals</b> – tick off on the board, the meal of the day on top, shopping and household lists below<br><img src="docs/preview-tasks-en.png" alt="Family Board Card – To-dos, lists and meals"></td>
<td valign="top"><b>Tasks view</b> – a column per person: overdue, today, coming up<br><img src="docs/preview-tasks-view-en.png" alt="Family Board Card – Tasks view"></td>
</tr>
<tr>
<td valign="top"><b>Simple mode</b> – big type and big targets for grandparents and children (`simple`)<br><img src="docs/preview-simple-en.png" alt="Family Board Card – Simple mode"></td>
<td valign="top"><b>QR code in the event</b> – scan it to add the event to your phone, or to find the way (`event_qr`)<br><img src="docs/preview-qr-en.png" alt="Family Board Card – QR code in the event"></td>
</tr>
<tr>
<td valign="top"><b>Planner</b> – a dotted notebook page, index cards<br><img src="docs/preview-style-planner-en.png" alt="Family Board Card – Planner"></td>
<td valign="top"><b>Blueprint</b> – an architect's drawing<br><img src="docs/preview-style-blueprint-en.png" alt="Family Board Card – Blueprint"></td>
</tr>
<tr>
<td valign="top"><b>Aurora</b> – colour clouds behind frosted glass<br><img src="docs/preview-style-aurora-en.png" alt="Family Board Card – Aurora"></td>
<td valign="top"><b>Concrete & wood</b> – calm materials, a wooden header<br><img src="docs/preview-style-concrete-en.png" alt="Family Board Card – Concrete & wood"></td>
</tr>
<tr>
<td valign="top"><b>Night sky</b> – stars and glowing edges<br><img src="docs/preview-style-night-en.png" alt="Family Board Card – Night sky"></td>
<td valign="top"><b>High contrast</b> – outlines, colour-blind safe<br><img src="docs/preview-style-contrast-en.png" alt="Family Board Card – High contrast"></td>
</tr>
<tr>
<td valign="top"><b>Clear</b> – a calm system look with inset panels and a segmented switch<br><img src="docs/preview-style-clear-en.png" alt="Family Board Card – Clear"></td>
<td valign="top"><b>Clear, dark</b> – follows Home Assistant's dark mode<br><img src="docs/preview-style-clear-dark-en.png" alt="Family Board Card – Clear, dark"></td>
</tr>
<tr>
<td valign="top"><b>Your Home Assistant theme</b> – any installed theme for this card only (`ha_theme`), here with dates in the week view<br><img src="docs/preview-style-theme-en.png" alt="Family Board Card – Home Assistant theme"></td>
<td></td>
</tr>
</table>

A family calendar — a “who is where, when” board — for [Home Assistant](https://www.home-assistant.io/). People are columns across the top (with the avatar from their `person.*` entity), time runs down the left. The card shows at a glance which activities happen at the same time in different places — for up to 10 people.

- **Day view** – people as columns, a shared time axis, now line; **overlapping events** are placed side by side.
- **Week view** – weekdays as rows, people as columns, compact event chips.
- **Month view** – classic month grid with colored events per person; clicking a day jumps into the day view.
- **Agenda / list view** – chronological list of events grouped by day; ideal on a phone.
- **Due tasks** – optionally the board shows open `todo.*` tasks that are due today or overdue as chips in the all-day row and in the agenda. Works with any todo integration (Apple Reminders, Todoist, Google Tasks, Bring!, local lists) and **needs no second card**; assign no lists and you will never notice the feature.
- **Tasks on the board** – with `task_check: true` every task gets a box: a tap checks it off in its list, “Undo” brings it back. A “＋ Task” field under each person adds a task for the day shown (into the first of their lists that keeps due dates). `show_overdue: true` shows “2 overdue” next to the title until everything is done. With `auto_icons` tasks get their emoji too – 🦷, 🎒, 🧸 – so children who cannot read yet find theirs.
- **Tasks view** – add `tasks` to `views` for a page of its own: a column per person with every open task, grouped into overdue, today, coming up and without a date. Check off with undo, add a task at the bottom of each column; the `lists` sit below.
- **Lists side by side** – `lists: [todo.shopping, todo.household]` puts any todo lists (Bring!, local, Todoist …) next to each other below the day view: check off with undo, add an item right there.
- **Hand out list items by name** – with `lists_by_name: true`, an item such as “Mia: take out the bins” on one of the `lists` shows as Mia's task – on the board and in the tasks view, without the name. A person's `claim_prefix` works too (“M: water the plants”). Ticking it off ticks it off on the shared list.
- **Meal plan** – `meal_calendars` takes the calendar of your meal plan (the Mealie meal plan calendars or a local calendar). The meal of the day comes first with 🍽; a tap shows the description and the ingredients – bullet lines, or the lines under “Ingredients:”. With `shopping_list: todo.shopping` one tap puts the ingredients that are missing on the list; what is already there is skipped. With the Mealie integration, `mealie_entry` fetches the ingredients from the meal's recipe when its notes list none.
- **New event by sentence** – `quick_add: true` adds a ＋ button: type “Ben football Saturday 11am”, “Mia swimming every Tuesday 5:30pm” or “Dentist Zoé 8.1. 9:15” (German or English) and the usual new-event dialog opens filled in – person, day, time, repeat and title – to check and save. Runs entirely in the card, no AI, no cloud.
- **Dates from a letter** – `ai_import: ai_task.…` (or `true` for the default AI Task entity) adds a 📄 button: paste a school letter or an e-mail, Home Assistant's AI Task finds the dates, and you tick, assign a person and save. Nothing is saved before you have checked it. Administrators can also take a photo of the letter; it is uploaded to the media folder for the AI and removed again right after. Needs an AI Task entity in Home Assistant; text and photo go to the AI service you have set up there.
- **Simple mode** – `simple: true` is one switch for a tablet at the grandparents' or in the children's room: big type and big targets, only the now, day and tasks views, nobody edits – looking and ticking off is all. Emoji for events and tasks and the check boxes come on by themselves (turn them off with `auto_icons: false` / `task_check: false`).
- **Only who is here** – a person's column folds away while they are not around: `present_entity` follows any entity (an `input_boolean` “Mia is with us”, a `person`, an `input_select` with `present_state: [Dad]`), and `present_from` + `present_every` follow a week rhythm for alternating care or weekly commuters (`present_from: 2027-01-04`, `present_every: 2` = every other week from that week on, as shown on the board). A tap on the header still brings the column back.
- **QR code in the event** – with `event_qr: true` an event's dialog shows a QR code: scanned with a phone it adds the event to that phone's own calendar, or opens the way to its place.
- **Own background picture** – `background_image` puts a picture behind the board (`/local/…` or a picture from the media folder, `media-source://…`); `background_dim` (default 70 %) lays the card colour over it so the text stays readable.
- **Lock** – `lock: true`: users who are not administrators can look and check off, but cannot create, move, edit or delete events or add tasks. Meant for the tablet in the hallway; lists and the pin board stay open.
- **Morning briefing** – an automation template sends each person a push every morning: today's events, due tasks, weather and dinner, with a button that checks off the first task (see “Phone and wall tablet”).
- **Slim header** – `slim_header` moves the weekday buttons onto the navigation line and puts the avatar next to the name: about 40 px less header, more room for the day.
- **Can start on another day** – `day_offset` shifts the day and timeline views by N days (`1` = tomorrow). Meant for displays that should show the day ahead – an e-paper panel in the hallway, say.
- **Day check** – optional warning chips above the day and timeline views: one person booked twice, an unsupervised gap between two events (the pick-up!), or everyone out at the same time (“nobody home”). Windows that are already over disappear on their own.
- **Phone and wall tablet** – the board works together with the Home Assistant companion app:
  - **Pin board** – `pinboard: todo.pinboard` shows a to-do list as sticky notes on the wall. Anyone adds a note from the phone, by voice or from the wall itself; a tap on ✓ ticks it off.
  - **Messages to a phone** – give a person their phone (`notify`, or `auto` to find it through the person) and a 📣 button appears: “🍽️ Dinner's ready”, “📞 Please call” or your own `ping_topics`. “When are you home?” comes with answer buttons and a text field.
  - **Do not disturb** – `dnd_entity` per person takes the do-not-disturb sensor (Android) or focus sensor (iOS) of the companion app: 🔕 shows on the board, the 📣 menu says so and messages arrive quietly. A topic with a leading `!` (e.g. `"! 🆘 Please call right now"`) is sent as a critical alert that rings anyway. **This is no replacement for an emergency call** – notifications can be late or lost.
  - **Haptics** – in the Home Assistant app, checking off, saving and sending give a short vibration.
  - **Made for the phone** – on a phone screen the board keeps the plan in view: the pin board folds into one “📌 3 notes” button, the status row makes room in the day, week and timeline views (the columns say the same), the view tabs fade at the edge where more wait and bring the chosen one into sight, and check boxes and arrows take a finger-sized touch area.
  - **Pick whose plans are shown** – `person_filter: true` puts the avatars above the board: a tap shows only that person, a second tap adds one more, “All” brings everyone back. Each phone keeps its own pick.
  - **My own plans first** – `show_me: first` puts the column of whoever is logged in to Home Assistant first, `show_me: only` shows it alone (everyone can still pick others with `person_filter`). The card finds the person by the Home Assistant user linked to it; a wall tablet with its own user keeps showing everyone.
  - **Kids' phone battery** – add the companion app's battery sensor to `badges` (e.g. `sensor.mias_phone_battery_level`) and it shows as a chip under the person.
  - **Wall messages** – `message_entity: input_text.…` shows “Ben: home at 6:30, traffic” big on the wall, also on the screensaver. Answers from the phone land there through the included automation template; anyone can also write into the helper from the app.
  - **Where everyone really was** – `show_presence: true` adds “since 17:10” to the status, and the timeline draws today's real places under the plan: home, away, school, office.
  - **Arrival time** – `eta` per person (a travel-time sensor) shows “home in 12 min” while they are away.
  - **Ride reminders** – `ride_push: 15` sends the driver a push 15 minutes before a pick-up, with a running countdown on Android; it disappears when the driver leaves home.
- **Birthdays with age** – with `birthday_age: true`, a birthday with the year of birth in its title – “Grandma’s birthday (1946)”, “Max *2019” – shows as “Grandma’s birthday (turns 80)”, in every view and in the countdown chips. Only the display changes; the calendar keeps its title.
- **Private events** – events whose title or description contains a `private_patterns` entry (e.g. `#private`), or every event of a calendar marked `private: true`, show only “🔒 Private” and the time. Place and notes stay hidden, the event cannot be opened or dragged, and the browser cache keeps no details. The time still counts for the day check.
- **Rides** – mark the people who drive with `driver: true`. Events such as “Pick up Mia” or “Ben: drop off Leon” become rides: the driver named in the event takes it, otherwise the owner if they drive. The event shows “🚗 Ben”, and the day check warns when nobody drives (“🚗 ?”) or the driver has something else at that time. `ride_patterns` sets your own words.
- **“Still at home”** – with `late_warning` (minutes) the board warns when someone has an event with a place coming up and Home Assistant still sees them at home: “🚪 Anna still at home – Dentist 10:30” in the day check and in the now view. Uses the `person.*` entity; events without a place or at home are left out.
- **“Now / next” bar** – optional highlight row above the views: per person, what is running right now (with a pulsing dot) or what is coming next (incl. countdown) – made for the wall tablet.
- **Now view** – a calm full-card glance for a wall tablet or a small display: large clock and date, and per person what is running right now (with progress), today's all-day events and what comes next (“in 25 min”, “16:30”, “Tomorrow 08:00”). Opt-in: add `now` to `views`, or set `view: now`. Combined with `auto_return` the tablet always falls back to it. With `night_start` / `night_end` the wall tablet turns into a calm, dark night screen – big clock and what comes first tomorrow – and a tap wakes it, or a motion sensor (`night_wake_entity`) as soon as someone walks by. With `screensaver_media` (a folder from Media, e.g. `media-source://media_source/local/photos`) the board turns into a photo slideshow with a large clock after a while without touch; a tap brings the board back. With `countdowns` (keywords such as `holiday`, `birthday`) coming events that match show as chips – “🏖️ Holiday in 12 days”, up to `countdown_days` (default 60) ahead.
- **Accessible** – fully usable by keyboard (arrow keys in the tab lists, focus moves into the dialog and stays there until Esc), and screen readers announce events with title, time and person. Checked with axe-core in every view.
- **Auto icons** – optionally every event gets a matching emoji by keyword (doctor → 🩺, sport → 🏃, birthday → 🎂, school → 🎒 …); custom rules possible. Titles that already contain an emoji stay untouched.
- **Timeline view** – people as rows on the left, time running horizontally: events as bars on a timeline (Gantt style); overlapping events stack into sub-rows.
- **Pick your views** – choose in the editor which switchers (now/day/timeline/week/month/agenda/tasks) appear.
- **Week navigation** – page back and forth, a click on the date range jumps back to “today”. With `swipe: true`, a swipe on a touch screen pages too: a day in the day view and timeline, a week in the week view and agenda, a month in the month view. Where the board itself scrolls sideways (a wide timeline on a phone), scrolling wins.
- **Theme-aware** – picks up the colors and fonts of the active dashboard theme (uses HA CSS variables throughout).
- **Search** – `show_search: true` adds a 🔍 button: type a word and the board shows only events that contain it – in the title, place, notes or the person's name, case and accents ignored, several words all have to match. The status bar and warnings step aside while searching, reminders keep running, private events are never found.
- **Ready-made designs** – `style: planner | blueprint | aurora | concrete | night | contrast | clear` turns the board into a complete design: a drawn scene behind it (a dotted notebook page, an architect's blueprint, colour clouds behind frosted glass, concrete with a wooden header, a starry sky), its own colours, type and event cards. `clear` is a calm system look – grouped background, inset panels, a translucent header and a segmented view switch – in light and dark, following Home Assistant's mode. No photos are loaded – everything is drawn in a few kilobytes. `palette` picks the person colours (`pastel`, `vivid`, `earth`, `colorblind`, `system`), `ha_theme` gives the card any installed Home Assistant theme (independent of the dashboard), and `accent_color`, `now_color` and `background_color` set single colours; text stays readable on any background. All of it is picked from tiles in the editor.
- **Configurable** – 15/30/60 min grid, day window, weekend on/off, color by person or location, auto refresh.
- **Drag & drop** – in the day view, drag events to move them (time) and drag the bottom edge to change the duration; snaps to the time grid and writes straight back to the calendar – **only** for writable calendars and single events (no series).
- **Manage events** – create/edit/delete right in the card, **but only** for calendars that support it (Local Calendar, CalDAV …). Read-only calendars (e.g. ICS subscriptions) are detected automatically and shown read-only. New events can repeat (**every day, week, two weeks, month or year**, optionally until a date) – "football every Tuesday" is one entry. Recurring events: choose **“this event only / this and following”** when editing. **One event for several people:** the new-event dialog shows “Also for” with everyone else whose calendar the card may write to – tick them and the event goes into each of their calendars (a parents' evening for both parents). If one calendar refuses it, the others keep it and the dialog names who is missing.
- **Several calendars per person** – e.g. work + private in one column (selectable in the editor).
- **Family calendars** – calendars that belong to everyone (public holidays, school holidays, bin collection) go into `family_calendars`. Their events appear as a band above the people in the day, timeline and now views, under the weekday in the week view, in the month cells and in the agenda – and never count as a double booking. Icon and color come from the `calendars:` mapping (e.g. `mdi:trash-can`).
- **Robust event logic** – all-day events (exclusive end), events across midnight and multi-day events are split onto the correct days; time zones are respected.
- **Multilingual & localized** – texts in English, German, Dutch, French and Spanish, weekday names and clock format (12/24 h) from the HA locale; relative days (“Today/Tomorrow”).
- **Everyday polish** – past events dimmed, coloring by calendar, open a location straight in the maps app, hide noisy events by pattern.
- **Live progress & countdown** – running events show a progress bar (can be turned off), upcoming ones show “in 20 min” in the agenda; updates every minute.
- **Live updates, instant start** – on Home Assistant 2026.5 or newer the board subscribes to its calendars: an appointment added on a phone appears on the wall tablet right away, without waiting for the refresh. After a reload the last known events show at once while the fresh ones load (kept per board in the browser, at most a day old). Older Home Assistant versions keep refreshing as before.
- **Weather** – daily forecast from a `weather.*` entity (HA location, not the event address): icon with high/low in the day, timeline and agenda headers, icon + high next to each weekday in the week view, icon in the month cells.
- **Busy days stay readable** – if more events overlap than `max_columns` allows, the extra columns are collapsed into a “+N” chip (click opens the agenda) instead of shrinking into unreadable slivers.
- **Long events as a background band** – long-running events (after-school care, “free play”) beyond a configurable length run as a subtle full-width band behind the column instead of squeezing the short events sideways. The real appointments get the full width.
- **Auto-fit height** – optionally the day view adapts to the available card height so that start–end hour are fully visible without scrolling (ideal for wall tablets / kiosk).
- **Fills the screen** – person columns grow with the card width (panel view / wide cards); with `full_height` every view (day, timeline, week, month, agenda) reaches the bottom of the screen. Column width, axis width and spacing are configurable.
- **Tentative events** – events whose title matches a `tentative_patterns` pattern are drawn dashed and slightly translucent (opt-in; the calendar status is deliberately not evaluated).
- **Entity badges per person** – any entities (phone battery, sensors …) as small chips below the person header; a click opens the more-info dialog.
- **Kiosk mode** – optionally return to the start view and to “today” after X minutes of inactivity; larger touch targets on touch devices.
- **Visual editor 2.0** – no YAML at all: first-run wizard, one-click profiles (🖥️ wall tablet / 📱 phone / 🧩 default), expandable topic groups with helper texts, palette picker per person **and per calendar** (incl. label), fine-tuning sliders (font size, corner radius, opacity) – fields only appear when the matching view is active. Administrators can create a new calendar or to-do list for a person right there (“＋ New calendar”, “＋ New to-do list”): it is set up as a Local Calendar or Local To-do in Home Assistant and put on the person.
- **⚡ Zero-config start** – when added, the card detects all `person.*` entities and links matching calendars by name; you can re-run it any time via “✨ Detect automatically” in the editor.
- **Person toggle** – clicking a person header hides that person temporarily (the column collapses to the avatar); a second click brings it back. Works in every view.
- **Event clean-up** – allow list (`show_patterns`), title replacement (`replace_patterns`, `"search => replacement"`) and duplicate filter (`filter_duplicates`, the same event in several calendars only once).
- **Multi-day events** – segments show “(2/5)” so it is clear which day of the run this is.
- **Calendar mapping** – with `calendars:` every calendar gets a fixed color, its own label, an **mdi icon** in front of the title and optionally a different **title field**.
- **Title from another field** – school timetable feeds often put the subject into `description` while `summary` only says “Homeroom”: `title_field: description` finally shows “Maths” instead of the same text three times.
- **Free choice of map link** – `map_url` with the `{location}` placeholder (Google Maps, Apple Maps, OpenStreetMap …), the default stays Google Maps.
- **Compact mode** – one switch (`compact`) for smaller fonts and tighter spacing instead of adjusting three sliders.
- **People hidden on start** – `hidden: true` per person; the column starts collapsed and a click on the header brings it back.

> Status: **v0.32 – complete family day planning: 6 views, write access, auto layout (trim/fit/full height), background bands, badges, kiosk mode, mobile optimized, fully localized card *and* editor.**

**Guides:** [Connecting your calendars](docs/guide-calendars.md) · [Setting up a wall tablet](docs/guide-wall-tablet.md)

## Installation (HACS)

The card is part of the official HACS store:

1. Open HACS → search for **Family Board Card** → install.
2. In storage mode the Lovelace resource is registered automatically as `/hacsfiles/ha-family-board-card/ha-family-board-card.js` (in YAML mode add it manually).
3. Add the card to a dashboard: `type: custom:family-board-card` — or simply pick “Family Board Card” in the card picker.

### Manually (quick test without HACS)

Copy `dist/ha-family-board-card.js` to `config/www/` and add it as a resource:

```yaml
url: /local/ha-family-board-card.js
type: module
```

## Configuration

```yaml
type: custom:family-board-card
title: Family board # optional, custom card title
view: day           # day | timeline | week | month | agenda
time_grid: 30       # 15 | 30 | 60
start_hour: 6
end_hour: 22
show_weekends: true
show_now_line: true
color_by: person      # person | location | calendar
hour_height: 64       # pixels per hour (40–96), day view
refresh_interval: 300 # seconds; 0 = off
persons:
  - name: Anna
    person: person.anna     # avatar (entity_picture) + live status
    calendar: calendar.anna # source of the events
    color: '#8B7CF6'        # optional, otherwise the default palette
  - name: Ben
    person: person.ben
    calendar:               # several calendars per person are possible
      - calendar.ben_work
      - calendar.ben_private
```

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `persons` | list | – | 1–10 people with `name`, `person`, `calendar` (string **or list**), optionally `color`, `badges` (entities as chips), `hidden` (starts collapsed), `driver` (drives: rides get assigned to them) `title_prefix` (only events whose title starts with it or names it in a joint flag like `R+B`; several separated by `;` – see below), `claim_prefix` (takes events with this title prefix from shared calendars, see below), `notify` (the phone: `mobile_app_…` or `auto`) and `eta` (travel-time sensor) |
| `persons[].tasks` | string/list | – | `todo.*` list(s) of this person; tasks due today and overdue ones appear as chips (day view + agenda). Without it the card queries no list at all |
| `persons[].dnd_entity` | entity | – | The phone's do-not-disturb / focus sensor: 🔕 on the board, pings arrive quietly |
| `persons[].present_entity` | entity | – | The column folds away while this entity says “not here” (`off`, `not_home`, `0` …); `present_state` lists own “here” states |
| `persons[].present_from` / `present_every` | date / number | – / `2` | Week rhythm: here in the week of that date and then every N weeks |
| `hide_empty_persons` | boolean | `false` | Week view: hide people without events in that week |
| `week_dates` | boolean | `false` | Week view: show the date under the weekday (e.g. Mo / 26.11.) |
| `show_alerts` | boolean | `false` | Day check above the day/timeline views: double bookings, care gaps and “nobody home” as chips |
| `late_warning` | number | `0` | “Still at home” warning: minutes before an event with a place, while the person’s `person.*` is still `home` (0 = off) |
| `pinboard` | entity | – | `todo.*` list shown as sticky notes (open items); add and tick off on the wall |
| `message_entity` | entity | – | `input_text.*` whose text (“Name: text”) shows big on the wall; see “Phone and wall tablet” below |
| `message_hours` | number | `3` | How long a wall message stays visible |
| `show_presence` | boolean | `false` | “since 17:10” in the status, and today's real places as a strip in the timeline |
| `person_filter` | boolean | `false` | avatars above the board pick whose plans are shown; each device keeps its pick |
| `show_me` | `first` \| `only` | – | the logged-in Home Assistant user's own person comes first, or alone |
| `ping_topics` | list | dinner, call, groceries, when home? | Topics of the 📣 button; a leading `?` asks for an answer, a leading `!` sends a critical alert (no emergency-call replacement) |
| `ride_push` | number | `0` | Minutes before a ride to send the driver a push (needs `driver` and `notify`) |
| `gap_min` | number | `60` | How many minutes a gap between two of a person's events must reach to be flagged (0 = off) |
| `show_focus` | boolean | `false` | “Now / next” bar per person above the views |
| `show_search` | boolean | `false` | A search button: shows only events whose title, place, notes or person contain the text (in the period shown) |
| `show_tasks` | boolean | `true` | Show the people's to-dos at all (chips, tasks view, counter); `false` hides them without removing the lists |
| `task_check` | boolean | `false` | A box next to each task checks it off (with undo); “＋ Task” adds one for the day shown |
| `show_overdue` | boolean | `false` | “2 overdue” next to the title while tasks are overdue |
| `lists` | list | – | `todo.*` lists side by side below the day and timeline views; check off and add |
| `lists_by_name` | boolean | `false` | items such as “Mia: …” on the `lists` show as that person's tasks |
| `meal_calendars` | string/list | – | Calendar(s) with the meal plan; shown first with 🍽, a tap shows recipe and ingredients |
| `shopping_list` | entity | – | `todo.*` list the missing ingredients of a meal go into |
| `mealie_entry` | string | – | Config entry of the Mealie integration: ingredients from the meal's recipe when its notes list none |
| `quick_add` | boolean | `false` | ＋ button: a new event from a sentence (“Ben football Saturday 11am”), opened to check |
| `ai_import` | entity/boolean | – | 📄 button: dates from a pasted letter via Home Assistant's AI Task (`ai_task.*` or `true`) |
| `simple` | boolean | `false` | Big type, only now/day/tasks, no editing; icons and check boxes on |
| `lock` | boolean | `false` | Only administrators change events and add tasks; everyone can still check off |
| `drag_drop` | boolean | `true` | Move / resize events in the day view by dragging (writable single events only) |
| `auto_icons` | boolean | `false` | Prepend an emoji per event based on keywords |
| `icon_patterns` | list | – | Custom icon rules, e.g. `["Grandma => 👵"]` |
| `auto_return` | number | `0` | Kiosk: return to the start view / today after X minutes without a touch (0 = off) |
| `title` | string | – | Custom card title (default: localized “Family board”) |
| `view` | string | `day` | Start view: `now`, `day`, `timeline`, `week`, `month` or `agenda` |
| `views` | list | all except `now` and `tasks` | Which views appear in the switcher, e.g. `[now, day, agenda, tasks]` |
| `time_grid` | number | `30` | Time axis grid in minutes |
| `start_hour` | number | `6` | First visible hour |
| `end_hour` | number | `22` | Last visible hour |
| `show_weekends` | boolean | `true` | Show Sat/Sun |
| `show_now_line` | boolean | `true` | Current time as a line |
| `color_by` | string | `person` | Color by `person`, `location` or `calendar` |
| `dim_past` | boolean | `true` | Dim events that are already over |
| `hide_patterns` | list | – | Hide events whose title contains one of the patterns (e.g. `["Free", "Private"]`) |
| `show_patterns` | list | – | Allow list: only show events whose title contains one of the patterns |
| `replace_patterns` | list | – | Clean up titles: `"search => replacement"` (without `=>` the text is removed) |
| `hide_past` | boolean | `false` | Agenda: skip the days before today so the list starts at today (a week you paged back to still shows everything) |
| `filter_duplicates` | boolean | `false` | Show identical events (title + time) only once per person and in the agenda |
| `calendars` | map | – | Per calendar `color`, `label`, `icon` (mdi), `title_field`, `private: true` (every event shows only “Private”), `route_by_prefix: true` (hands events to the people whose flag or name they carry), `strip_prefix: true` and `name_flags: false` – all editable in the editor |
| `compact` | boolean | `false` | Compact layout: smaller fonts and tighter spacing |
| `style` | string | `classic` | Ready-made design: `classic` (your HA theme), `planner`, `blueprint`, `aurora`, `concrete`, `night`, `contrast`, `clear` (light and dark follow Home Assistant) |
| `palette` | string | `default` | Person colours: `default`, `pastel`, `vivid`, `earth`, `colorblind`, `system` (the `contrast` style uses `colorblind`, `clear` uses `system` unless set) |
| `ha_theme` | string | – | An installed Home Assistant theme for this card only, e.g. `Catppuccin Mocha`; its light/dark part follows HA. Applies to the `classic` style; `accent_color` & co. still win |
| `background_image` / `background_dim` | string / number | – / `70` | Picture behind the board (`/local/…` or `media-source://…`) and how much of the card colour lies over it (%) |
| `event_qr` | boolean | `false` | QR code in the event dialog: add the event to a phone's calendar, or the way to its place |
| `accent_color` / `now_color` / `background_color` | colour | – | `#rrggbb` for the highlight, the now line and the card background; text switches to dark or light to stay readable |
| `map_url` | string | Google | Template for the location link, `{location}` is substituted, e.g. `https://maps.apple.com/?q={location}` |
| `event_size` | number | – | Font size of the event titles in px (editor slider, sets `--fb-event-size`) |
| `radius` | number | – | Corner radius of the event blocks in px (sets `--fb-radius`) |
| `past_opacity` | number | – | Opacity of past events in % (sets `--fb-past-opacity`) |
| `show_progress` | boolean | `true` | Progress bar on the running event |
| `countdowns` | list | – | Now view: keywords (e.g. `[holiday, birthday]`); coming events whose title matches show as “in 12 days” chips |
| `countdown_days` | number | `60` | How many days ahead countdowns look |
| `family_calendars` | list | – | `calendar.*` entities for everyone (holidays, bin collection …), shown above the people |
| `weather_entity` | string | – | `weather.*` entity for the daily forecast (HA location) |
| `show_weather` | boolean | `true`* | Show the weather in the views (*only takes effect when `weather_entity` is set) |
| `hour_height` | number | `64` | Height of one hour in px (40–96) – scales the day view (wall tablet); with `fit_height` this is the upper bound |
| `hour_width` | number | `96` | Timeline view: width of one hour in px (48–240) |
| `fit_height` | boolean | `false` | Shrink the day view automatically so that start–end hour are fully visible without scrolling (wall tablet / kiosk) |
| `full_height` | boolean | `false` | Stretch every view to the bottom of the screen (panel / wall tablet view); otherwise the height caps below apply (58–62 %) |
| `trim_hours` | boolean | `true` | Day view: cut away empty hours at the edges so the busy part of the day gets the full height (min. 6 h window; `start_hour`/`end_hour` stay the outer bounds) |
| `col_min_width` | number | `120` | Minimum width (px) per person column, below that the board scrolls horizontally; above it the columns grow with the card width |
| `background_hours` | number | `3` | Timed events from this length (hrs.) on are drawn as a subtle background band instead of a column; `0` = off |
| `max_columns` | number | `3` | Max. side-by-side columns per person/day; with more overlaps a “+N” chip appears (1–8) |
| `tentative_patterns` | list | – | Mark events with a matching title pattern as tentative (dashed / translucent) |
| `private_patterns` | list | – | Text in title or description that makes an event private: only “Private” and the time are shown |
| `birthday_age` | boolean | `false` | Birthdays with a year of birth (“(1946)”, “*1946”) show the age they turn |
| `ride_patterns` | list | pick up, drop off, ride, abholen, bringen … | Words that make an event a ride (whole words). Only used once a person has `driver: true` |
| `day_offset` | number | `0` | Day/timeline view starts N days off: `1` = tomorrow, `-1` = yesterday. The shift crosses the week boundary correctly and survives `auto_return` (for e-paper and info displays) |
| `slim_header` | boolean | `false` | Slim header: the weekday buttons move onto the navigation line and the avatar sits next to the name – saves about 40 px of height |
| `first_day` | string | `monday` | Week starts on `monday`, `sunday` or `today` – a rolling week: today and the next six days, so a wall tablet on Sunday already shows the coming week (the month grid keeps Monday columns) |
| `night_start` / `night_end` | time | – | Night screen between these times (e.g. `"21:00"` / `"06:30"`): a dark, dimmed clock with what comes next; a tap wakes the board for `auto_return` minutes (at least 2). Both needed |
| `night_wake_entity` | entity / list | – | Motion or presence sensor(s): while one reports `on` the night screen stays awake, and for `auto_return` minutes (at least 2) after |
| `screensaver_media` / `screensaver_after` / `screensaver_interval` | text / number / number | – / `10` / `20` | Photo slideshow with clock from a Media folder after `screensaver_after` minutes without touch, `screensaver_interval` seconds per photo. A tap (or Enter) shows the board again; the night screen takes precedence |
| `swipe` | boolean | `false` | Touch screens: swipe left/right for the next/previous day, week or month (on by default in the wall-tablet and phone profiles) |
| `scroll_to_now` | boolean | `true` | Scroll to “now” on load: the day view to the current time, the timeline horizontally to the now line, the agenda to today's section (or the next day with events when today has none) |
| `refresh_interval` | number | `300` | Auto refresh of the events in seconds (0 = off); additionally when the tablet wakes up. On Home Assistant 2026.5+ changes arrive live anyway – this is the safety net |

Every `calendar.*` entity works – no matter whether `local_calendar` (local, no cloud), Google or CalDAV. Home Assistant delivers them all in the same shape.

## One shared calendar, separate person columns

Set `title_prefix` on each person to keep only events whose original title starts
with that literal text (case-insensitive, ignoring leading whitespace). The prefix
must be followed by punctuation, whitespace or the end of the title: `Lea` matches
`Lea: Piano`, but not `Leander`. This is not a regular expression.
The visual editor exposes this optional field for each person.

```yaml
type: custom:family-board-card
view: week
persons:
  - name: Philipp
    calendar: calendar.familie
    title_prefix: Philipp
  - name: Noah
    calendar: calendar.familie
    title_prefix: Noah
  - name: Lea
    calendar: calendar.familie
    title_prefix: Lea
```

**Short flags and joint events:** one flag per person is enough, e.g.
`title_prefix: R` and `title_prefix: B`. The card recognises the usual ways of
writing them – case and accents don't matter (`zoe` finds `Zoé`):

| Title | Belongs to |
|---|---|
| `R: …`, `R/ …`, `R - …`, `[R] …`, `… (R)` | R |
| `R+B: …`, `B/R - …`, `R & B …`, `R, B: …`, `(R+B) …`, `… [B/R]` | R and B |
| `R and B: …` (also `und`, `en`, `et`, `y`) | R and B |

A flag is a word (names like `Anna-Lena` or `O'Brien` included) or an emoji.
Several flags per person (e.g. spellings) are separated with `;`. A comma or
“and” only joins flags before `:` or ` - ` (`Mia, Tom: cinema`), so a sentence
like `Mia, please call grandma` stays an ordinary title.

Note: `title_prefix` filters **all** of the person's calendars. For a shared
calendar next to personal ones, use `claim_prefix` (see below) instead.

Filtering applies before display-title replacements and to every view, including
live updates. It does not modify source events. Leave the prefix unset to show
all events as before. A new event made in that person's column gets the flag
put in front automatically (`Sport` → `B: Sport`), so it shows up there; the
event dialog always edits the real title from the calendar, not the shortened
one. Family calendars remain unaffected.

## Own calendars plus a shared one

If everyone has their own calendars and the family also shares one calendar,
person-related events in the shared calendar (`Ben - conference`, `Mia: dentist`)
can move into that person's column. Mark the shared calendar with
`route_by_prefix: true` and give each person a `claim_prefix` (one name, a list
or comma-separated, e.g. for spellings with and without accents). The prefix
works like `title_prefix` (case-insensitive, word boundary), but it never filters
the person's own calendars.

```yaml
type: custom:family-board-card
persons:
  - name: Ben
    calendar: [calendar.ben, calendar.ben_trips]
    claim_prefix: Ben
  - name: Mia
    calendar: calendar.mia
    claim_prefix: [Mia, Mía]
  - name: Family
    calendar: calendar.family
calendars:
  calendar.family:
    route_by_prefix: true
    strip_prefix: true # optional: "conference" instead of "Ben - conference"
```

- A claimed event shows only in that person's column – not in the column or the
  `family_calendars` band that lists the shared calendar. Events without a
  prefix stay where they are.
- Joint flags (`R+B: shopping`, `B/R: …`) show the event in each named
  person's column.
- On such a calendar every person's **name** counts as a flag too, with no
  setup: `Zoé: dentist`, `Cinema (Lina)` or `Zoé + Lina: shopping` go to
  the right columns as soon as the calendar is marked. To turn that off (e.g.
  for a person called `Max` and events like `Max. 3 people`), set
  `name_flags: false` on the calendar.
- On a calendar marked `route_by_prefix`, a person's `title_prefix` flags count
  as well: with `title_prefix: "B:"` an event `B: …` shows only in that
  person's column, never in the shared one.
- The event still belongs to the shared calendar: colour, icon, label, editing
  and deleting refer to it.
- Both switches are in the editor under the calendars.

## Phone and wall tablet

The board talks to the Home Assistant companion app only through Home Assistant – notify services and helpers – so nothing extra needs installing on the phones.

1. **Per person:** set `notify` to the phone's service (`mobile_app_…`, picked from a list in the editor) or to `auto`, which finds it through the person's device trackers. Optionally `eta`: a travel-time sensor in minutes (Waze, Google, …).
2. **Pin board:** create a to-do list (Settings → Devices & services → Helpers → *To-do list*) and set it as `pinboard`.
3. **Wall messages and answers:** create a text helper (*Text*, max. length 255) and set it as `message_entity`. To bring answers from the phone onto the wall, import the automation template and pick that helper:

   [![Import blueprint](https://my.home-assistant.io/badges/blueprint_import.svg)](https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fgithub.com%2Frenespeaker%2Fha-family-board-card%2Fblob%2Fmain%2Fblueprints%2Fautomation%2Ffamily_board_messages.yaml)

   Home Assistant lets only administrators listen to notification answers directly; the automation runs on the server and writes them into the helper, so the wall tablet can stay a normal user.
4. **Morning briefing:** one automation per person sends today's events, due tasks, weather and dinner at a time you pick, with a button that checks off the first task. It needs Home Assistant 2025.4 or newer and works without the card.

   [![Import blueprint](https://my.home-assistant.io/badges/blueprint_import.svg)](https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fgithub.com%2Frenespeaker%2Fha-family-board-card%2Fblob%2Fmain%2Fblueprints%2Fautomation%2Ffamily_board_morning.yaml)

```yaml
pinboard: todo.pinboard
message_entity: input_text.family_board
show_presence: true
ride_push: 15
ping_topics:
  - "🍽️ Dinner's ready"
  - "? 🕐 When are you home?"
persons:
  - name: Ben
    person: person.ben
    calendar: calendar.ben
    notify: auto
    eta: sensor.ben_travel_time
    driver: true
```

## Styling (theme / UIX / card-mod)

The card picks up the theme's colors and fonts automatically. For fine-tuning there are additional CSS variables you can override in your **theme** or via **UIX** (the successor of card-mod; card-mod works the same way where it still runs):

| Token | Default | Effect |
|-------|---------|--------|
| `--fb-accent` | `--primary-color` | “Today” / accent color |
| `--fb-now-color` | `--error-color` | Now line & progress |
| `--fb-radius` | `7px` | Corners of the event blocks |
| `--fb-radius-sm` | `5px` | Corners of the chips |
| `--fb-avatar-size` | `34px` | Avatar size |
| `--fb-past-opacity` | `0.5` | Opacity of past events |
| `--fb-title-size` | `16px` | Card title |
| `--fb-name-size` | `13px` | Person names |
| `--fb-event-size` | `11.5px` | Event titles |
| `--fb-time-size` | `9.5px` | Times inside a block |
| `--fb-chip-size` | `10.5px` | Chip font size |
| `--fb-hourline` / `--fb-halfhour` / `--fb-row-shade` | – | Grid lines / row shading |
| `--fb-col-min` | `120px` | Minimum width of a person column |
| `--fb-axis-width` | `56px` | Width of the time axis on the left |
| `--fb-board-max-height` | `58vh` | Height cap of the day board and the timeline (without `full_height`) |
| `--fb-week-max-height` | `60vh` | Height cap of the week view (e.g. `85vh` or `none`) |
| `--fb-month-max-height` | `62vh` | Height cap of the month view |
| `--fb-agenda-max-height` | `60vh` | Height cap of the agenda |
| `--fb-event-pad` | `4px 7px` | Inner padding of the event blocks |
| `--fb-head-pad` | `10px 6px` | Inner padding of the person headers |

Example (card-mod):

```yaml
type: custom:family-board-card
card_mod:
  style: |
    :host {
      --fb-accent: #e91e63;
      --fb-event-size: 13px;
      --fb-radius: 12px;
      --fb-avatar-size: 40px;
    }
persons: …
```

## Goes well with

The [Family Task Card](https://github.com/renespeaker/ha-family-task-card) is the sister card for chores: points, rewards and a kid mode on the same `todo.*` lists, in the same person palette.

**Both cards stand entirely on their own.** Neither requires the other, they never talk to each other — each talks to Home Assistant. The task chips above work with any todo integration, with or without the Task Card. Use both and the same person gets the same colour on each, because both share one palette.

## Languages

The card and the visual editor ship with **English, German, Dutch, French and Spanish**. The language follows your Home Assistant user profile; everything not covered by a translation falls back to English. Dates, weekday names and the clock format (12/24 h) come from the HA locale via `Intl`, so they are correct in every language.

Want another language? Add a dictionary to [`src/localize.ts`](src/localize.ts) (card) and [`src/editor-i18n.ts`](src/editor-i18n.ts) (editor) — both are plain key/value objects, pull requests welcome. A test makes sure every language has every text, so a new language stays complete when features are added.

## Development

```bash
npm install
npm run build        # builds dist/ha-family-board-card.js
npm run watch        # rebuild on change
npm run lint         # tsc --noEmit (typecheck)
npm test             # Vitest (event logic)
npm run format       # Prettier
```

Fast loop against a running HA instance: copy `dist/ha-family-board-card.js` to `config/www/` and hard-reload the page.

Testing happens on two levels:

- **Logic** – the error-prone parts (splitting across midnight, all-day exclusivity, time zones, overlap layout, conflict detection) live isolated in [`src/events.ts`](src/events.ts), covered by [`src/events.test.ts`](src/events.test.ts).
- **Card & editor** – [`src/card.test.ts`](src/card.test.ts) and [`src/editor.test.ts`](src/editor.test.ts) render the card against a stand-in Home Assistant (happy-dom) and check what actually ends up on screen: the day check, agenda grouping, filters, the person toggle and the languages of card and editor.

`npm test` runs both, no browser required.

What that can never catch is **layout**: happy-dom computes no geometry. For that, [`tools/preview/`](tools/preview/) holds a harness that puts the card into a real Chromium against a stand-in Home Assistant — `npm run check:browser` uses it to check things like "does a dialog field stick out of the dialog", "is the first hour label clipped", "does the agenda scroll to today" and "does anything bleed sideways at 400px". It needs a browser and therefore does not run in CI, but it is worth a run before a release.

## Creating / editing / deleting events

In the day view, clicking an empty spot in a person's column opens the create dialog (the time is taken from the click position); clicking an event opens it for editing/deleting. Whether that is possible depends on the calendar: the card reads `supported_features` of the respective `calendar.*` entity and hides write actions when the calendar does not support them. Internally the WebSocket commands `calendar/event/create|update|delete` are used (the same ones the native HA calendar panel uses).

## Roadmap

- [x] Create/edit/delete events, only for writable calendars
- [x] Person editor in the visual config editor
- [x] Week navigation & side-by-side layout of overlapping events
- [x] i18n (EN/DE/NL/FR/ES) + locale time format
- [x] Kiosk / wall tablet mode (`full_height`, `fit_height`, `auto_return`, touch targets)
- [x] Mobile layout (compact columns, swipeable)
- [x] Drag & drop to move events
- [x] Available in the official HACS store
- [x] Localized visual editor (EN/DE/NL/FR/ES)
- [x] Conflict detection (double bookings, pick-up gaps, “nobody home”)
- [x] Drag & drop in the timeline view

## License

MIT
