import { ghlForm, type Workshop } from "@/config/workshops";

/**
 * INTERNATIONAL FREE CLASS: Sun Dec 27, 2026, 4:30 AM ET (09:30 UTC).
 * Jake's idea (Dec 17), approved Dec 18. Same class as /free-class, taught at
 * an hour that works for the UK, Europe, Australia and NZ.
 *
 *   /free-class-intl            sign-up page (noindex, unlinked)
 *   → GHL form redirect         /free-class-intl/thank-you
 *
 * Kept off the US list on purpose: invites go only to the tag
 * `12.27.26 intl invite` (overseas timezones + no timezone). Emails:
 * Docs/Email Campaigns/2026-12 December Weekly Classes (PLANNING)/_build/build_intl_class.py
 *
 * After the class ends, both pages redirect to /free-class.
 */
export const intlClass: Workshop & { zones: { place: string; time: string }[] } = {
  date: "Sunday, December 27",
  time: "9:30 AM London · 8:30 PM Sydney",
  start: new Date("2026-12-27T09:30:00Z"),
  durationMinutes: 90,
  // GHL form "(TM) 12.27.26 Intl Webclass Sign Up". Empty formId = the page
  // shows "registration opens shortly".
  form: ghlForm("VbJp47poTpvOAaBzD79M", "(TM) 12.27.26 Intl Webclass Sign Up"),
  zones: [
    { place: "London", time: "9:30 AM" },
    { place: "Amsterdam · Madrid", time: "10:30 AM" },
    { place: "Perth · Singapore", time: "5:30 PM" },
    { place: "Brisbane", time: "7:30 PM" },
    { place: "Sydney · Melbourne", time: "8:30 PM" },
    { place: "Auckland", time: "10:30 PM" },
  ],
};

export const intlClassPath = "/free-class-intl";

export function intlClassOver(now: number = Date.now()): boolean {
  return now >= intlClass.start.getTime() + intlClass.durationMinutes * 60_000;
}
