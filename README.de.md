# Family Board Card

**Deutsch** · [English](README.md)

![Family Board Card – Tagesansicht](docs/preview-day.png)

<table>
<tr>
<td valign="top"><b>Jetzt</b> – das Wandtablet auf einen Blick: wer gerade was macht und was als Nächstes kommt<br><img src="docs/preview-now.png" alt="Family Board Card – Jetzt"></td>
<td valign="top"><b>Woche</b> – die Woche aller, mit Wetter und Familien-Terminen unter jedem Tag<br><img src="docs/preview-week.png" alt="Family Board Card – Woche"></td>
</tr>
<tr>
<td valign="top"><b>Monat</b> – Ferien, Mülltage und die Pläne aller in einem Raster<br><img src="docs/preview-month.png" alt="Family Board Card – Monat"></td>
<td valign="top"><b>Zeitstrahl</b> – Personen als Zeilen, der Tag läuft von links nach rechts<br><img src="docs/preview-timeline.png" alt="Family Board Card – Zeitstrahl"></td>
</tr>
<tr>
<td valign="top"><b>Agenda</b> – eine Liste fürs Handy, die bei heute aufgeht<br><img src="docs/preview-agenda.png" alt="Family Board Card – Agenda"></td>
<td valign="top"><b>Auf dem Handy</b> – die eigene Spalte zuerst, die Pinnwand eingeklappt, Avatare zum Auswählen<br><img src="docs/preview-phone.png" alt="Family Board Card – Auf dem Handy"></td>
</tr>
<tr>
<td valign="top"><b>Dunkles Design</b> – folgt deinem Home-Assistant-Theme<br><img src="docs/preview-dark.png" alt="Family Board Card – Dunkles Design"></td>
<td valign="top"><b>Nachtbildschirm</b> – ruhig und gedimmt von `night_start` bis `night_end`; Antippen weckt das Board<br><img src="docs/preview-night.png" alt="Family Board Card – Nachtbildschirm"></td>
</tr>
<tr>
<td valign="top"><b>Fahrdienst</b> – wer fährt wen: „🚗 Ben“ an der Abholung und eine Warnung, wenn der Fahrer belegt ist<br><img src="docs/preview-rides.png" alt="Family Board Card – Fahrdienst"></td>
<td valign="top"><b>Foto-Bildschirmschoner</b> – Familienfotos aus einem Medienordner mit großer Uhr; Antippen holt das Board zurück<br><img src="docs/preview-saver.png" alt="Family Board Card – Foto-Bildschirmschoner"></td>
</tr>
<tr>
<td valign="top"><b>Handy und Wandtablet</b> – Pinnwand, eine Nachricht vom Handy und ein 📣-Knopf pro Person<br><img src="docs/preview-companion.png" alt="Family Board Card – Handy und Wandtablet"></td>
<td valign="top"><b>Wo alle wirklich waren</b> – die echten Orte von heute unter dem Plan im Zeitstrahl<br><img src="docs/preview-presence.png" alt="Family Board Card – Wo alle wirklich waren"></td>
</tr>
<tr>
<td valign="top"><b>To-dos, Listen und Essen</b> – abhaken auf dem Board, das Essen des Tages oben, Einkaufs- und Haushaltsliste darunter<br><img src="docs/preview-tasks.png" alt="Family Board Card – To-dos, Listen und Essen"></td>
<td valign="top"><b>Ansicht Aufgaben</b> – eine Spalte pro Person: überfällig, heute, demnächst<br><img src="docs/preview-tasks-view.png" alt="Family Board Card – Ansicht Aufgaben"></td>
</tr>
<tr>
<td valign="top"><b>Einfach-Modus</b> – große Schrift und große Flächen für Großeltern und Kinder (`simple`)<br><img src="docs/preview-simple.png" alt="Family Board Card – Einfach-Modus"></td>
<td valign="top"><b>QR-Code im Termin</b> – scannen und den Termin aufs eigene Handy holen oder den Weg finden (`event_qr`)<br><img src="docs/preview-qr.png" alt="Family Board Card – QR-Code im Termin"></td>
</tr>
<tr>
<td valign="top"><b>Planer</b> – Notizbuch mit Punktraster, Karteikarten<br><img src="docs/preview-style-planner.png" alt="Family Board Card – Planer"></td>
<td valign="top"><b>Bauplan</b> – wie eine Architekten-Zeichnung<br><img src="docs/preview-style-blueprint.png" alt="Family Board Card – Bauplan"></td>
</tr>
<tr>
<td valign="top"><b>Aurora</b> – Farbwolken hinter Milchglas<br><img src="docs/preview-style-aurora.png" alt="Family Board Card – Aurora"></td>
<td valign="top"><b>Beton & Holz</b> – ruhige Materialien, Holz-Kopfzeile<br><img src="docs/preview-style-concrete.png" alt="Family Board Card – Beton & Holz"></td>
</tr>
<tr>
<td valign="top"><b>Nachthimmel</b> – Sterne und leuchtende Ränder<br><img src="docs/preview-style-night.png" alt="Family Board Card – Nachthimmel"></td>
<td valign="top"><b>Hoher Kontrast</b> – Konturen, farbenblind-sicher<br><img src="docs/preview-style-contrast.png" alt="Family Board Card – Hoher Kontrast"></td>
</tr>
<tr>
<td valign="top"><b>Klar</b> – ruhiges System-Design mit eingesetzten Flächen und Segment-Schalter<br><img src="docs/preview-style-clear.png" alt="Family Board Card – Klar"></td>
<td valign="top"><b>Klar, dunkel</b> – folgt dem Dunkelmodus von Home Assistant<br><img src="docs/preview-style-clear-dark.png" alt="Family Board Card – Klar, dunkel"></td>
</tr>
<tr>
<td valign="top"><b>Dein Home-Assistant-Theme</b> – jedes installierte Theme nur für diese Karte (`ha_theme`), hier mit Datum in der Wochenansicht<br><img src="docs/preview-style-theme.png" alt="Family Board Card – Home-Assistant-Theme"></td>
<td></td>
</tr>
</table>

Ein Familienkalender bzw. „Wer ist wann wo"-Board für [Home Assistant](https://www.home-assistant.io/). Personen stehen als Spalten oben (mit Avatar aus der `person.*`-Entität), links läuft die Zeitleiste. Die Karte zeigt auf einen Blick, welche Aktivitäten gleichzeitig an unterschiedlichen Orten stattfinden — für bis zu 10 Personen.

