# Family Board Card – notes for Claude

Home Assistant Lovelace card (HACS): a family calendar board with people as
columns. Maintainer: renespeaker. Sister project: Family Task Card
(`renespeaker/ha-family-task-card`).

## Working with the maintainer
- Talk to the maintainer in **German**. Commit messages may be German.
- Show drafts of anything posted on GitHub (issue replies, comments) **before**
  posting. Open PRs, merge and release only when asked.
- The maintainer publishes releases. Claude prepares notes and verifies the
  result afterwards; see the `release` skill. Hand over link, title and notes
  as separate code blocks, ready to copy.
- If you suggest an idea, check the code first – several "new" ideas already
  existed (`show_focus`, `weather_entity`).

## Rules for anything public (README, PRs, release notes, issue replies)
- English first: `README.md` is English, `README.de.md` German – keep both in sync.
- Neutral and feature-focused. Never say a feature was taken from another project.
- No version indicator inside the card UI (the console banner is fine).
- No marketing posts (forums, Reddit) unless asked.
- No model names in commits, PRs or release notes.

## Board and Task Card are independent
**Decision (maintainer, Dec 2026): the board is the hub.** Tasks, lists, meal
plan and a "tasks" view live in the board, built only on `todo.*`/`calendar.*`.
Points, levels, rewards, kid mode, chore rotation and the points ledger stay in
the Task Card, which remains a separate, optional add-on. No merge of the code
bases, no runtime dependency in either direction.

Users may run only the board, only the task card, or both. Neither may depend
on the other at runtime – only on HA entities (`person.*`, `calendar.*`,
`todo.*`, `weather.*`). Separate versions and releases; the other card may only
be mentioned as a hint. `src/shared/person-palette.ts` is mirrored in both repos;
`npm run check:shared` warns (never fails) if they drift.

## Code map
- `src/ha-family-board-card.ts` – the card (views: now, day, timeline, week,
  month, agenda, tasks; dialog; drag & drop). Its config types, constants and
  small pure helpers live in `src/card-config.ts` (the editor imports from
  there), its CSS in `src/card-styles.ts`. The card module still re-exports
  what it exported before.
- `tools/build/minify-css.mjs` – build step that strips indentation and
  comments from the css`` templates of `card-styles.ts` and `editor.ts`
  (quoted strings untouched; tested in `src/minify-css.test.ts`). HACS and the
  Marketplace download exactly one file from a release, so the bundle must
  stay a single file – the editor cannot be split off.
- `src/companion.ts` – pure helpers for the companion app (notify calls,
  wall messages, presence spans, ETA). `blueprints/automation/` – the
  automation template that writes phone answers into `message_entity`
  (non-admin users may not subscribe to `mobile_app_notification_action`).
