import { ghlForm, type Workshop } from "@/config/workshops";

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
 */
export const evergreen = {
  /** Tue Dec 15, 2026, 3:30 PM ET (EST = UTC-5): the last live class has ended. */
  startsAt: new Date("2026-12-15T20:30:00Z"),

  watchPath: "/free-class/watch",

  /** GHL form for the evergreen opt-in. Empty formId = not built yet. */
  form: ghlForm("TuhxlnXSXF5GLm65mgyA", "(TM) Evergreen Webclass Sign Up Page") as Workshop["form"],

  /** Unlisted YouTube ID of the Dec 15 recording. Empty = not uploaded yet. */
  youtubeId: "",

  /** "Class starts at 5:00, drills at 12:00": shown under the player when set. */
  chapters: "",
} as const;

/** True once /free-class should be the evergreen "watch now" page. */
export function evergreenLive(now: number = Date.now()): boolean {
  return now >= evergreen.startsAt.getTime();
}
