/* ------------------------------------------------------------------ */
/*  QR codes for the event dialog: an event a phone camera offers to   */
/*  add to its own calendar, or the way there. Pure, no DOM.           */
/* ------------------------------------------------------------------ */
import qrcode from "qrcode-generator";

// QR "Byte" mode as UTF-8: the library's default only keeps the low byte, so
// "Zoé" or "Müll" would arrive garbled on the phone
qrcode.stringToBytes = (s: string) => Array.from(new TextEncoder().encode(s));

/** Text in an iCalendar value: backslash, semicolon, comma and line breaks escaped. */
const icsText = (s: string) =>
  s.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");

const two = (n: number) => String(n).padStart(2, "0");
/** UTC moment: 20261211T153000Z */
const icsUtc = (d: Date) =>
  `${d.getUTCFullYear()}${two(d.getUTCMonth() + 1)}${two(d.getUTCDate())}T${two(
    d.getUTCHours(),
  )}${two(d.getUTCMinutes())}${two(d.getUTCSeconds())}Z`;
/** Local calendar day: 20261211 */
const icsDay = (d: Date) => `${d.getFullYear()}${two(d.getMonth() + 1)}${two(d.getDate())}`;

export interface QrEvent {
  summary: string;
  start: Date;
  /** Exclusive end; for all-day events the day after the last one. */
  end: Date;
  allDay: boolean;
  location?: string;
  description?: string;
}

/**
 * The event as a VEVENT, the form a phone camera recognises as "add to
 * calendar". Kept short on purpose: a QR code grows with every character.
 */
export function eventVCal(e: QrEvent): string {
  const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "BEGIN:VEVENT", `SUMMARY:${icsText(e.summary)}`];
  if (e.allDay) {
    lines.push(`DTSTART;VALUE=DATE:${icsDay(e.start)}`, `DTEND;VALUE=DATE:${icsDay(e.end)}`);
  } else {
    lines.push(`DTSTART:${icsUtc(e.start)}`, `DTEND:${icsUtc(e.end)}`);
  }
  if (e.location?.trim()) lines.push(`LOCATION:${icsText(e.location.trim())}`);
  const note = e.description?.trim();
  if (note) lines.push(`DESCRIPTION:${icsText(note.slice(0, 300))}`);
  lines.push("END:VEVENT", "END:VCALENDAR");
  return lines.join("\r\n");
}

/**
 * A QR code as one SVG path in module units (no quiet zone): `size` modules
 * square, `path` the dark modules. Medium error correction survives a
 * reflection on a tablet screen.
 */
export function qrPath(text: string): { size: number; path: string } {
  const qr = qrcode(0, "M");
  qr.addData(text, "Byte");
  qr.make();
  const size = qr.getModuleCount();
  let path = "";
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (qr.isDark(r, c)) path += `M${c} ${r}h1v1h-1z`;
    }
  }
  return { size, path };
}