- `src/events.ts` – pure date/event logic. Do date math with `addDays` /
  `daysBetween` (calendar days), never `+ 24h`: DST bugs (#62) came from that.
- `src/editor.ts`, `src/editor-i18n.ts` – visual editor, fully EN/DE.
- `src/localize.ts` – card strings EN/DE.
- `dist/ha-family-board-card.js` – committed bundle; rebuild with `rm -rf dist && npm run build`.

## Checks
- `npm run lint`, `npm run format:check`, `npm test` (Vitest, runs in
  `Europe/Berlin` on purpose so DST bugs show up), `npm run build`.
- `npm run check:browser` – real-browser layout, axe-core accessibility and
  keyboard checks (`tools/preview/`, Chromium at `/opt/pw-browsers/chromium`).
  Not in CI; run it before every release.
- `npm run screenshots` – regenerates every README image (`docs/preview-*.png`,
  English and German) from the harness with a fixed date. Run it after a
  visible change and look at the images before committing them.
- New features get tests; verify a test bites by briefly breaking the code.
- New views/options are opt-in so existing boards don't change.
- **Every option must be settable in the visual editor** (beginners never touch
  YAML). `editor.test.ts` fails when a card or person option is missing there.
  Switches that default to on go into `DEFAULT_ON` in `editor.ts`, so they look
  on in the editor and stay out of the YAML.

## Open items
- v0.41.0 (Dec 2026, PR #125) released the family hub: tasks (`task_check`,
  `show_overdue`, `views: tasks`, `show_tasks`), `lists`, meals (`meal_calendars`,
  `shopping_list`, `mealie_entry`), `quick_add`, `ai_import` (text, photo for
  admins), `lock`, `simple`, `present_*`, `dnd_entity`, `!` ping topics,
  `event_qr`, `background_image`, haptics, morning blueprint, guides in
  `docs/guide-*.md`. Not yet tried against real services: Mealie, critical
  alerts on phones, photo upload, morning blueprint. Preview harness:
  `?tasks=1&writable=1` (`&simple=1`, `&bg=1`); phone: `&phone=1&pf=1&me=first&user=u-mia`; all calendars writable: `&allw=1`.
- PR #57 (TypeScript 7): on hold until `@rollup/plugin-typescript` supports TS 7
  (12.3.0 and 12.4.0 do not: the build fails with "reading 'ES2015'", tested
  Dec 2026 with TS 7.1.2). Check `npm view @rollup/plugin-typescript version`.

## Backlog (on hold – the maintainer wants to think it through first)
Do not start these without asking. Released and built in Dec 2026 (branch
`claude/board-tasks`): background image, do-not-disturb, QR code, SOS topic,
haptics, battery recipe, Mealie ingredients, phone layout (compact head,
tab fade, touch areas, `person_filter`, `show_me`), one event for several
people ("also for" in the dialog), `lists_by_name`, creating a Local
Calendar / Local To-do from the editor (admins, config-entry flow). Still open: merging
amounts / servings for the meal planner, a weekly "next week's ingredients"
blueprint, recipes without Mealie.
- **Styles / themes – done in v0.36.0:** `style` (classic, planner, blueprint,
  aurora, concrete, night, contrast) as complete designs drawn in CSS/SVG,
  `palette`, `accent_color`, `now_color`, `background_color`; editor tiles.
  v0.39.0 added `clear` (calm system look, light/dark via HA's dark mode,
  `[fbdark]`), the `system` palette and `ha_theme` (installed HA theme per
  card; picked colours win). Possible next: an own `background_image`
  (`/local/…` or the media folder).
- **Companion app – done in v0.35.0:** pin board (`pinboard`), presence
  (`show_presence`: "since", timeline strip), ETA (`eta`), pings with answers
  (`notify` per person, `ping_topics`), wall messages (`message_entity`,
  `message_hours`, blueprint for answers), ride push (`ride_push`).
- **Meal planner with recipes – idea, to be worked out (maintainer, Dec 2026):**
  a meal row over day/week (planned for the v1.0 package "family life"), then
  recipes with ingredients and "add ingredients to the shopping list" (e.g. the
  Bring! list). Keep the board depending only on HA: meal plan from a
  `calendar.*` (e.g. the Mealie integration's meal-plan calendar or a local
  one), recipe and ingredients via HA services (Mealie `get_recipe` /
  `import_recipe` – check what the integration offers), shopping via
  `todo.add_item` on any `todo.*` list (Bring!, local, Grocy …). Open points:
  recipe source without Mealie (open recipe APIs, CORS, privacy – opt-in only),
  merging amounts and skipping what is already on the list, servings, an
  optional weekly blueprint ("add next week's ingredients every Saturday"),
  and whether this grows into its own card rather than the board.
- **Companion app – backlog:** do-not-disturb (iOS focus / Android DND)
  shown as 🔕 and respected by the ping button; QR code in the event dialog
  (navigation / add to own calendar); phone layout and haptics inside the
  app; kids' phone battery via `badges` as a README recipe; morning briefing
  per person as a blueprint; SOS button only with a clear "no emergency-call
  replacement" note.
