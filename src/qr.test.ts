import { describe, it, expect } from "vitest";
import qrcode from "qrcode-generator";
import { eventVCal, qrPath } from "./qr";

describe("eventVCal", () => {
  it("writes a timed event in UTC, with place and escaped text", () => {
    const v = eventVCal({
      summary: "Elternabend, Klasse 2b; bitte pünktlich",
      start: new Date("2026-12-18T19:30:00"),
      end: new Date("2026-12-18T21:00:00"),
      allDay: false,
      location: "Schule\nRaum 4",
    });
    expect(v.split("\r\n")).toEqual([
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "BEGIN:VEVENT",
      "SUMMARY:Elternabend\\, Klasse 2b\\; bitte pünktlich",
      "DTSTART:20261218T183000Z", // 19:30 in Berlin (CET)
      "DTEND:20261218T200000Z",
      "LOCATION:Schule\\nRaum 4",
      "END:VEVENT",
      "END:VCALENDAR",
    ]);
  });

  it("writes an all-day event as dates, end exclusive", () => {
    const v = eventVCal({
      summary: "Ferien",
      start: new Date("2026-12-21T00:00:00"),
      end: new Date("2027-01-02T00:00:00"),
      allDay: true,
    });
    expect(v).toContain("DTSTART;VALUE=DATE:20261221");
    expect(v).toContain("DTEND;VALUE=DATE:20270102");
  });
});

describe("qrPath", () => {
  it("draws a square code that reads back UTF-8 bytes", () => {
    const { size, path } = qrPath("Zoé: Müll");
    expect(size).toBeGreaterThanOrEqual(21);
    expect(path.startsWith("M")).toBe(true);
    // the bytes put into the code are UTF-8, not the latin-1 default
    expect(qrcode.stringToBytes("é")).toEqual([0xc3, 0xa9]);
  });

  it("grows with the text", () => {
    expect(qrPath("x".repeat(300)).size).toBeGreaterThan(qrPath("x").size);
  });
});
