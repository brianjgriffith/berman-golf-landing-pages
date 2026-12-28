import { ghlForm, type Workshop } from "@/config/workshops";
import { masteryMembership } from "@/config/masteryMembership";

/**
 * EVERGREEN FREE CLASS (decided Dec 9, 2026, Jake + Brian).
 *
 * After the last live class of 2026 (Tue Dec 15) ends, /free-class stops
 * selling a date and becomes "watch the class now":
 *
 *   /free-class          opt-in (GHL form below). The page copy drops every
 *                        "live" / date reference while `evergreenLive()`.
 *   → GHL form redirect  /free-class/watch   (set On Submit → Open URL in GHL)
 *   /free-class/watch    the Dec 15 recording (unlisted YouTube) + the offer.
 *
 * The recording is the Dec 15 class, with the recording stopped before the
 * Q&A (that's where the live-only 1-on-1 drawing happens).
 *
 * The offer stays tied to Jan 1 (price goes up) and evergreen buyers join the
 * Wed Jan 6 group onboarding (config/masteryMembership.ts → december). Both
 * switch per request; nothing needs a deploy at a deadline.
 *
 * YouTube CTAs keep pointing at /free-class, so nothing changes upstream.
 *
 * ⚠️ Two things to fill in:
 *   1. `form`: the new GHL form, e.g. "(TM) Evergreen Webclass Sign Up Page".
 *      Until it's set, /free-class shows "the class is being uploaded" in
 *      place of the form. Set its redirect to gaindistance.com/free-class/watch
 *      and attach the evergreen email workflow (EG-1 … EG-5).
 *   2. `youtubeId`: the unlisted upload of the Dec 15 recording. Until it's
 *      set, /free-class/watch shows a holding panel instead of the player.
 *      Set Dec 16: two uploads of the same cut (class + Jake's pitch at 45:09).
 *      The "through Dec 31" one includes Jake's "join before January 1st,
 *      $1,000 more after" clip; at Jan 1 (same instant the 1-on-1 ends) the
 *      page switches per request to the upload without it.
 */
export const evergreen = {
  /** Tue Dec 15, 2026, 3:30 PM ET (EST = UTC-5): the last live class has ended. */
  startsAt: new Date("2026-12-15T20:30:00Z"),

  /**
   * Fri Jan 1, 2027, 12:00 AM ET (05:00Z): evergreen ends and /free-class goes
   * back to a live class, Tue Jan 5 (config/workshops.ts). Decided Dec 16.
   * /free-class/watch stays up for people already in the EG emails.
   */
  endsAt: new Date("2027-01-01T05:00:00Z"),

  /** Last full day of evergreen sign-ups, shown on the page. Keep in step with endsAt. */
  lastDayLabel: "December\u00a031", // non-breaking space: keeps the date on one line

  watchPath: "/free-class/watch",

  /** GHL form for the evergreen opt-in. Empty formId = not built yet. */
  form: ghlForm("TuhxlnXSXF5GLm65mgyA", "(TM) Evergreen Webclass Sign Up Page") as Workshop["form"],

  /** Unlisted YouTube IDs of the Dec 15 recording. Use evergreenVideoId(). */
  youtube: {
    /** "CUT v2 (with pitch, through Dec 31)": includes the Jan 1 deadline clip. */
    throughDec31: "RH8Z2cnIU6o",
    /** "CUT v2 (with pitch, from Jan 1)": same video minus that clip. */
    fromJan1: "wAZ-Bv8Sv_k",
    switchAt: masteryMembership.annualBonus.endsAt, // Fri Jan 1, 2027, 12:00 AM ET
  },

  /** "Class starts at 5:00, drills at 12:00": shown under the player when set. */
  chapters: "",
} as const;

/** True while /free-class is the evergreen "watch now" page (Dec 15 class end → Dec 31). */
export function evergreenLive(now: number = Date.now()): boolean {
  return now >= evergreen.startsAt.getTime() && now < evergreen.endsAt.getTime();
}

/** The YouTube ID to show right now. Empty string = not uploaded yet. */
export function evergreenVideoId(now: number = Date.now()): string {
  const y = evergreen.youtube;
  return now < y.switchAt.getTime() ? y.throughDec31 : y.fromJan1;
}
