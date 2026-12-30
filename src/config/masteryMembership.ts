// Single source of truth for the Senior Golf Mastery MEMBERSHIP
// ($199/mo or $1,997/yr) — the offer Jake pitches at the end of Day 2 of the
// Sept 30 + Oct 1, 2026 challenge.
//
// Used by:
//   - /mastery                          (sales page)
//   - /mastery/checkout/monthly|annual  (checkout pages)
//   - /mastery/thank-you                (post-purchase)
//   - /20-more-yards/replay             (post-challenge CTA)
//
// ── WHAT THIS IS (decided Sept 29, 2026) ─────────────────────────────
// The Senior Golf Mastery curriculum + everything in the Berman Clubhouse,
// sold as one membership. Annual buyers also get a 1-on-1 with Jake.
// Source of truth for the plan contents is Jake's "Choose Your Plan" slide
// — the six inclusions below are the slide's lines, word for word.
//
// It supersedes the $997 12-week program (/senior-golf-mastery) as the
// post-challenge CTA. That page is still live and still sells the $997;
// decide whether to retire it before Track D emails go out.
//
// It is a MEMBERSHIP, not a one-time purchase: access runs while the
// membership is active. That's the opposite of the $997's "lifetime access"
// line — don't borrow copy from that page without checking this.

export interface MasteryPlan {
  key: "monthly" | "annual";
  label: string;
  price: string;
  priceNumeric: number;
  cadence: string;
  checkoutPath: string;
  /** Small line under the price. */
  note: string;
  /**
   * GHL checkout form embed. Leave `formId` empty until the form exists —
   * the checkout page shows a "checkout opens shortly" panel instead of a
   * dead iframe, and swaps to the live embed as soon as this is filled in.
   */
  checkoutForm: {
    formId: string;
    formName: string;
    /** Natural form height from GHL's embed code (data-height), in px. */
    height: number;
  };
}