- **Tagesansicht** – Personen als Spalten, geteilte Zeitachse, Jetzt-Linie; **überlappende Termine** werden nebeneinander dargestellt.
- **Wochenansicht** – Wochentage als Zeilen, Personen als Spalten, kompakte Termin-Chips.
- **Monatsansicht** – klassisches Monats-Grid mit farbigen Terminen pro Person; Klick auf einen Tag springt in die Tagesansicht.
- **Agenda-/Listenansicht** – chronologische Terminliste, nach Tagen gruppiert; ideal fürs Handy.
- **Fällige Aufgaben** – optional zeigt das Board offene `todo.*`-Aufgaben, die heute fällig oder überfällig sind, als Chips in der Ganztagszeile und in der Agenda. Funktioniert mit jeder To-do-Integration (Apple Erinnerungen, Todoist, Google Tasks, Bring!, lokale Listen) und **braucht keine weitere Karte**; wer keine Listen zuordnet, merkt nichts davon.
- **Aufgaben im Board** – mit `task_check: true` bekommt jede Aufgabe ein Kästchen: ein Tipp hakt sie in ihrer Liste ab, „Rückgängig“ holt sie zurück. Ein Feld „＋ Aufgabe“ unter jeder Person legt eine Aufgabe für den angezeigten Tag an (in der ersten ihrer Listen, die Fälligkeitsdaten kennt). `show_overdue: true` zeigt „2 überfällig“ neben dem Titel, bis alles erledigt ist. Mit `auto_icons` bekommen auch Aufgaben ihr Symbol – 🦷, 🎒, 🧸 –, so finden Kinder, die noch nicht lesen, ihre Sachen.
- **Ansicht „Aufgaben“** – `tasks` in `views` aufnehmen gibt den Aufgaben eine eigene Seite: eine Spalte pro Person mit allen offenen Aufgaben, gruppiert nach überfällig, heute, demnächst und ohne Datum. Abhaken mit Rückgängig, unten in jeder Spalte eine Aufgabe anlegen; die `lists` stehen darunter.
- **Listen nebeneinander** – `lists: [todo.einkauf, todo.haushalt]` stellt beliebige Todo-Listen (Bring!, lokal, Todoist …) unter der Tagesansicht nebeneinander: abhaken mit Rückgängig, neuen Eintrag direkt dort anlegen.
- **Listeneinträge per Namen verteilen** – mit `lists_by_name: true` erscheint ein Eintrag wie „Mia: Müll rausbringen“ auf einer der `lists` als Mias Aufgabe – im Board und in der Ansicht Aufgaben, ohne den Namen. Das `claim_prefix` einer Person geht auch („M: Blumen gießen“). Abhaken hakt ihn auf der gemeinsamen Liste ab.
- **Essensplan** – `meal_calendars` nimmt den Kalender eures Essensplans (die Essensplan-Kalender von Mealie oder einen lokalen Kalender). Das Essen des Tages steht vorne mit 🍽; ein Tipp zeigt Beschreibung und Zutaten – Aufzählungszeilen oder die Zeilen unter „Zutaten:“. Mit `shopping_list: todo.einkauf` setzt ein Tipp die fehlenden Zutaten auf die Liste; was schon draufsteht, wird übersprungen. Mit der Mealie-Integration holt `mealie_entry` die Zutaten aus dem Rezept des Essens, wenn in der Notiz keine stehen.
- **Termin per Satz** – `quick_add: true` bringt einen ＋-Knopf: „Ben Fußball Samstag 11 Uhr“, „Mia Schwimmen jeden Dienstag 17:30“ oder „Zahnarzt Zoé 8.1. 9:15“ tippen (Deutsch oder Englisch), und der gewohnte Dialog für neue Termine öffnet sich fertig ausgefüllt – Person, Tag, Uhrzeit, Wiederholung und Titel – zum Prüfen und Speichern. Läuft komplett in der Karte, ohne KI, ohne Cloud.
- **Termine aus einem Brief** – `ai_import: ai_task.…` (oder `true` für die Standard-Entität von AI Task) bringt einen 📄-Knopf: Elternbrief oder Mail einfügen, die KI von Home Assistant (AI Task) findet die Termine, und du hakst an, ordnest Personen zu und speicherst. Nichts wird gespeichert, bevor du es geprüft hast. Administratoren können auch ein Foto vom Brief machen; es wird für die KI in den Medienordner geladen und gleich danach wieder gelöscht. Braucht eine AI-Task-Entität in Home Assistant; Text und Foto gehen an den KI-Dienst, den du dort eingerichtet hast.
- **Einfacher Modus** – `simple: true` ist ein Schalter für das Tablet bei den Großeltern oder im Kinderzimmer: große Schrift und große Tippflächen, nur die Ansichten Jetzt, Tag und Aufgaben, niemand bearbeitet – schauen und abhaken, mehr nicht. Symbole für Termine und Aufgaben und die Kästchen zum Abhaken kommen von selbst (abschalten mit `auto_icons: false` / `task_check: false`).
- **Nur wer da ist** – die Spalte einer Person klappt weg, solange sie nicht da ist: `present_entity` folgt einer beliebigen Entität (ein `input_boolean` „Mia ist bei uns“, eine `person`, ein `input_select` mit `present_state: [Papa]`), und `present_from` + `present_every` folgen einem Wochenrhythmus für das Wechselmodell oder Wochenpendler (`present_from: 2027-01-04`, `present_every: 2` = ab dieser Woche jede zweite Woche, so wie das Board sie zeigt). Ein Tipp auf den Kopf holt die Spalte trotzdem zurück.
- **QR-Code im Termin** – mit `event_qr: true` zeigt der Termin-Dialog einen QR-Code: mit dem Handy gescannt landet der Termin im eigenen Kalender des Handys, oder der Weg zum Ort öffnet sich.
- **Eigenes Hintergrundbild** – `background_image` legt ein Bild hinter das Board (`/local/…` oder ein Bild aus dem Medienordner, `media-source://…`); `background_dim` (Standard 70 %) legt die Kartenfarbe darüber, damit die Schrift lesbar bleibt.
- **Sperre** – `lock: true`: Benutzer ohne Administratorrechte können schauen und abhaken, aber keine Termine anlegen, verschieben, ändern oder löschen und keine Aufgaben anlegen. Gedacht für das Tablet im Flur; Listen und Pinnwand bleiben offen.
- **Morgen-Übersicht** – eine Automationsvorlage schickt jeder Person morgens eine Push-Nachricht: heutige Termine, fällige Aufgaben, Wetter und Abendessen, mit einem Knopf, der die erste Aufgabe abhakt (siehe „Handy und Wandtablet“).
- **Schlanker Kopfbereich** – `slim_header` schiebt die Wochentage auf die Navigationszeile und stellt den Avatar neben den Namen: rund 40 px weniger Kopf, mehr Platz für den Tag.
- **Startet auch an einem anderen Tag** – `day_offset` verschiebt Tages- und Zeitstrahl-Ansicht um N Tage (`1` = morgen). Gedacht für Anzeigen, die den kommenden Tag zeigen sollen – etwa ein E-Paper-Display im Flur.
- **Tages-Check** – optionale Warn-Chips über Tages- und Zeitstrahl-Ansicht: eine Person doppelt verplant, eine unbetreute Lücke zwischen zwei Terminen (Abholung!) oder alle gleichzeitig unterwegs („niemand zuhause"). Bereits vergangene Fenster verschwinden von selbst.
- **Handy und Wandtablet** – das Board arbeitet mit der Home-Assistant-App zusammen:
  - **Pinnwand** – `pinboard: todo.pinnwand` zeigt eine Todo-Liste als Notizzettel an der Wand. Jeder ergänzt vom Handy, per Sprache oder direkt an der Wand; ein Tipp auf ✓ hakt ab.
  - **Nachrichten ans Handy** – bekommt eine Person ihr Handy (`notify`, oder `auto`, dann über die Person gefunden), erscheint ein 📣-Knopf: „🍽️ Essen ist fertig“, „📞 Ruf bitte an“ oder eigene `ping_topics`. „Wann kommst du?“ kommt mit Antwort-Knöpfen und Textfeld.
  - **Nicht stören** – `dnd_entity` pro Person nimmt den „Nicht stören“-Sensor (Android) oder Fokus-Sensor (iOS) der Home-Assistant-App: 🔕 erscheint im Board, das 📣-Menü weist darauf hin, und Nachrichten kommen still an. Ein Thema mit `!` vorne (z. B. `"! 🆘 Bitte sofort anrufen"`) geht als kritische Benachrichtigung raus und klingelt trotzdem. **Das ersetzt keinen Notruf** – Benachrichtigungen können zu spät oder gar nicht ankommen.
  - **Haptik** – in der Home-Assistant-App vibriert es kurz beim Abhaken, Speichern und Senden.
  - **Fürs Handy gemacht** – auf dem Handy bleibt der Plan im Blick: Die Pinnwand klappt zu einem Knopf „📌 3 Notizen“ zusammen, die Statuszeile macht in Tag, Woche und Zeitstrahl Platz (die Spalten sagen dasselbe), die Reiter laufen am Rand weich aus, wo es weitergeht, und holen den gewählten ins Bild, und Kästchen und Pfeile haben eine fingergroße Tippfläche.
  - **Auswählen, wessen Pläne zu sehen sind** – `person_filter: true` setzt die Avatare über das Board: Antippen zeigt nur diese Person, ein zweiter Tipp nimmt eine dazu, „Alle“ holt alle zurück. Jedes Handy merkt sich seine Wahl.
  - **Meine Pläne zuerst** – `show_me: first` stellt die Spalte dessen nach vorne, der in Home Assistant angemeldet ist, `show_me: only` zeigt sie allein (mit `person_filter` kann man trotzdem andere dazunehmen). Die Karte findet die Person über den Home-Assistant-Benutzer, der mit ihr verknüpft ist; ein Wandtablet mit eigenem Benutzer zeigt weiter alle.
  - **Akku der Kinderhandys** – den Akku-Sensor der Home-Assistant-App bei `badges` eintragen (z. B. `sensor.mias_handy_battery_level`), dann steht er als Chip unter der Person.
  - **Wand-Nachrichten** – `message_entity: input_text.…` zeigt „Ben: Bin um 18:30 da, Stau“ groß an der Wand, auch auf dem Bildschirmschoner. Antworten vom Handy landen dort über die mitgelieferte Automations-Vorlage; jeder kann auch direkt aus der App in den Helfer schreiben.
  - **Wo alle wirklich waren** – `show_presence: true` ergänzt „seit 17:10“ im Status, und der Zeitstrahl zeigt unter dem Plan, wo jemand heute wirklich war: zuhause, unterwegs, Schule, Büro.
  - **Ankunftszeit** – `eta` pro Person (ein Fahrzeit-Sensor) zeigt „in 12 Min. zuhause“, solange jemand unterwegs ist.
  - **Fahrt-Erinnerungen** – `ride_push: 15` schickt dem Fahrer 15 Minuten vor einer Abholung eine Nachricht, auf Android mit mitlaufendem Countdown; sie verschwindet, wenn der Fahrer losfährt.
- **Geburtstage mit Alter** – mit `birthday_age: true` wird ein Geburtstag mit Geburtsjahr im Titel – „Geburtstag Oma (1946)“, „Max *2019“ – zu „Geburtstag Oma (wird 80)“, in allen Ansichten und in den Countdown-Chips. Nur die Anzeige ändert sich; der Kalender behält seinen Titel.
- **Private Termine** – Termine, deren Titel oder Beschreibung einen Eintrag aus `private_patterns` enthält (z. B. `#privat`), oder alle Termine eines Kalenders mit `private: true` zeigen nur „🔒 Privat“ und die Uhrzeit. Ort und Notizen bleiben verborgen, der Termin lässt sich weder öffnen noch verschieben, und der Browser-Cache speichert keine Details. Für den Tages-Check zählt die Zeit trotzdem.
- **Fahrdienst** – wer fährt, bekommt `driver: true`. Termine wie „Mia abholen“ oder „Ben: Leon bringen“ werden zu Fahrten: Fahrer ist, wer im Termin genannt wird, sonst der Besitzer, wenn er fährt. Am Termin steht „🚗 Ben“, und der Tages-Check warnt, wenn niemand fährt („🚗 ?“) oder der Fahrer zur selben Zeit schon etwas vorhat. Eigene Wörter mit `ride_patterns`.
- **„Noch zuhause"** – mit `late_warning` (Minuten) warnt das Board, wenn bei jemandem bald ein Termin mit Ort ansteht und Home Assistant die Person noch zuhause sieht: „🚪 Anna noch zuhause – Zahnarzt 10:30" im Tages-Check und in der Jetzt-Ansicht. Nutzt die `person.*`-Entität; Termine ohne Ort oder zuhause zählen nicht.
- **„Jetzt / als Nächstes"-Leiste** – optionale Glanz-Zeile über den Ansichten: pro Person auf einen Blick, was gerade läuft (mit Puls-Punkt) oder als Nächstes ansteht (inkl. Countdown) – ideal fürs Wandtablet.
- **Jetzt-Ansicht** – ein ruhiger Überblick über die ganze Karte fürs Wandtablet oder ein kleines Display: große Uhr und Datum, pro Person was gerade läuft (mit Fortschritt), ganztägige Termine von heute und was als Nächstes kommt („in 25 Min.", „16:30", „Morgen 08:00"). Opt-in: `now` in `views` aufnehmen oder `view: now` setzen. Zusammen mit `auto_return` kehrt das Tablet immer dorthin zurück. Mit `night_start` / `night_end` wird das Wandtablet nachts zum ruhigen, dunklen Nachtbildschirm – große Uhr und was morgen als Erstes ansteht – und Antippen weckt es, oder ein Bewegungsmelder (`night_wake_entity`), sobald jemand vorbeikommt. Mit `screensaver_media` (ein Ordner aus „Medien“, z. B. `media-source://media_source/local/fotos`) wird das Board nach einer Weile ohne Berührung zur Foto-Diashow mit großer Uhr; Antippen holt das Board zurück. Mit `countdowns` (Stichworte wie `urlaub`, `geburtstag`) erscheinen passende kommende Termine als Chips – „🏖️ Urlaub in 12 Tagen“, bis `countdown_days` (Standard 60) Tage voraus.
- **Barrierearm** – komplett per Tastatur bedienbar (Pfeiltasten in den Tab-Leisten, der Fokus springt in den Dialog und bleibt dort bis Esc), Screenreader lesen Termine mit Titel, Uhrzeit und Person vor. In jeder Ansicht mit axe-core geprüft.
- **Auto-Symbole** – optional bekommt jeder Termin per Stichwort ein passendes Emoji (Arzt → 🩺, Sport → 🏃, Geburtstag → 🎂, Schule → 🎒 …); eigene Regeln möglich. Titel, die schon ein Emoji haben, bleiben unberührt.
- **Zeitstrahl-Ansicht** – Personen als Zeilen links, die Zeit läuft horizontal: Termine als Balken auf einem Zeitstrahl (Gantt-Stil); überlappende Termine stapeln sich in Unterzeilen.
- **Ansichten wählbar** – im Editor festlegen, welche Umschalter (Jetzt/Tag/Zeitstrahl/Woche/Monat/Agenda/Aufgaben) erscheinen.
- **Wochen-Navigation** – vor/zurück blättern, ein Klick auf den Datumsbereich springt zurück zu „heute". Mit `swipe: true` blättert auf Touchscreens auch Wischen: einen Tag in Tagesansicht und Zeitstrahl, eine Woche in Woche und Agenda, einen Monat in der Monatsansicht. Wo das Board selbst seitlich scrollt (ein breiter Zeitstrahl auf dem Handy), gewinnt das Scrollen.
- **Theme-aware** – übernimmt Farben und Schrift des aktiven Dashboard-Themes (nutzt durchgehend HA-CSS-Variablen).
- **Suche** – `show_search: true` bringt einen 🔍-Knopf: Ein Wort eintippen, und das Board zeigt nur Termine, die es enthalten – im Titel, Ort, in den Notizen oder im Namen der Person, ohne Rücksicht auf Groß-/Kleinschreibung und Akzente; mehrere Wörter müssen alle passen. Statuszeile und Warnungen treten beim Suchen zurück, Erinnerungen laufen weiter, private Termine werden nie gefunden.
- **Fertige Designs** – `style: planner | blueprint | aurora | concrete | night | contrast | clear` macht aus dem Board ein komplettes Design: eine gezeichnete Szene dahinter (Notizbuchseite mit Punktraster, Architekten-Bauplan, Farbwolken hinter Milchglas, Beton mit Holz-Kopfzeile, Sternenhimmel), eigene Farben, Schrift und Termin-Karten. `clear` („Klar“) ist ein ruhiges System-Design – grauer Grund, eingesetzte Flächen, durchscheinende Kopfzeile und Segment-Schalter für die Ansichten – in Hell und Dunkel nach dem Modus von Home Assistant. Es werden keine Fotos geladen – alles ist in wenigen Kilobyte gezeichnet. `palette` wählt die Personenfarben (`pastel`, `vivid`, `earth`, `colorblind`, `system`), `ha_theme` gibt der Karte ein beliebiges installiertes Home-Assistant-Theme (unabhängig vom Dashboard), `accent_color`, `now_color` und `background_color` setzen einzelne Farben; Text bleibt auf jedem Hintergrund lesbar. Alles lässt sich im Editor über Kacheln auswählen.
- **Konfigurierbar** – Zeitraster 15/30/60 min, Tagesfenster, Wochenende ein/aus, Einfärben nach Person oder Ort, Auto-Aktualisierung.
- **Drag & Drop** – in der Tagesansicht Termine per Ziehen verschieben (Uhrzeit) und am unteren Rand die Dauer ändern; rastet aufs Zeitraster und schreibt direkt in den Kalender zurück – **nur** bei schreibbaren Kalendern, Einzeltermine (keine Serien).
- **Termine verwalten** – anlegen/bearbeiten/löschen direkt in der Karte, **aber nur** bei Kalendern, die das unterstützen (Local Calendar, CalDAV …). Schreibgeschützte Kalender (z. B. ICS-Abos) werden automatisch erkannt und nur angezeigt. Neue Termine lassen sich wiederholen (**jeden Tag, jede Woche, alle 2 Wochen, jeden Monat oder jedes Jahr**, optional bis zu einem Datum) – „jeden Dienstag Fußball" ist ein einziger Eintrag. Wiederkehrende Termine: beim Bearbeiten Wahl **„nur dieser / dieser und folgende"**. **Ein Termin für mehrere Personen:** Der Dialog für neue Termine zeigt „Auch für“ mit allen anderen, in deren Kalender die Karte schreiben darf – ankreuzen, und der Termin landet in jedem ihrer Kalender (Elternabend für beide Eltern). Lehnt ein Kalender ab, behalten die anderen den Termin, und der Dialog nennt, wer fehlt.
- **Mehrere Kalender pro Person** – z. B. Arbeit + privat in einer Spalte (im Editor auswählbar).
- **Familien-Kalender** – Kalender, die allen gehören (Feiertage, Schulferien, Müllabfuhr), kommen in `family_calendars`. Ihre Termine erscheinen als Band über den Personen in Tag, Zeitstrahl und Jetzt-Ansicht, unter dem Wochentag in der Woche, in den Monatszellen und in der Agenda – und zählen nie als Doppelbuchung. Symbol und Farbe kommen aus der `calendars:`-Zuordnung (z. B. `mdi:trash-can`).
- **Robuste Termin-Logik** – Ganztags-Events (Ende exklusiv), über Mitternacht laufende und mehrtägige Termine werden korrekt auf die Tage aufgeteilt; Zeitzonen werden berücksichtigt.
- **Mehrsprachig & lokalisiert** – Texte in Deutsch, Englisch, Niederländisch, Französisch und Spanisch, Wochentage und Uhrzeiten (12/24 h) aus der HA-Locale; relative Tage („Heute/Morgen").
- **Alltags-Politur** – vergangene Termine ausgegraut, Einfärben auch nach Kalender, Ort direkt in der Karten-App öffnen, störende Termine per Muster ausblenden.
- **Live-Fortschritt & Countdown** – laufende Termine zeigen einen Fortschrittsbalken (abschaltbar), kommende in der Agenda ein „in 20 Min."; aktualisiert minütlich.
- **Live-Updates, Sofort-Start** – ab Home Assistant 2026.5 abonniert das Board seine Kalender: Ein auf dem Handy angelegter Termin erscheint sofort auf dem Wandtablet, ohne auf die Aktualisierung zu warten. Nach dem Neuladen stehen die zuletzt bekannten Termine sofort da, bis die frischen geladen sind (pro Board im Browser, höchstens einen Tag alt). Ältere Home-Assistant-Versionen aktualisieren wie bisher.
- **Wetter** – Tagesvorhersage aus einer `weather.*`-Entität (HA-Standort, nicht die Termin-Adresse): Symbol mit Höchst-/Tiefstwert im Kopf von Tag, Zeitstrahl und Agenda, Symbol + Höchstwert am Wochentag in der Wochenansicht, Symbol in den Monatszellen.
- **Dichte Tage bleiben lesbar** – überlappen mehr Termine als `max_columns` erlaubt, werden die zusätzlichen Spalten zu einem „+N"-Chip zusammengefasst (Klick öffnet die Agenda) statt zu unlesbar schmalen Streifen zu schrumpfen.
- **Lange Termine als Hintergrund-Band** – Dauertermine (z. B. OGS/Betreuung, „Freispiel") ab einer einstellbaren Länge laufen als dezentes Vollbreiten-Band hinter der Spalte, statt die kurzen Stunden nebeneinander zu quetschen. So bekommen die eigentlichen Termine die volle Breite.
- **Auto-Fit-Höhe** – optional passt sich die Tagesansicht automatisch an die verfügbare Kartenhöhe an, sodass Start–Endstunde ohne Scrollen komplett sichtbar sind (ideal für Wandtablets/Kiosk).
- **Füllt den Bildschirm** – Personenspalten wachsen mit der Kartenbreite mit (Panel-Ansicht/breite Karten); mit `full_height` reicht jede Ansicht (Tag, Zeitstrahl, Woche, Monat, Agenda) bis zum unteren Bildschirmrand. Spaltenbreite, Achsenbreite und Abstände sind einstellbar.
- **Vorläufige Termine** – Termine, deren Titel ein `tentative_patterns`-Muster enthält, werden gestrichelt und leicht transparent dargestellt (opt-in; der Kalender-Status wird bewusst nicht ausgewertet).
- **Entitäts-Badges pro Person** – beliebige Entitäten (Handy-Akku, Sensoren …) als kleine Chips unter dem Personenkopf; Klick öffnet den More-Info-Dialog.
- **Kiosk-Modus** – optional nach X Minuten Inaktivität automatisch zurück zur Startansicht und zu „heute"; größere Touch-Ziele auf Touch-Geräten.
- **Visueller Editor 2.0** – komplett ohne YAML: Erststart-Assistent, Ein-Klick-Profile (🖥️ Wandtablet / 📱 Handy / 🧩 Standard), aufklappbare Themen-Gruppen mit Hilfetexten, Farbpaletten-Wähler pro Person **und pro Kalender** (inkl. Label), Feintuning-Regler (Schriftgröße, Ecken-Radius, Deckkraft) – Felder erscheinen nur, wenn die zugehörige Ansicht aktiv ist. Administratoren legen für eine Person direkt dort einen neuen Kalender oder eine Aufgabenliste an („＋ Neuer Kalender“, „＋ Neue Aufgabenliste“): Sie wird in Home Assistant als lokaler Kalender bzw. lokale To-do-Liste eingerichtet und bei der Person eingetragen.
- **⚡ Zero-Config-Start** – beim Hinzufügen erkennt die Karte automatisch alle `person.*`-Entitäten und verknüpft passende Kalender per Namensabgleich; im Editor jederzeit per „✨ Automatisch erkennen" nachholbar.
- **Personen-Toggle** – Klick auf einen Personenkopf blendet die Person temporär aus (Spalte kollabiert zum Avatar); zweiter Klick holt sie zurück. Wirkt in allen Ansichten.
- **Termin-Aufräumer** – Allow-Liste (`show_patterns`), Titel-Ersetzung (`replace_patterns`, „Suchtext => Ersatz") und Duplikat-Filter (`filter_duplicates`, gleicher Termin in mehreren Kalendern nur 1×).
- **Mehrtägige Termine** – Segmente zeigen „(2/5)", damit klar ist, der wievielte Tag es ist.
- **Kalender-Mapping** – über `calendars:` bekommt jeder Kalender eine feste Farbe, ein eigenes Label, ein **mdi-Symbol** vor dem Titel und optional ein anderes **Titel-Feld**.
- **Titel aus einem anderen Feld** – Schul-/Stundenplan-Feeds schreiben das Fach oft in `description`, während `summary` nur „Klassenverbund" sagt: `title_field: description` zeigt endlich „Mathematik" statt dreimal dasselbe.
- **Karten-Link frei wählbar** – `map_url` mit Platzhalter `{location}` (Google Maps, Apple Maps, OpenStreetMap …), Default bleibt Google Maps.
- **Kompakt-Modus** – ein Schalter (`compact`) für kleinere Schriften und engere Abstände, statt drei Regler einzeln zu justieren.
- **Personen beim Start ausgeblendet** – `hidden: true` pro Person; die Spalte startet eingeklappt und ein Klick auf den Kopf holt sie zurück.

> Status: **v0.32 – vollständige Familien-Tagesplanung: 6 Ansichten, Schreibzugriff, Auto-Layout (Trim/Fit/Full-Height), Hintergrund-Bänder, Badges, Kiosk-Modus, mobil optimiert, Karte und Editor vollständig lokalisiert.**

**Anleitungen:** [Kalender verbinden](docs/guide-calendars.de.md) · [Wandtablet einrichten](docs/guide-wall-tablet.de.md)

## Installation (HACS)

Die Karte ist Teil des offiziellen HACS-Stores:

1. HACS öffnen → nach **Family Board Card** suchen → installieren.
2. Die Lovelace-Resource wird im Storage-Mode automatisch als `/hacsfiles/ha-family-board-card/ha-family-board-card.js` registriert (im YAML-Mode manuell eintragen).
3. Karte aufs Dashboard setzen: `type: custom:family-board-card` – oder einfach „Family Board Card“ im Karten-Picker auswählen.

### Manuell (schneller Test ohne HACS)

`dist/ha-family-board-card.js` nach `config/www/` kopieren und als Resource hinzufügen:

```yaml
url: /local/ha-family-board-card.js
type: module
```

## Konfiguration

```yaml
type: custom:family-board-card
title: Familienplan  # optional, eigener Kartentitel
view: day            # day | week
time_grid: 30        # 15 | 30 | 60
start_hour: 6
end_hour: 22
show_weekends: true
show_now_line: true
color_by: person     # person | location
hour_height: 64      # Pixel pro Stunde (40–96), Tagesansicht
refresh_interval: 300 # Sekunden; 0 = aus
persons:
  - name: Anna
    person: person.anna       # Avatar (entity_picture) + Live-Status
    calendar: calendar.anna   # Quelle der Termine
    color: '#8B7CF6'          # optional, sonst Default-Palette
  - name: Ben
    person: person.ben
    calendar:                   # mehrere Kalender pro Person möglich
      - calendar.ben_arbeit
      - calendar.ben_privat
```

| Option          | Typ     | Default | Beschreibung |
|-----------------|---------|---------|--------------|
| `persons`       | Liste   | –       | 1–10 Personen mit `name`, `person`, `calendar` (String **oder Liste**), optional `color`, `badges` (Entitäten als Chips), `hidden` (startet eingeklappt), `driver` (fährt: Fahrten werden ihr zugeordnet) `title_prefix` (nur Termine, deren Titel damit beginnt oder es in einem gemeinsamen Kürzel wie `R+B` nennt; mehrere mit `;` getrennt – siehe unten), `claim_prefix` (holt Termine mit diesem Titelanfang aus geteilten Kalendern, siehe unten), `notify` (das Handy: `mobile_app_…` oder `auto`) und `eta` (Fahrzeit-Sensor) |
| `persons[].tasks` | String/Liste | – | `todo.*`-Liste(n) dieser Person; heute fällige und überfällige Aufgaben erscheinen als Chips (Tagesansicht + Agenda). Ohne Angabe fragt die Karte keine Liste ab |
| `persons[].dnd_entity` | Entität | – | „Nicht stören“- / Fokus-Sensor des Handys: 🔕 im Board, Nachrichten kommen still an |
| `persons[].present_entity` | Entität | – | Die Spalte klappt weg, solange diese Entität „nicht da“ meldet (`off`, `not_home`, `0` …); `present_state` nennt eigene „da“-Zustände |
| `persons[].present_from` / `present_every` | Datum / Zahl | – / `2` | Wochenrhythmus: da in der Woche dieses Datums und dann alle N Wochen |
| `hide_empty_persons` | boolean | `false` | Wochenansicht: Personen ohne Termine in der Woche ausblenden |
| `week_dates` | boolean | `false` | Wochenansicht: Datum unter dem Wochentag zeigen (z. B. Mo / 26.11.) |
| `show_alerts`   | boolean | `false` | Tages-Check über Tag/Zeitstrahl: Doppelbuchungen, Betreuungslücken und „niemand zuhause" als Chips |
| `late_warning`  | number  | `0`     | „Noch zuhause"-Warnung: Minuten vor einem Termin mit Ort, solange `person.*` noch `home` ist (0 = aus) |
| `pinboard` | Entität | – | `todo.*`-Liste als Notizzettel (offene Einträge); an der Wand ergänzen und abhaken |
| `message_entity` | Entität | – | `input_text.*`, dessen Text („Name: Text“) groß an der Wand erscheint; siehe „Handy und Wandtablet“ unten |
| `message_hours` | Zahl | `3` | Wie lange eine Wand-Nachricht sichtbar bleibt |
| `show_presence` | boolean | `false` | „seit 17:10“ im Status und die Orte von heute als Streifen im Zeitstrahl |
| `person_filter` | boolean | `false` | Avatare über dem Board wählen, wessen Pläne zu sehen sind; jedes Gerät merkt sich die Wahl |
| `show_me` | `first` \| `only` | – | die Person des angemeldeten Home-Assistant-Benutzers steht vorne oder allein |
| `ping_topics` | Liste | Essen, Anrufen, Einkaufen, Wann kommst du? | Themen des 📣-Knopfs; ein `?` vorne bittet um Antwort, ein `!` vorne schickt eine kritische Benachrichtigung (kein Notruf-Ersatz) |
| `ride_push` | Zahl | `0` | Minuten vor einer Fahrt, in denen der Fahrer eine Nachricht bekommt (braucht `driver` und `notify`) |
| `gap_min`       | number  | `60`    | Ab wie vielen Minuten eine Lücke zwischen zwei Terminen einer Person gemeldet wird (0 = aus) |
| `show_focus`    | boolean | `false` | „Jetzt / als Nächstes"-Leiste pro Person über den Ansichten |
| `show_search` | boolean | `false` | Suchknopf: zeigt nur Termine, deren Titel, Ort, Notizen oder Person den Text enthalten (im angezeigten Zeitraum) |
| `show_tasks` | boolean | `true` | To-dos der Personen überhaupt anzeigen (Chips, Aufgaben-Ansicht, Zähler); `false` blendet sie aus, ohne die Listen zu entfernen |
| `task_check` | boolean | `false` | Kästchen neben jeder Aufgabe hakt sie ab (mit Rückgängig); „＋ Aufgabe“ legt eine für den angezeigten Tag an |
| `show_overdue` | boolean | `false` | „2 überfällig“ neben dem Titel, solange Aufgaben überfällig sind |
| `lists` | Liste | – | `todo.*`-Listen nebeneinander unter Tages- und Zeitstrahlansicht; abhaken und ergänzen |
| `lists_by_name` | boolean | `false` | Einträge wie „Mia: …“ auf den `lists` erscheinen als Aufgaben dieser Person |
| `meal_calendars` | String/Liste | – | Kalender mit dem Essensplan; steht vorne mit 🍽, ein Tipp zeigt Rezept und Zutaten |
| `shopping_list` | Entität | – | `todo.*`-Liste, auf die fehlende Zutaten eines Essens kommen |
| `mealie_entry` | String | – | Konfigurationseintrag der Mealie-Integration: Zutaten aus dem Rezept, wenn in der Notiz keine stehen |
| `quick_add` | boolean | `false` | ＋-Knopf: neuer Termin aus einem Satz („Ben Fußball Samstag 11 Uhr“), zum Prüfen geöffnet |
| `ai_import` | Entität/boolean | – | 📄-Knopf: Termine aus einem eingefügten Brief über AI Task von Home Assistant (`ai_task.*` oder `true`) |
| `simple` | boolean | `false` | Große Schrift, nur Jetzt/Tag/Aufgaben, kein Bearbeiten; Symbole und Kästchen an |
| `lock` | boolean | `false` | Nur Administratoren ändern Termine und legen Aufgaben an; abhaken können alle |
| `drag_drop`     | boolean | `true`  | Termine in der Tagesansicht per Ziehen verschieben / in der Dauer ändern (nur schreibbare Einzeltermine) |
| `auto_icons`    | boolean | `false` | Emoji je Termin nach Stichwort automatisch voranstellen |
| `icon_patterns` | Liste   | –       | Eigene Symbol-Regeln, z. B. `["Oma => 👵"]` |
| `auto_return`   | number  | `0`     | Kiosk: nach X Minuten ohne Berührung zurück zur Startansicht/heute (0 = aus) |
| `title`          | string  | –       | Eigener Kartentitel (Default: lokalisiert „Familienplan") |
| `view`          | string  | `day`   | Startansicht: `now`, `day`, `timeline`, `week`, `month` oder `agenda` |
| `views`         | Liste   | alle außer `now` und `tasks` | Welche Ansichten im Umschalter erscheinen, z. B. `[now, day, agenda, tasks]` |
| `time_grid`     | number  | `30`    | Raster der Zeitleiste in Minuten |
| `start_hour`    | number  | `6`     | Erste sichtbare Stunde |
| `end_hour`      | number  | `22`    | Letzte sichtbare Stunde |
| `show_weekends` | boolean | `true`  | Sa/So anzeigen |
| `show_now_line` | boolean | `true`  | Aktuelle Uhrzeit als Linie |
| `color_by`      | string  | `person`| Einfärben nach `person`, `location` oder `calendar` |
| `dim_past`      | boolean | `true`  | Bereits vergangene Termine ausgrauen |
| `hide_patterns` | Liste   | –       | Termine ausblenden, deren Titel eines der Textmuster enthält (z. B. `["Frei", "Privat"]`) |
| `show_patterns` | Liste   | –       | Allow-Liste: nur Termine zeigen, deren Titel eines der Muster enthält |
| `replace_patterns` | Liste | –      | Titel aufräumen: `"Suchtext => Ersatz"` (ohne `=>` wird der Text entfernt) |
| `hide_past`     | boolean | `false` | Agenda: Tage vor heute überspringen, die Liste beginnt bei heute (in zurückgeblätterten Wochen weiterhin vollständig) |
| `filter_duplicates` | boolean | `false` | Identische Termine (Titel+Zeit) pro Person und in der Agenda nur einmal zeigen |
| `calendars`     | Map     | –       | Pro Kalender `color`, `label`, `icon` (mdi), `title_field`, `private: true` (alle Termine nur als „Privat“), `route_by_prefix: true` (gibt Termine an die Personen, deren Kürzel oder Name sie tragen), `strip_prefix: true` und `name_flags: false` – alles im Editor pflegbar |
| `compact`       | boolean | `false` | Kompakte Darstellung: kleinere Schriften und engere Abstände |
| `style` | Text | `classic` | Fertiges Design: `classic` (dein HA-Theme), `planner`, `blueprint`, `aurora`, `concrete`, `night`, `contrast`, `clear` (Hell und Dunkel folgen Home Assistant) |
| `palette` | Text | `default` | Personenfarben: `default`, `pastel`, `vivid`, `earth`, `colorblind`, `system` (der Stil `contrast` nimmt `colorblind`, `clear` nimmt `system`, wenn nichts gesetzt ist) |
| `ha_theme` | Text | – | Ein installiertes Home-Assistant-Theme nur für diese Karte, z. B. `Catppuccin Mocha`; der Hell-/Dunkel-Teil folgt HA. Gilt für den Stil `classic`; `accent_color` & Co. haben Vorrang |
| `background_image` / `background_dim` | String / Zahl | – / `70` | Bild hinter dem Board (`/local/…` oder `media-source://…`) und wie viel Kartenfarbe darüber liegt (%) |
| `event_qr` | boolean | `false` | QR-Code im Termin-Dialog: Termin in den Kalender eines Handys übernehmen oder Weg zum Ort |
| `accent_color` / `now_color` / `background_color` | Farbe | – | `#rrggbb` für Akzent, Jetzt-Linie und Kartenhintergrund; die Schrift wechselt zu hell oder dunkel, damit sie lesbar bleibt |
| `map_url`       | string  | Google  | Vorlage für den Orts-Link, `{location}` wird eingesetzt, z. B. `https://maps.apple.com/?q={location}` |
| `event_size`    | number  | –       | Schriftgröße der Termin-Titel in px (Editor-Slider, setzt `--fb-event-size`) |
| `radius`        | number  | –       | Ecken-Radius der Termin-Blöcke in px (setzt `--fb-radius`) |
| `past_opacity`  | number  | –       | Deckkraft vergangener Termine in % (setzt `--fb-past-opacity`) |
| `show_progress` | boolean | `true`  | Fortschrittsbalken am laufenden Termin |
| `countdowns`    | Liste   | –       | Jetzt-Ansicht: Stichworte (z. B. `[urlaub, geburtstag]`); kommende Termine mit passendem Titel erscheinen als „in 12 Tagen“-Chips |
| `countdown_days`| number  | `60`    | Wie viele Tage voraus Countdowns schauen |
| `family_calendars` | Liste | –     | `calendar.*`-Entitäten für alle (Feiertage, Müllabfuhr …), erscheinen über den Personen |
| `weather_entity`| string  | –       | `weather.*`-Entität für die Tages-Vorhersage (HA-Standort) |
| `show_weather`  | boolean | `true`* | Wetter in den Ansichten anzeigen (*wirkt nur, wenn `weather_entity` gesetzt) |
| `hour_height`   | number  | `64`    | Höhe einer Stunde in px (40–96) – Tagesansicht skalieren (Wandtablet); bei `fit_height` die Obergrenze |
| `hour_width`    | number  | `96`    | Zeitstrahl-Ansicht: Breite einer Stunde in px (48–240) |
| `fit_height`    | boolean | `false` | Tagesansicht automatisch so verkleinern, dass Start–Endstunde ohne Scrollen komplett sichtbar sind (Wandtablet/Kiosk) |
| `full_height`   | boolean | `false` | Jede Ansicht bis zum unteren Bildschirmrand strecken (Panel-/Wandtablet-Ansicht); sonst gelten die Höhen-Deckel unten (58–62 %) |
| `trim_hours`    | boolean | `true`  | Tagesansicht: leere Randstunden automatisch abschneiden, damit der belegte Teil des Tages die volle Höhe bekommt (min. 6-h-Fenster; `start_hour`/`end_hour` bleiben die Außengrenzen) |
| `col_min_width` | number  | `120`   | Mindestbreite (px) pro Personenspalte, darunter wird horizontal gescrollt; Spalten wachsen darüber hinaus mit der Kartenbreite |
| `background_hours` | number | `3`  | Timed-Termine ab dieser Länge (Std.) als dezentes Hintergrund-Band statt als Spalte; `0` = aus |
| `max_columns`   | number  | `3`     | Max. nebeneinander liegende Spalten pro Person/Tag; bei mehr Überlappungen erscheint ein „+N"-Chip (1–8) |
| `tentative_patterns` | Liste | –    | Termine mit passendem Titel-Muster als vorläufig (gestrichelt/transparent) markieren |
| `private_patterns` | Liste | – | Text in Titel oder Beschreibung, der einen Termin privat macht: nur „Privat“ und die Uhrzeit sind zu sehen |
| `birthday_age` | boolean | `false` | Geburtstage mit Geburtsjahr („(1946)“, „*1946“) zeigen, wie alt jemand wird |
| `ride_patterns` | Liste | abholen, bringen, Fahrt, pick up … | Wörter, die einen Termin zur Fahrt machen (ganze Wörter). Greift erst, wenn eine Person `driver: true` hat |
| `day_offset`    | number  | `0`     | Tag-/Zeitstrahl-Ansicht startet um N Tage versetzt: `1` = morgen, `-1` = gestern. Der Versatz überspringt korrekt die Wochengrenze und bleibt auch nach `auto_return` erhalten (für E-Paper- und Info-Displays) |
| `slim_header`   | boolean | `false` | Schlanker Kopf: Wochentage wandern auf die Navigationszeile, Avatar steht neben dem Namen – spart rund 40 px Höhe |
| `first_day`     | string  | `monday`| Wochenstart: `monday`, `sunday` oder `today` – eine rollende Woche: heute und die nächsten sechs Tage, so zeigt das Wandtablet am Sonntag schon die neue Woche (das Monatsraster bleibt bei Montag) |
| `night_start` / `night_end` | Uhrzeit | – | Nachtbildschirm zwischen diesen Zeiten (z. B. `"21:00"` / `"06:30"`): dunkle, gedimmte Uhr mit dem, was als Nächstes kommt; Antippen weckt das Board für `auto_return` Minuten (mindestens 2). Beide nötig |
| `night_wake_entity` | Entität / Liste | – | Bewegungs- oder Präsenzmelder: solange einer `on` meldet, bleibt das Board wach, danach noch `auto_return` Minuten (mindestens 2) |
| `screensaver_media` / `screensaver_after` / `screensaver_interval` | Text / Zahl / Zahl | – / `10` / `20` | Foto-Diashow mit Uhr aus einem Medienordner nach `screensaver_after` Minuten ohne Berührung, `screensaver_interval` Sekunden pro Foto. Antippen (oder Enter) zeigt wieder das Board; der Nachtbildschirm hat Vorrang |
| `swipe`         | boolean | `false` | Touchscreens: nach links/rechts wischen für nächsten/vorigen Tag, Woche oder Monat (in den Profilen Wandtablet und Handy schon an) |
| `scroll_to_now` | boolean | `true`  | Beim Laden automatisch zu „jetzt“ scrollen: Tagesansicht zur aktuellen Uhrzeit, Zeitstrahl horizontal zur Jetzt-Linie, Agenda zum heutigen Abschnitt (hat heute keine Termine, zum nächsten Tag mit Terminen) |
| `refresh_interval` | number | `300` | Auto-Aktualisierung der Termine in Sekunden (0 = aus); zusätzlich bei Tablet-Aufwachen. Ab Home Assistant 2026.5 kommen Änderungen ohnehin live – das ist das Sicherheitsnetz |

Jede `calendar.*`-Entität funktioniert – egal ob `local_calendar` (lokal, ohne Cloud), Google oder CalDAV. Home Assistant liefert alle einheitlich.

## Ein gemeinsamer Kalender, getrennte Spalten

Führt die Familie nur einen gemeinsamen Kalender, in dem die Titel mit dem
Namen beginnen („Lea: Klavier“), bekommt jede Person `title_prefix`. Dann zeigt
ihre Spalte nur Termine, deren ursprünglicher Titel mit genau diesem Text
beginnt – ohne Rücksicht auf Groß-/Kleinschreibung und führende Leerzeichen.
Danach muss ein Satzzeichen, ein Leerzeichen oder das Titelende folgen: `Lea`
passt zu `Lea: Klavier`, aber nicht zu `Leander`. Es ist kein regulärer
Ausdruck. Im visuellen Editor ist das Feld pro Person einstellbar.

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

**Kurze Kürzel und gemeinsame Termine:** Ein Kürzel pro Person reicht, z. B.
`title_prefix: R` und `title_prefix: B`. Die Karte erkennt die üblichen
Schreibweisen – Groß-/Kleinschreibung und Akzente sind egal (`zoe` findet `Zoé`):

| Titel | gehört zu |
|---|---|
| `R: …`, `R/ …`, `R - …`, `[R] …`, `… (R)` | R |
| `R+B: …`, `B/R - …`, `R & B …`, `R, B: …`, `(R+B) …`, `… [B/R]` | R und B |
| `R und B: …` (auch `and`, `en`, `et`, `y`) | R und B |

Ein Kürzel ist ein Wort (auch Namen wie `Anna-Lena` oder `O'Brien`) oder ein
Emoji. Mehrere Kürzel pro Person (z. B. Schreibweisen) mit `;` trennen. Komma
und „und“ verbinden Kürzel nur vor `:` oder ` - ` (`Mia, Tom: Kino`) – ein Satz
wie `Mia, bitte Oma anrufen` bleibt ein normaler Titel.

Hinweis: `title_prefix` filtert **alle** Kalender der Person. Für einen
gemeinsamen Kalender neben persönlichen besser `claim_prefix` nehmen (siehe unten).

Der Filter greift vor den Titel-Ersetzungen und in jeder Ansicht, auch bei
Live-Updates. Die Termine im Kalender bleiben unverändert. Ohne Präfix zeigt
die Spalte wie bisher alle Termine. Ein neuer Termin in der Spalte der Person
bekommt das Kürzel automatisch vorangestellt (`Sport` → `B: Sport`), damit er
dort erscheint; der Termin-Dialog bearbeitet immer den echten Titel aus dem
Kalender, nicht den gekürzten. Familien-Kalender sind nicht betroffen.

## Eigene Kalender plus ein gemeinsamer

Hat jede Person eigene Kalender und die Familie zusätzlich einen gemeinsamen,
können personenbezogene Termine darin (`Ben - Konferenz`, `Mia: Zahnarzt`) in
die Spalte dieser Person wandern. Dazu den gemeinsamen Kalender mit
`route_by_prefix: true` markieren und jeder Person ein `claim_prefix` geben
(ein Name, eine Liste oder kommagetrennt, z. B. für Schreibweisen mit und ohne
Akzent). Das Präfix funktioniert wie `title_prefix` (Groß-/Kleinschreibung egal,
Wortgrenze), filtert aber nie die eigenen Kalender der Person.

```yaml
type: custom:family-board-card
persons:
  - name: Ben
    calendar: [calendar.ben, calendar.ben_reisen]
    claim_prefix: Ben
  - name: Mia
    calendar: calendar.mia
    claim_prefix: [Mia, Mía]
  - name: Familie
    calendar: calendar.familie
calendars:
  calendar.familie:
    route_by_prefix: true
    strip_prefix: true # optional: „Konferenz“ statt „Ben - Konferenz“
```

- Ein geholter Termin erscheint nur in der Spalte der Person – nicht in der
  Spalte oder im `family_calendars`-Band, das den gemeinsamen Kalender zeigt.
  Termine ohne Präfix bleiben, wo sie sind.
- Gemeinsame Kürzel (`R+B: Einkaufen`, `B/R: …`) zeigen den Termin in der
  Spalte jeder genannten Person.
- Auf so einem Kalender zählt außerdem der **Name** jeder Person als Kürzel,
  ganz ohne Einrichtung: `Zoé: Zahnarzt`, `Kino (Lina)` oder
  `Zoé + Lina: Einkaufen` landen richtig, sobald der Kalender markiert ist.
  Abschalten lässt sich das (z. B. für eine Person `Max` und Termine wie
  `Max. 3 Personen`) mit `name_flags: false` am Kalender.
- Bei einem Kalender mit `route_by_prefix` zählen auch die `title_prefix`-Kürzel
  einer Person: Mit `title_prefix: "B:"` steht ein Termin `B: …` nur in ihrer
  Spalte, nie in der gemeinsamen.
- Der Termin gehört weiter zum gemeinsamen Kalender: Farbe, Icon, Label,
  Bearbeiten und Löschen beziehen sich darauf.
- Beide Schalter stehen im Editor bei den Kalendern.

## Handy und Wandtablet

Das Board spricht mit der Home-Assistant-App nur über Home Assistant – Benachrichtigungsdienste und Helfer –, auf den Handys muss nichts zusätzlich installiert werden.

1. **Pro Person:** `notify` auf den Dienst des Handys setzen (`mobile_app_…`, im Editor aus einer Liste wählbar) oder auf `auto`, dann wird er über die Geräte der Person gefunden. Optional `eta`: ein Fahrzeit-Sensor in Minuten (Waze, Google, …).
2. **Pinnwand:** eine Todo-Liste anlegen (Einstellungen → Geräte & Dienste → Helfer → *To-do-Liste*) und als `pinboard` eintragen.
3. **Wand-Nachrichten und Antworten:** einen Text-Helfer anlegen (*Text*, max. Länge 255) und als `message_entity` eintragen. Damit Antworten vom Handy an der Wand ankommen, die Automations-Vorlage importieren und diesen Helfer wählen:

   [![Vorlage importieren](https://my.home-assistant.io/badges/blueprint_import.svg)](https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fgithub.com%2Frenespeaker%2Fha-family-board-card%2Fblob%2Fmain%2Fblueprints%2Fautomation%2Ffamily_board_messages.yaml)

   Home Assistant lässt nur Administratoren direkt auf Antworten aus Benachrichtigungen hören; die Automation läuft auf dem Server und schreibt sie in den Helfer – das Wandtablet kann ein normaler Benutzer bleiben.
4. **Morgen-Übersicht:** eine Automation pro Person schickt zur gewählten Uhrzeit die heutigen Termine, fällige Aufgaben, Wetter und Abendessen, mit einem Knopf, der die erste Aufgabe abhakt. Braucht Home Assistant 2025.4 oder neuer und funktioniert auch ohne die Karte.

   [![Blueprint importieren](https://my.home-assistant.io/badges/blueprint_import.svg)](https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fgithub.com%2Frenespeaker%2Fha-family-board-card%2Fblob%2Fmain%2Fblueprints%2Fautomation%2Ffamily_board_morning.yaml)

```yaml
pinboard: todo.pinnwand
message_entity: input_text.familienboard
show_presence: true
ride_push: 15
ping_topics:
  - "🍽️ Essen ist fertig"
  - "? 🕐 Wann kommst du?"
persons:
  - name: Ben
    person: person.ben
    calendar: calendar.ben
    notify: auto
    eta: sensor.ben_fahrzeit
    driver: true
```

## Aussehen anpassen (Theme / UIX / card-mod)

Die Karte übernimmt automatisch Farben & Schrift des Themes. Für Feintuning gibt es zusätzlich eigene CSS-Variablen, die du im **Theme** oder per **UIX** überschreiben kannst (dem Nachfolger von card-mod; card-mod funktioniert gleich, wo es noch läuft):

| Token | Default | Wirkung |
|-------|---------|---------|
| `--fb-accent` | `--primary-color` | „Heute"-/Akzentfarbe |
| `--fb-now-color` | `--error-color` | Jetzt-Linie & Fortschritt |
| `--fb-radius` | `7px` | Ecken der Termin-Blöcke |
| `--fb-radius-sm` | `5px` | Ecken der Chips |
| `--fb-avatar-size` | `34px` | Avatar-Größe |
| `--fb-past-opacity` | `0.5` | Deckkraft vergangener Termine |
| `--fb-title-size` | `16px` | Kartentitel |
| `--fb-name-size` | `13px` | Personennamen |
| `--fb-event-size` | `11.5px` | Termin-Titel |
| `--fb-time-size` | `9.5px` | Uhrzeiten im Block |
| `--fb-chip-size` | `10.5px` | Chip-Schriftgröße |
| `--fb-hourline` / `--fb-halfhour` / `--fb-row-shade` | – | Rasterlinien / Zeilenschattierung |
| `--fb-col-min` | `120px` | Mindestbreite einer Personenspalte |
| `--fb-axis-width` | `56px` | Breite der Zeitachse links |
| `--fb-board-max-height` | `58vh` | Höhen-Deckel des Tages-Boards und des Zeitstrahls (ohne `full_height`) |
| `--fb-week-max-height` | `60vh` | Höhen-Deckel der Wochenansicht (z. B. `85vh` oder `none`) |
| `--fb-month-max-height` | `62vh` | Höhen-Deckel der Monatsansicht |
| `--fb-agenda-max-height` | `60vh` | Höhen-Deckel der Agenda |
| `--fb-event-pad` | `4px 7px` | Innenabstand der Termin-Blöcke |
| `--fb-head-pad` | `10px 6px` | Innenabstand der Personen-Köpfe |

Beispiel (card-mod):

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

## Passt dazu

Die [Family Task Card](https://github.com/renespeaker/ha-family-task-card) ist die Schwesterkarte für Aufgaben: Punkte, Belohnungen und ein Kindermodus auf denselben `todo.*`-Listen, in derselben Personen-Palette.

**Beide Karten sind vollständig eigenständig.** Keine setzt die andere voraus, sie sprechen nicht miteinander, sondern jede für sich mit Home Assistant. Die Aufgaben-Chips oben funktionieren mit jeder To-do-Integration – auch ohne die Task Card. Wer beide nutzt, bekommt automatisch dieselben Farben pro Person, weil beide dieselbe Palette verwenden.

## Sprachen

Karte **und** visueller Editor sprechen **Deutsch, Englisch, Niederländisch, Französisch und Spanisch**. Die Sprache folgt deinem Home-Assistant-Benutzerprofil; alles, was eine Übersetzung nicht abdeckt, fällt auf Englisch zurück. Datum, Wochentage und das Zeitformat (12/24 h) kommen über `Intl` aus der HA-Locale.

Noch eine Sprache? Ein Dictionary in [`src/localize.ts`](src/localize.ts) (Karte) und [`src/editor-i18n.ts`](src/editor-i18n.ts) (Editor) ergänzen – beides sind einfache Key/Value-Objekte, Pull Requests willkommen. Ein Test prüft, dass jede Sprache jeden Text hat, damit eine neue Sprache auch bei neuen Funktionen vollständig bleibt.

## Entwicklung

```bash
npm install
npm run build        # baut dist/ha-family-board-card.js
npm run watch        # Rebuild bei Änderungen
npm run lint         # tsc --noEmit (Typecheck)
npm test             # Vitest (Event-Logik)
npm run format       # Prettier
```

Schneller Loop gegen die laufende HA-Instanz: `dist/ha-family-board-card.js` nach `config/www/` kopieren und die Seite hart neu laden.

Getestet wird auf zwei Ebenen:

- **Logik** – die fehleranfälligen Teile (Splitting über Mitternacht, Ganztags-Exklusivität, Zeitzonen, Überlappungs-Layout, Konflikterkennung) liegen isoliert in [`src/events.ts`](src/events.ts), abgedeckt von [`src/events.test.ts`](src/events.test.ts).
- **Karte & Editor** – [`src/card.test.ts`](src/card.test.ts) und [`src/editor.test.ts`](src/editor.test.ts) rendern die Karte gegen ein nachgebautes Home Assistant (happy-dom) und prüfen, was am Ende wirklich auf dem Schirm steht: Tages-Check, Agenda-Gruppierung, Filter, Personen-Toggle und die Sprachen von Karte und Editor.

`npm test` führt beides aus, ohne Browser.

Was dabei grundsätzlich nicht auffallen kann, ist **Layout**: happy-dom rechnet keine Größen aus. Dafür liegt in [`tools/preview/`](tools/preview/) ein Harness, das die Karte in einem echten Chromium gegen ein nachgebautes Home Assistant stellt — `npm run check:browser` prüft damit Dinge wie „ragt ein Dialogfeld aus dem Dialog", „ist das erste Stundenlabel abgeschnitten", „scrollt die Agenda auf heute" und „läuft bei 400 px etwas seitlich aus". Braucht einen Browser und läuft deshalb nicht in der CI, lohnt sich aber vor einem Release.

## Termine anlegen / bearbeiten / löschen

In der Tagesansicht eine freie Stelle in der Personenspalte anklicken öffnet den Dialog zum Anlegen (die Uhrzeit wird aus der Klick-Position übernommen); ein Klick auf einen Termin öffnet ihn zum Bearbeiten/Löschen. Ob das möglich ist, hängt vom Kalender ab: Die Karte liest `supported_features` der jeweiligen `calendar.*`-Entität und blendet Schreibaktionen aus, wenn der Kalender sie nicht unterstützt. Intern werden die WebSocket-Kommandos `calendar/event/create|update|delete` genutzt (dieselben wie die native HA-Kalenderoberfläche).

## Roadmap

- [x] Termine anlegen/bearbeiten/löschen, nur bei schreibbaren Kalendern
- [x] Personen-Editor im visuellen Config-Editor
- [x] Wochen-Navigation & Nebeneinander-Layout überlappender Termine
- [x] Mehrsprachigkeit (i18n, DE/EN) + Locale-Zeitformat
- [x] Kiosk-/Wandtablet-Modus (`full_height`, `fit_height`, `auto_return`, Touch-Ziele)
- [x] Mobile-Layout (kompakte Spalten, wischbar)
- [x] Drag & Drop zum Verschieben von Terminen (Tag **und** Zeitstrahl)
- [x] Aufnahme in den offiziellen HACS-Store
- [x] Lokalisierter visueller Editor (DE/EN)
- [x] Konflikterkennung (Doppelbuchungen, Abhol-Lücken, „niemand zuhause")

## Lizenz

MIT
