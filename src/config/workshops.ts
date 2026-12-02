export interface Workshop {
  date: string;
  time: string;
  /** Session start as an absolute instant — drives the calendar link. */
  start: Date;
  /** Calendar-link length only; not shown on the page. */
  durationMinutes: number;
  form: { src: string; id: string; formName: string; formId: string };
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
// ⚠️ After Dec 15 ends there's nothing next: the page keeps showing Dec 15.
// The holiday weeks (Dec 22, Dec 29) are recorded classes. How people get in
// is still open; decide and update this before Dec 15, 3:30 PM ET.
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
    // TODO(BERMAN): new GHL form "(TM) 12.15.26 Webclass Sign Up Page":
    // form: ghlForm("<formId>", "(TM) 12.15.26 Webclass Sign Up Page"),
    form: { src: "", id: "", formName: "", formId: "" },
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