export const masteryMembership = {
  name: "Senior Golf Mastery",
  path: "/mastery",
  thankYouPath: "/mastery/thank-you",

  monthly: {
    key: "monthly",
    label: "Monthly",
    price: "$199",
    priceNumeric: 199,
    cadence: "/month",
    checkoutPath: "/mastery/checkout/monthly",
    note: "Cancel anytime",
    // Live GHL form, added Sept 29, 2026.
    checkoutForm: { formId: "zFBlxdSDoahYKqmbQyAd", formName: "(TM) SGM - Monthly", height: 1100 },
  } satisfies MasteryPlan,

  annual: {
    key: "annual",
    label: "Annual",
    price: "$1,997",
    priceNumeric: 1997,
    cadence: "/year",
    checkoutPath: "/mastery/checkout/annual",
    // No 1-on-1 here on purpose — the bonus expires (see `annualBonus`).
    // Use annualNote() where the line should mention it while it's live.
    note: "Best value — save $391",
    // Live GHL form, added Sept 29, 2026. The trailing space in the name is
    // how it's saved in GHL — kept so the embed matches exactly.
    checkoutForm: { formId: "rLmDnK5rkUg6j1lRMvep", formName: "(TM) SGM - Annual ", height: 1082 },
  } satisfies MasteryPlan,

  /** Twelve months on the monthly plan — the annual strike-through. */
  annualCompareAt: "$2,388",
  annualCompareAtNumeric: 2388,
  annualSavings: "$391",

  /**
   * Annual-only bonus, per the slide. The monthly plan does NOT include it.
   * TODO(BERMAN): confirm how annual buyers book this (link in the welcome
   * email? Calendly?) — the thank-you page promises an email about it.
   *
   * ⏰ TIME-BOXED (decided Oct 1, 2026). The post-challenge emails close on
   * "the free 1-on-1 comes with annual through Wed Oct 7 at midnight ET" —
   * the membership itself never closes, so this is the real deadline. After
   * `endsAt` the bonus is genuinely gone: every page that shows it checks
   * annualBonusLive() per request and drops it on its own, no deploy. That's
   * what keeps the deadline honest — if the bonus were still on the page on
   * Oct 8, the emails would have been fake urgency. To run it again, move
   * `endsAt` + `endsLabel` together (and tell the email side).
   *
   * Oct 15, 2026: re-opened through Sat Oct 31. Jake pitched "annual comes
   * with a free 1-on-1, through the month of October" on the Oct 15 free
   * class, and the replay emails say the same.
   */
  annualBonus: {
    label: "A Free 1-on-1 Session with Dr. Jake",
    value: "$500",
    // Sun Nov 1, 12:00 AM ET (still EDT = UTC-4; DST ends 2 AM that day)
    // = end of Sat Oct 31.
    // Dec 8, 2026: re-opened through Thu Dec 31. Jake pitched "a free 1-on-1
    // with me, a $500 value" with annual on the Dec 8 free class (Roger bought
    // on it), so it now stacks on top of the December perks (onboarding +
    // workshop ticket). Fri Jan 1, 12:00 AM EST = 05:00Z.
    // (Was Sun Nov 1 04:00Z / "Saturday, October 31 at midnight ET".)
    endsAt: new Date("2027-01-01T05:00:00Z"),
    endsLabel: "Thursday, December 31 at midnight ET",
  },

  /**
   * Jake's 90-day guarantee, as he stated it on the Oct 15, 2026 class:
   * follow the program, take part in the coaching, do the practice plan,
   * track progress — no measurable improvement in 90 days, money back.
   * Shown under the plan cards and in the FAQ on /mastery.
   */
  guarantee: {
    title: "The 90-Day Guarantee",
    body:
      "Follow the program, show up to the coaching, do your practice plan and track your progress. If after 90 days you don't see measurable improvement in your distance, ball striking or consistency — whichever one you came for — you get your money back.",
    quote: "I don't care about the transaction. I care about the results.",
  },

  /**
   * The six inclusions, identical on both plans. `label` is the slide's line;
   * `body` is the plain-English version used on the sales page.
   */
  includes: [
    {
      label: "Complete Senior Golf Mastery curriculum",
      body:
        "The full 7-step Berman Method, Address to Finish, across all five modules. Train from home in 30–45 minutes — no clubs, no range required.",
    },
    {
      label: "Monthly group coaching",
      body:
        "Once a month Dr. Jake goes live on Zoom. Bring your questions, watch him work through other senior golfers' swings. Recorded if you can't make it.",
    },
    {
      label: "Access to Dr. Jake",
      body:
        "Post your swing video and get it broken down. Members' questions go to the front of the line.",
    },
    {
      label: "Practice plans & progress tracking",
      body:
        "Know exactly what to work on each week, and see the progress instead of guessing at it.",
    },
    {
      label: "Training library & challenges",
      body:
        "Every 30-day challenge Jake runs, plus Tee Shot Transformation — a full course we sell on its own for $397.",
    },
    {
      label: "Senior golf community",
      body:
        "The private Berman Clubhouse. Senior golfers on the same journey, sharing wins and asking questions — with Jake's team in there every day.",
    },
  ],
} as const;

/**
 * /sgm: a mirror of /mastery for the in-person events team (decided Dec 17,
 * 2026). Same page, same prices, same perks, but its own GHL checkout forms
 * on their own products, "Senior Golf Mastery Annual|Monthly Membership
 * (Events)", so those sales are counted apart from ours. The GHL workflows
 * "(TM) Purchase - Senior Golf Mastery Annual|Monthly (Events)" fire on those
 * products: same tags/emails/Skool access as ours, plus tag `sgm events sale`.
 * Unlinked and noindex. Change copy/prices in `masteryMembership` above and
 * both pages follow.
 */
