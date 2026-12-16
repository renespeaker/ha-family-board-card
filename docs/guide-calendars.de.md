# Kalender verbinden

Die Family Board Card zeigt jede `calendar.*`-Entität aus Home Assistant. Diese
Anleitung zeigt die üblichen Wege, die Kalender einer Familie in Home Assistant
und dann aufs Board zu bringen. Alles wird unter **Einstellungen → Geräte &
Dienste → Integration hinzufügen** eingerichtet.

[English version](guide-calendars.md)

## Welcher Weg passt?

| Ihr nutzt | Integration | Auf dem Board |
|---|---|---|
| Noch nichts, oder ihr wollt lokal bleiben | **Local Calendar** | lesen und schreiben |
| Google Kalender | **Google Calendar** | lesen, anlegen, löschen |
| iCloud (Apple Kalender) | **CalDAV** | lesen; Schreiben hängt vom Server ab |
| Nextcloud, mailbox.org, Synology und andere CalDAV-Server | **CalDAV** | lesen; Schreiben hängt vom Server ab |
| Ein Kalender-Link mit `.ics` am Ende (Schule, Verein, Outlook „Veröffentlichen“, Ferien) | **Remote Calendar** | nur lesen |

Die Karte prüft, was jeder Kalender erlaubt, und bietet Anlegen, Verschieben
und Löschen nur dort an, wo Home Assistant es kann. Schreibgeschützte Kalender
zeigen einfach ihre Termine.

## Local Calendar – der einfache Start

Die Integration **Local Calendar** hinzufügen und einen Namen geben, z. B.
`Anna`. Für jede Person wiederholen und bei Bedarf einmal für `Familie`. Alles
bleibt in Home Assistant, braucht kein Konto und lässt sich auf dem Board
bearbeiten, auch wiederkehrende Termine.

Auf den Handys seht ihr diese Kalender im Bereich **Kalender** der Home-Assistant-App.
Lebt die Familie schon in Google oder iCloud, nehmt lieber diese – das Board
zeigt sie genauso.

## Google Kalender

Google braucht eine kleine einmalige Einrichtung: ein Projekt in der Google
Cloud Console mit eingeschalteter Calendar API und OAuth-Zugangsdaten, die ihr
beim Hinzufügen der Integration **Google Calendar** in Home Assistant eintragt.
Die [Dokumentation von Home Assistant](https://www.home-assistant.io/integrations/google/)
führt Schritt für Schritt durch.

Wählt bei der Einrichtung Lese- und Schreibzugriff, wenn ihr auf dem Board
Termine anlegen wollt. Jeder Kalender des Kontos wird eine eigene
`calendar.*`-Entität.

## iCloud (Apple Kalender)

1. Ein **app-spezifisches Passwort** für den Apple Account anlegen
   (appleid.apple.com → Anmeldung und Sicherheit → App-spezifische Passwörter).
2. Die Integration **CalDAV** mit der Adresse `https://caldav.icloud.com`, der
   E-Mail des Apple Accounts und dem app-spezifischen Passwort hinzufügen.
3. Jeder iCloud-Kalender wird eine eigene Entität.

## Andere CalDAV-Server

Nextcloud, mailbox.org, Synology Calendar und ähnliche funktionieren genauso:
Integration **CalDAV**, die CalDAV-Adresse des Servers, Benutzername und
Passwort (ein App-Passwort, wo der Server eines anbietet).

## Ein Link auf eine `.ics`-Datei

Schulen, Vereine, Ferienkalender und Outlook („Kalender veröffentlichen“ in den
Outlook-Einstellungen) geben einen Link mit `.ics` am Ende heraus. Die
Integration **Remote Calendar** mit diesem Link hinzufügen. Sie ist nur zum
Lesen da, und Home Assistant aktualisiert sie etwa einmal am Tag.

## Aufs Board

Den Karten-Editor öffnen, eine Person hinzufügen und ihre Kalender wählen –
einen oder mehrere. Kalender, die allen gehören (Ferien, Müll, der gemeinsame
Familienkalender), kommen unter **Familien-Kalender** und erscheinen als Band
über den Personen.

```yaml
type: custom:family-board-card
persons:
  - name: Anna
    person: person.anna
    calendar: [calendar.anna, calendar.anna_arbeit]
  - name: Ben
    person: person.ben
    calendar: calendar.ben
family_calendars:
  - calendar.familie
  - calendar.schulferien
```

### Ein gemeinsamer Kalender für alle?

Viele Familien führen einen einzigen gemeinsamen Kalender und schreiben vorne
in den Titel, für wen ein Termin ist: `Ben: Fußball`, `A+B: Elternabend`. Das
Board sortiert solche Termine in die richtigen Spalten – siehe
[Ein gemeinsamer Kalender, getrennte Spalten](../README.de.md#ein-gemeinsamer-kalender-getrennte-spalten)
in der README.

## Aufgaben, Listen und Essen

Für To-do-Listen gilt dasselbe: jede `todo.*`-Entität funktioniert – lokale
To-do-Liste, Bring!, Todoist, Google Tasks, Apple Erinnerungen über CalDAV und
mehr. Gebt einer Person ihre Listen unter **Aufgabenlisten**, gemeinsame Listen
unter **Listen nebeneinander** und einen Essensplan-Kalender unter
**Essensplan**.
