# Connecting your calendars

The Family Board Card shows any `calendar.*` entity in Home Assistant. This
guide shows the usual ways to get a family's calendars into Home Assistant and
then onto the board. All of it is set up under **Settings → Devices & services
→ Add integration**.

[Deutsche Version](guide-calendars.de.md)

## Which way fits?

| You use | Integration | On the board |
|---|---|---|
| Nothing yet, or you want to stay local | **Local Calendar** | read and write |
| Google Calendar | **Google Calendar** | read, create, delete |
| iCloud (Apple Calendar) | **CalDAV** | read; writing depends on the server |
| Nextcloud, mailbox.org, Synology and other CalDAV servers | **CalDAV** | read; writing depends on the server |
| A calendar link ending in `.ics` (school, club, Outlook “publish”, holidays) | **Remote Calendar** | read only |

The card checks what each calendar allows and only offers creating, moving
and deleting where Home Assistant can do it. Read-only calendars simply show
their events.

## Local Calendar – the simple start

Add the integration **Local Calendar** and give it a name, e.g. `Anna`. Repeat
for every person and, if you like, once for `Family`. Everything stays in Home
Assistant, needs no account and can be edited on the board, including
repeating events.

On the phones you see these calendars in the **Calendar** panel of the Home
Assistant app. If the family already lives in Google or iCloud, use those
instead – the board shows them just as well.

## Google Calendar

Google requires a small one-time setup: a project in the Google Cloud console
with the Calendar API switched on and OAuth credentials, which you then enter
into Home Assistant when adding the **Google Calendar** integration. The
[Home Assistant documentation](https://www.home-assistant.io/integrations/google/)
walks through it step by step.

Choose read/write access during setup if you want to add events on the board.
Each calendar of the account becomes its own `calendar.*` entity.

## iCloud (Apple Calendar)

1. Create an **app-specific password** for your Apple Account
   (appleid.apple.com → Sign-In and Security → App-Specific Passwords).
2. Add the **CalDAV** integration with the URL `https://caldav.icloud.com`,
   your Apple Account e-mail and the app-specific password.
3. Every iCloud calendar becomes its own entity.

## Other CalDAV servers

Nextcloud, mailbox.org, Synology Calendar and similar work the same way:
**CalDAV** integration, the server's CalDAV address, user name and password
(an app password where the server offers one).

## A link to an `.ics` file

Schools, clubs, holiday calendars and Outlook (“Publish calendar” in the
Outlook settings) hand out a link ending in `.ics`. Add the **Remote Calendar**
integration with that link. It is read-only and Home Assistant refreshes it
about once a day.

## Onto the board

Open the card editor, add a person and pick their calendars – one or several.
Calendars that belong to everyone (holidays, bins, the shared family calendar)
go into **Family calendars** and appear as a band above the people.

```yaml
type: custom:family-board-card
persons:
  - name: Anna
    person: person.anna
    calendar: [calendar.anna, calendar.anna_work]
  - name: Ben
    person: person.ben
    calendar: calendar.ben
family_calendars:
  - calendar.family
  - calendar.school_holidays
```

### One shared calendar for everyone?

Many families keep a single shared calendar and write who an event is for at
the start of the title: `Ben: football`, `A+B: parents' evening`. The board can
sort those into the right columns – see
[One shared calendar, separate person columns](../README.md#one-shared-calendar-separate-person-columns)
in the README.

## Tasks, lists and meals

The same applies to to-do lists: any `todo.*` entity works – Local To-do,
Bring!, Todoist, Google Tasks, Apple Reminders via CalDAV and more. Give a
person their lists under **Task lists**, put shared lists into **Lists side by
side**, and a meal-plan calendar into **Meal plan**.