export const eventsMembership = {
  ...masteryMembership,
  path: "/sgm",
  thankYouPath: "/sgm/thank-you",
  monthly: {
    ...masteryMembership.monthly,
    checkoutPath: "/sgm/checkout/monthly",
    checkoutForm: { formId: "wNIIDBlaNPJmHYeHGcTK", formName: "(TM) SGM - Monthly (Events)", height: 1100 },
  },
  annual: {
    ...masteryMembership.annual,
    checkoutPath: "/sgm/checkout/annual",
    checkoutForm: { formId: "iZkdL2jmVIdawOQ1k0dl", formName: "(TM) SGM - Annual (Events)", height: 1082 },
  },
};

export type SgmChannel = "mastery" | "events";

/** The membership config for a sales channel: /mastery (ours) or /sgm (events team). */
export function membershipFor(channel: SgmChannel = "mastery"): typeof masteryMembership {
  // Same shape; only paths and form IDs differ, so the cast is safe.
  return channel === "events" ? (eventsMembership as unknown as typeof masteryMembership) : masteryMembership;
}

/**
 * BLACK FRIDAY SPECIAL (decided on the Nov 18, 2026 call with Jake).
 *
 * Opens at the Thu Nov 19 free class, closes Mon Nov 30 at midnight ET (the
 * Cyber Monday last-call class runs that afternoon). No discount: annual stays
 * $1,997. The special is the bonuses, and they come with ANNUAL only, matching
 * the "Choose Your Plan" slide.
 *
 * `stack` is the "Inside Senior Golf Mastery" slide, line for line. `bonuses`
 * are the Black Friday bonus slides with the values Jake set on the call.
 * Tee Shot Transformation counts as a bonus at $397 (Brian, Nov 18: it's been
 * in earlier offers too, so it isn't new, but it stays in the stack). The
 * kickoff call has no dollar value (none was set).
 *
 * Like annualBonus, it comes down on its own at `endsAt` (pages check
 * blackFridayLive() per request), so the deadline in the emails is real.
 */
export const blackFriday = {
  label: "Black Friday Special",
  // Extended one day on Tue Dec 1, 2026: the Nov 30 recording finished
  // processing late, so the replay went out a day late. Was Mon Nov 30.
  // Wed Dec 2, 12:00 AM ET (EST = UTC-5) = end of Tue Dec 1, 12 hours
  // before the kickoff call.
  endsAt: new Date("2026-12-02T05:00:00Z"),
  endsLabel: "Tuesday, December 1 at midnight ET",
  endsShort: "Tue, Dec 1",

  stack: [
    { label: "Complete Senior Golf Mastery Curriculum", value: 4997 },
    { label: "Monthly Group Coaching", value: 500 },
    { label: "Access to Dr. Jake Berman", value: 500 },
    { label: "Personalized Practice Plans", value: 997 },
    { label: "Swing Assessments & Progress Tracking", value: 497 },
    { label: "Complete Training Video Library", value: 2997 },
    { label: "Monthly Challenges", value: 297 },
    { label: "Senior Golf Community", value: 0 },
  ],
  stackTotal: 10785,

  bonuses: [
    {
      label: "Tee Shot Transformation",
      value: 397,
      body:
        "Worried your body physically can't do this? Jake's first program: 100% biomechanics, built for backs, hips and knees. Start here if anything hurts.",
    },
    {
      label: "Done-for-You Onboarding",
      value: 500,
      body:
        "Terrible with technology? Jake's team walks you through setup, step by step, until your first swing upload is done. You're never stuck on a screen.",
    },
    {
      label: "Your First Swing Review",
      value: 500,
      body:
        "Upload a 7-iron swing on day one. Jake watches it and tells you exactly which of the 7 steps to start on.",
    },
    {
      label: "The Winter At-Home Plan",
      value: 997,
      body:
        "Golf season's ending? Good. Six months of accountability from Jake's team while you train your body at home all winter. No range, no course. Show up in spring swinging better than you left.",
    },
    {
      label: "Live Group Kickoff Call with Dr. Jake",
      value: 0,
      body:
        "Wednesday, December 2 at 12:00 PM ET, 60 minutes. Jake onboards the whole group live and walks through the 7 steps with you. Everyone starts the same day.",
    },
  ],
  bonusTotal: 2394,

  /** Everything on the slide plus the bonuses. Self-checked below. */
  totalValue: 13179,
} as const;

