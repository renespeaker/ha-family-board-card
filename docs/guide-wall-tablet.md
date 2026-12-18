# Setting up a wall tablet

A tablet in the hallway or kitchen is where the board shines: everyone sees
the day at a glance, the children tick off their tasks, and nobody has to
unlock a phone. This guide covers the tablet, Home Assistant and the card.

[Deutsche Version](guide-wall-tablet.de.md)

## 1. A user of its own

Create a Home Assistant user just for the tablet (**Settings → People → Add
person**, allow login, **not** an administrator). Then:

- the tablet stays logged in on its own and nobody uses a personal account
  there;
- with `lock: true` on the card, this user can look and check off, but cannot
  create, move or delete events. Administrators keep all rights on their own
  devices.

## 2. A dashboard for the tablet

Create a new dashboard, e.g. `Wall`, with a single view of type **Panel**, so
the card fills the whole screen. Put the Family Board Card into it.

A good starting point:

```yaml
type: custom:family-board-card
view: day
views: [now, day, week, tasks]
full_height: true       # every view reaches the bottom of the screen
swipe: true             # swipe to the next day or week
auto_return: 5          # back to the start view after 5 minutes
task_check: true        # tick tasks off on the wall
show_overdue: true
lock: true              # only administrators change events
night_start: "21:30"    # calm night screen …
night_end: "06:30"      # … until the morning
style: clear
persons:
  - name: Anna
    person: person.anna
    calendar: calendar.anna
    tasks: todo.anna
  # …
lists: [todo.shopping]
```

Optional:

- `screensaver_media: media-source://media_source/local/photos` – a photo
  slideshow with a large clock after a while without touch.
- `night_wake_entity: binary_sensor.hallway_motion` – a motion sensor wakes the
  night screen when someone walks by.
- `view: now` – start on the calm “now” glance instead of the day.

## 3. The tablet itself

**Android:** a kiosk browser such as Fully Kiosk Browser opens the dashboard in
full screen, keeps the screen on and can start with the device. Open the
dashboard address (e.g. `http://homeassistant.local:8123/wall-tablet/0`) and log
in as the tablet user. The Home Assistant app also works; then turn off screen
timeout in the Android settings.

**iPad:** open the Home Assistant app or Safari, log in as the tablet user and
use **Guided Access** (Settings → Accessibility) to keep the iPad on the
dashboard. Set **Auto-Lock** to “Never” while it is on the charger.

**Hide the Home Assistant top bar:** a kiosk-mode add-on from HACS can hide the
header and sidebar for the tablet user only.

## 4. Phones

The board talks to phones through the Home Assistant companion app: a 📣 button
per person, wall messages and ride reminders. See
[Phone and wall tablet](../README.md#phone-and-wall-tablet) in the README. The
automation templates there (answers from the phone, morning briefing) run on
the Home Assistant server, so the tablet user needs no extra rights.

## Checklist

- [ ] Tablet user without administrator rights
- [ ] Dashboard with a Panel view and the card
- [ ] `full_height`, `auto_return`, `lock`
- [ ] Night screen (`night_start` / `night_end`)
- [ ] Screen stays on, kiosk browser or Guided Access
- [ ] Task lists for the children, `task_check: true`
