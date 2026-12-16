import { ghlForm, type Workshop } from "@/config/workshops";

/**
 * SENIOR GOLF MASTERY OPEN HOUSE (decided Dec 16, 2026, Jake + Brian sync).
 *
 * A live Q&A for the whole list, run like a real-estate open house: Jake shares
 * his screen of the program (School) and answers anything about it and about
 * improving in 2027. It's for people who haven't joined yet and aren't sure the
 * program will get them there. Goal: the last 11 annual sales before Jan 1
 * (14 of 25 sold as of Dec 16).
 *
 *   /open-house             one-section page + GHL form (tag: 12.22.26 open house)
 *   → GHL form redirect     /open-house/thank-you   (On Submit → Open URL)
 *
 * Fill in:
 *   1. `form`: the GHL form "(TM) 12.22.26 Open House Sign Up". Until it's
 *      set, the page shows "registration opens shortly" instead of the form.
 *   2. `zoomUrl`: Jake's Zoom link. Until it's set, the thank-you page says
 *      the link comes by email. Once it's set, it shows the link too.
 *
 * After the call ends the page says so and points to the free class.
 */
export const openHouse = {
  /** Tue Dec 22, 2026, 12:00 PM ET (EST = UTC-5). */
  start: new Date("2026-12-22T17:00:00Z"),
  durationMinutes: 60,
  date: "Tuesday, December 22",
  time: "12:00 PM ET",
  zones: "11 AM Central · 10 AM Mountain · 9 AM Pacific · 5 PM UK",

  form: ghlForm("Y7g95p2Qg67E74NahlbR", "(TM) 12.22.26 Open House Sign Up") as Workshop["form"],

  /** Jake's Zoom link for the call. Empty = not sent yet. */
  zoomUrl: "https://us02web.zoom.us/j/83023759092?pwd=JzPGhctdgSQBBQYsASIRU22CfEzWyc.1",
} as const;

export function openHouseOver(now: number = Date.now()): boolean {
  return now >= openHouse.start.getTime() + openHouse.durationMinutes * 60_000;
}

export function openHouseCalendarUrl(): string {
  const stamp = (d: Date) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const end = new Date(openHouse.start.getTime() + openHouse.durationMinutes * 60_000);
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: "Senior Golf Mastery Open House (live Q&A with Dr. Jake Berman)",
    dates: `${stamp(openHouse.start)}/${stamp(end)}`,
    details: openHouse.zoomUrl
      ? `Join on Zoom: ${openHouse.zoomUrl}`
      : "Your Zoom link comes by email from distance@bermangolf.com.",
  });
  return `https://calendar.google.com/calendar/render?${params}`;
}