export const usd = (n: number) => `$${n.toLocaleString("en-US")}`;

/**
 * True until the kickoff call ends (Wed Dec 2, 1:00 PM ET). The thank-you page
 * reminds Black Friday annual buyers about it until then.
 */
export function kickoffUpcoming(now: number = Date.now()): boolean {
  return now < new Date("2026-12-02T18:00:00Z").getTime();
}

/** True while the Black Friday bonuses are on offer. Check per request. */
export function blackFridayLive(now: number = Date.now()): boolean {
  return now < blackFriday.endsAt.getTime();
}

{
  const sum = (xs: readonly { value: number }[]) => xs.reduce((a, x) => a + x.value, 0);
  if (sum(blackFriday.stack) !== blackFriday.stackTotal)
    throw new Error("Black Friday: stack lines don't add up to stackTotal.");
  if (sum(blackFriday.bonuses) !== blackFriday.bonusTotal)
    throw new Error("Black Friday: bonus values don't add up to bonusTotal.");
  if (blackFriday.stackTotal + blackFriday.bonusTotal !== blackFriday.totalValue)
    throw new Error("Black Friday: totalValue must equal stackTotal + bonusTotal.");
}

/**
 * DECEMBER: WEEKLY CLASSES, NEXT-DAY ONBOARDING, PRICE GOES UP JAN 1
 * (decided on the Dec 2, 2026 call with Jake, Blake and Brian).
 *
 * After Black Friday the offer goes back to the plain membership, plus:
 *   1. A live GROUP ONBOARDING call with Jake the day after each class (Wed,
 *      noon ET). That's the weekly urgency: "we start tomorrow." Join annual
 *      by midnight ET the night before to be in that group (same cutoff
 *      shape as Black Friday). Miss it and you're in the next group.
 *   2. A TICKET TO JAKE'S 2027 IN-PERSON WORKSHOPS. Come to any or all of
 *      them. Jake: "unofficially 24" planned across America, 24 is the
 *      minimum. Not time-boxed (Brian: "it doesn't have to stop end of
 *      year"). No dollar value was set, so none is shown.
 *   3. PRICE GOES UP JAN 1: annual becomes $1,997 + a one-time $500
 *      onboarding fee. Jake: "We are doing it. We're just not charging for
 *      it." The onboarding is real work (Jan's), so the fee is too.
 *
 * All three are ANNUAL ONLY (Brian, Dec 2). The Black Friday bonuses are not
 * carried over.
 *
 * Every piece comes down on its own (pages check per request), so the
 * deadlines in the emails are real.
 *
 * ⚠️ The page only ANNOUNCES the Jan 1 increase. It does not charge it: the
 * annual GHL checkout still bills $1,997. Before Jan 1, either add the $500
 * to the GHL product + this config, or decide not to.
 */
