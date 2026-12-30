export interface Workshop {
  date: string;
  time: string;
  /** Session start as an absolute instant — drives the calendar link. */
  start: Date;
  /** Calendar-link length only; not shown on the page. */
  durationMinutes: number;
  form: { src: string; id: string; formName: string; formId: string };
  /** Second form for the hero photo test (config/heroPhotoTest.ts). */
  coachingForm?: Workshop["form"];
}

// December 2026: a free class every Tuesday at 2 PM ET, each followed by a
// group onboarding call the next day at noon (decided on the Dec 2 call; the
// onboarding dates live in config/masteryMembership.ts → december). Each class
// gets its own GHL form so show-up data stays clean per date.
//
// /free-class shows ONE class at a time: currentWorkshop() picks the first
// one that hasn't ended yet, so the page moves from Dec 8 to Dec 15 by itself
// when the Dec 8 class ends. No deploy needed.
//
// ⚠️ Fill in each `form` before that class takes over the page. Until then the
// register section shows a "registration opens shortly" panel, not a dead
// iframe. Keep `date`/`time` and `start` in sync: the page shows the strings,
// the calendar link uses `start`.
//
// After Dec 15 ends, /free-class goes evergreen ("watch the class now"):
// see config/evergreen.ts (decided Dec 9). Evergreen runs through Dec 31.
//
// January 2027 (decided Dec 16, Jake + Brian): from Fri Jan 1, /free-class is a
// live class again, Tue Jan 5 at 2 PM. While evergreen is on, currentWorkshop()
// already returns Jan 5, but the page only uses it as a carrier for the
// evergreen form, so nothing about Jan 5 shows before Jan 1.
export const workshops: Workshop[] = [
  {
    // Tue Dec 8, 2026, 2:00 PM ET (EST = UTC-5). Onboarding Wed Dec 9, noon.
    date: "Tuesday, December 8th",
    time: "2:00 PM ET",
    start: new Date("2026-12-08T19:00:00Z"),
    durationMinutes: 90,
    // Live GHL form, added Dec 2, 2026.
    form: ghlForm("X3GvD1pOTKik6VEucBKf", "(TM) 12.08.26 Webclass Sign Up Page"),
  },
  {
    // Tue Dec 15, 2026, 2:00 PM ET. Onboarding Wed Dec 16, noon.
    date: "Tuesday, December 15th",
    time: "2:00 PM ET",
    start: new Date("2026-12-15T19:00:00Z"),
    durationMinutes: 90,
    // Live GHL form, added Dec 2, 2026.
    form: ghlForm("LEJ29EpEEKmXdBrKeLap", "(TM) 12.15.26 Webclass Sign Up Page"),
  },
  {
    // Tue Jan 5, 2027, 2:00 PM ET (EST = UTC-5). Buyers join the Wed Jan 6
    // noon onboarding (config/masteryMembership.ts → december).
    // Takes over /free-class on Fri Jan 1 (evergreen.endsAt).
    date: "Tuesday, January 5th",
    time: "2:00 PM ET",
    start: new Date("2027-01-05T19:00:00Z"),
    durationMinutes: 90,
    form: ghlForm("Tuwf0FWwquTVMTEmoJLe", "(TM) 01.05.27 Webclass Sign Up Page"),
    coachingForm: ghlForm("s9qvVaCwD2rfc8eUqRSC", "(TM) 01.05.27 Webclass Sign Up Page - Photo B (Coaching)"),
  },
];

/** The class /free-class is taking signups for: the first that hasn't ended. */
export function currentWorkshop(now: number = Date.now()): Workshop {
  return (
    workshops.find((w) => now < w.start.getTime() + w.durationMinutes * 60_000) ??
    workshops[workshops.length - 1]
  );
}

/** GHL form embed URL from a form ID. */
export function ghlForm(formId: string, formName: string): Workshop["form"] {
  return {
    src: `https://link.physiofunnels.com/widget/form/${formId}`,
    id: `inline-${formId}`,
    formName,
    formId,
  };
}

/** Google Calendar "add event" link for a workshop. */
export function googleCalendarUrl(w: Workshop): string {
  const stamp = (d: Date) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const end = new Date(w.start.getTime() + w.durationMinutes * 60_000);
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: "Free Live Class with Dr. Jake Berman",
    dates: `${stamp(w.start)}/${stamp(end)}`,
    details: "Your join link comes by email from distance@bermangolf.com.",
  });
  return `https://calendar.google.com/calendar/render?${params}`;
}
