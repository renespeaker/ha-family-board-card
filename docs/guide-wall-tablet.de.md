# Wandtablet einrichten

Ein Tablet im Flur oder in der Küche ist der Ort, an dem das Board glänzt: alle
sehen den Tag auf einen Blick, die Kinder haken ihre Aufgaben ab, und niemand
muss ein Handy entsperren. Diese Anleitung behandelt Tablet, Home Assistant und
die Karte.

[English version](guide-wall-tablet.md)

## 1. Ein eigener Benutzer

Legt in Home Assistant einen Benutzer nur für das Tablet an (**Einstellungen →
Personen → Person hinzufügen**, Anmeldung erlauben, **kein** Administrator).
Dann:

- bleibt das Tablet von selbst angemeldet, und niemand benutzt dort sein
  persönliches Konto;
- kann dieser Benutzer mit `lock: true` an der Karte schauen und abhaken, aber
  keine Termine anlegen, verschieben oder löschen. Administratoren behalten auf
  ihren eigenen Geräten alle Rechte.

## 2. Ein Dashboard für das Tablet

Ein neues Dashboard anlegen, z. B. `Wand`, mit einer einzigen Ansicht vom Typ
**Panel**, damit die Karte den ganzen Bildschirm füllt. Dort die Family Board
Card hinzufügen.

Ein guter Ausgangspunkt:

```yaml
type: custom:family-board-card
view: day
views: [now, day, week, tasks]
full_height: true       # jede Ansicht reicht bis zum unteren Rand
swipe: true             # wischen zum nächsten Tag bzw. zur nächsten Woche
auto_return: 5          # nach 5 Minuten zurück zur Startansicht
task_check: true        # Aufgaben an der Wand abhaken
show_overdue: true
lock: true              # nur Administratoren ändern Termine
night_start: "21:30"    # ruhiger Nachtbildschirm …
night_end: "06:30"      # … bis zum Morgen
style: clear
persons:
  - name: Anna
    person: person.anna
    calendar: calendar.anna
    tasks: todo.anna
  # …
lists: [todo.einkauf]
```

Optional:

- `screensaver_media: media-source://media_source/local/fotos` – eine
  Foto-Diashow mit großer Uhr, wenn eine Weile niemand das Tablet berührt.
- `night_wake_entity: binary_sensor.flur_bewegung` – ein Bewegungsmelder weckt
  den Nachtbildschirm, wenn jemand vorbeigeht.
- `view: now` – mit dem ruhigen „Jetzt“-Überblick starten statt mit dem Tag.

## 3. Das Tablet selbst

**Android:** Ein Kiosk-Browser wie Fully Kiosk Browser öffnet das Dashboard im
Vollbild, hält den Bildschirm an und startet mit dem Gerät. Die Adresse des
Dashboards öffnen (z. B. `http://homeassistant.local:8123/wand-tablet/0`) und
als Tablet-Benutzer anmelden. Die Home-Assistant-App geht auch; dann in den
Android-Einstellungen das automatische Ausschalten des Bildschirms abschalten.

**iPad:** Die Home-Assistant-App oder Safari öffnen, als Tablet-Benutzer
anmelden und mit **Geführter Zugriff** (Einstellungen → Bedienungshilfen) das
iPad auf dem Dashboard halten. **Automatische Sperre** auf „Nie“ stellen,
solange es am Ladegerät hängt.

**Die obere Leiste von Home Assistant ausblenden:** ein Kiosk-Modus-Zusatz aus
HACS kann Kopfzeile und Seitenleiste nur für den Tablet-Benutzer ausblenden.

## 4. Handys

Das Board spricht über die Home-Assistant-App mit den Handys: ein 📣-Knopf pro
Person, Nachrichten an der Wand und Erinnerungen an Fahrten. Siehe
[Handy und Wandtablet](../README.de.md#handy-und-wandtablet) in der README. Die
Automationsvorlagen dort (Antworten vom Handy, Morgen-Übersicht) laufen auf dem
Home-Assistant-Server, der Tablet-Benutzer braucht also keine zusätzlichen
Rechte.

## Checkliste

- [ ] Tablet-Benutzer ohne Administratorrechte
- [ ] Dashboard mit Panel-Ansicht und der Karte
- [ ] `full_height`, `auto_return`, `lock`
- [ ] Nachtbildschirm (`night_start` / `night_end`)
- [ ] Bildschirm bleibt an, Kiosk-Browser oder Geführter Zugriff
- [ ] Aufgabenlisten für die Kinder, `task_check: true`