export const december = {
  /** Classes Tue 2 PM ET; onboarding Wed noon ET. Holiday weeks are recorded classes → Jan 6. */
  onboardingCalls: [
    {
      // Wed Dec 9, 2026, 12:00 PM ET (EST = UTC-5). Follows the Tue Dec 8 class.
      start: new Date("2026-12-09T17:00:00Z"),
      label: "Wednesday, December 9 at 12:00 PM ET",
      short: "Wed, Dec 9",
      joinBy: new Date("2026-12-09T05:00:00Z"),
      joinByLabel: "Tuesday, December 8 at midnight ET",
    },
    {
      // Wed Dec 16, 12:00 PM ET. Follows the Tue Dec 15 class.
      start: new Date("2026-12-16T17:00:00Z"),
      label: "Wednesday, December 16 at 12:00 PM ET",
      short: "Wed, Dec 16",
      joinBy: new Date("2026-12-16T05:00:00Z"),
      joinByLabel: "Tuesday, December 15 at midnight ET",
    },
    {
      // Wed Jan 6, 2027, 12:00 PM ET. For everyone who joins Dec 16 – Jan 5
      // (the holiday weeks run recorded classes, details still open).
      start: new Date("2027-01-06T17:00:00Z"),
      label: "Wednesday, January 6 at 12:00 PM ET",
      short: "Wed, Jan 6",
      joinBy: new Date("2027-01-06T05:00:00Z"),
      joinByLabel: "Tuesday, January 5 at midnight ET",
    },
  ],

  onboarding: {
    label: "Live Group Onboarding with Dr. Jake",
    body:
      "Jake onboards your group live on Zoom and walks you through the 7 steps, and his team sets up your account with you, step by step, until your first swing is uploaded. Recorded if you can't make it.",
  },

  workshopTicket: {
    label: "A Ticket to Dr. Jake's 2027 In-Person Workshops",
    short: "2027 in-person workshop ticket",
    body:
      "In 2027 Jake is taking the class on the road: 24+ live workshops planned across America. As an annual member you can come to any of them. One near you, or every one.",
  },

  priceIncrease: {
    // Fri Jan 1, 2027, 12:00 AM ET = end of Thu Dec 31.
    at: new Date("2027-01-01T05:00:00Z"),
    deadlineLabel: "Thursday, December 31 at midnight ET",
    fee: 500,
    /** What annual costs from Jan 1. */
    newPrice: "$1,997 + a one-time $500 onboarding fee",
    /**
     * Dec 9, 2026 (Jake + Brian): sell Jan 1 as "$1,000 more". Two things
     * change at once: the $500 onboarding becomes a fee, and the free 1-on-1
     * with Jake (`masteryMembership.annualBonus`, "$500 value") goes away.
     * Jake asked for this framing, so it overrides the usual no-value-totals
     * rule for this one line. The build checks fee + 1-on-1 = increase.
     */
    oneOnOneValue: 500,
    increase: 1000,
    increaseLabel: "$1,000",
    whatChanges:
      "The $500 onboarding becomes a fee, and the free 1-on-1 with Jake (a $500 value) goes away.",
  },

  /**
   * "Only N more at this price" (Dec 9, 2026). Brian: the number comes from
   * the goal, 25 paid-in-full annual members; 15 were left to reach it on
   * Dec 9. Set it after the Dec 15 class and lower it as annual sales come in
   * (it's updated by hand, so it can lag a sale or two over the holidays).
   *
   * null = hidden. It only shows while the Jan 1 price lock is live.
   *
   * ⚠️ It has to be real: when it reaches 0, the $1,997-with-onboarding-and-
   * 1-on-1 offer has to actually close (move `priceIncrease.at` and
   * `masteryMembership.annualBonus.endsAt` up to that moment), not keep selling.
   */
  spotsLeft: 10 as number | null, // Dec 28: 15 of 25 sold (Brian)
} as const;

export type OnboardingCall = (typeof december.onboardingCalls)[number];

/** The group a new annual member joins right now, or null once the last cutoff passes. */
export function nextOnboarding(now: number = Date.now()): OnboardingCall | null {
  return december.onboardingCalls.find((c) => now < c.joinBy.getTime()) ?? null;
}

/** True until annual goes up on Jan 1. Check per request. */
export function priceLockLive(now: number = Date.now()): boolean {
  return now < december.priceIncrease.at.getTime();
}

/**
 * Plain strings for the client components (Dates don't cross the server/client
 * boundary). Black Friday takes precedence while it's live.
 */
/**
 * The one-time onboarding fee on annual: $0 through Dec 31, then
 * `december.priceIncrease.fee`, except on the night of the Jan 5 class, when
 * it's waived for everyone who joins by midnight ET.
 *
 * With the fee, the first year of annual costs MORE than twelve months of
 * monthly, so pages must not show `annualSavings` or `annualCompareAt` while
 * this is above 0.
 *
 * The GHL annual checkout has to charge the same amount.
 */
export const onboardingFeeWaiver = {
  // Tue Jan 5, 2027, 2:00 PM ET (class starts) to midnight ET.
  from: new Date("2027-01-05T19:00:00Z"),
  until: new Date("2027-01-06T05:00:00Z"),
  label: "midnight ET tonight, January 5",
};

export function onboardingFeeWaived(now: number = Date.now()): boolean {
  return now >= onboardingFeeWaiver.from.getTime() && now < onboardingFeeWaiver.until.getTime();
}

export function onboardingFee(now: number = Date.now()): number {
  return priceLockLive(now) || onboardingFeeWaived(now) ? 0 : december.priceIncrease.fee;
}

export interface AnnualPerks {
  /** One-time fee on annual right now. No savings claims while it's above 0. */
  fee: number;
  onboarding: { label: string; short: string; joinByLabel: string } | null;
  priceLockLive: boolean;
  /** "Only N more at this price", or null when hidden / after Jan 1. */
  spotsLeft: number | null;
}

export function annualPerks(now: number = Date.now()): AnnualPerks {
  const call = nextOnboarding(now);
  return {
    fee: onboardingFee(now),
    onboarding: call ? { label: call.label, short: call.short, joinByLabel: call.joinByLabel } : null,
    priceLockLive: priceLockLive(now),
    spotsLeft: priceLockLive(now) ? december.spotsLeft : null,
  };
}

{
  const pi = december.priceIncrease;
  if (pi.fee + pi.oneOnOneValue !== pi.increase || pi.increaseLabel !== `$${pi.increase.toLocaleString("en-US")}`)
    throw new Error("December: the Jan 1 increase must equal the onboarding fee + the 1-on-1 value.");
  if (pi.at.getTime() !== masteryMembership.annualBonus.endsAt.getTime())
    throw new Error("December: the 1-on-1 has to end exactly when the price goes up, or '$1,000 more' isn't true.");
  if (december.spotsLeft !== null && (!Number.isInteger(december.spotsLeft) || december.spotsLeft < 0))
    throw new Error("December: spotsLeft must be a whole number ≥ 0, or null.");
}

{
  const calls = december.onboardingCalls;
  for (let i = 0; i < calls.length; i++) {
    if (calls[i].joinBy.getTime() >= calls[i].start.getTime())
      throw new Error("December: an onboarding cutoff must come before its call.");
    if (i > 0 && calls[i].joinBy.getTime() <= calls[i - 1].start.getTime())
      throw new Error("December: onboarding calls must be in date order.");
  }
}

/** True while the annual 1-on-1 bonus is still on offer. Check per request. */
export function annualBonusLive(now: number = Date.now()): boolean {
  return now < masteryMembership.annualBonus.endsAt.getTime();
}

/** The annual plan's short note — mentions the 1-on-1 only while it's live. */
export function annualNote(now: number = Date.now()): string {
  return annualBonusLive(now)
    ? "Best value — includes a 1-on-1 with Dr. Jake"
    : masteryMembership.annual.note;
}

// The annual strike-through and savings are arithmetic, not marketing.
// If a price changes, the build fails until all three numbers agree.
if (masteryMembership.monthly.priceNumeric * 12 !== masteryMembership.annualCompareAtNumeric) {
  throw new Error("Mastery membership: annualCompareAt must equal 12x the monthly price.");
}
if (
  masteryMembership.annualCompareAtNumeric - masteryMembership.annual.priceNumeric !==
  Number(masteryMembership.annualSavings.replace(/[^0-9]/g, ""))
) {
  throw new Error("Mastery membership: annualSavings doesn't match compareAt minus annual price.");
}
