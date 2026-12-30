/**
 * Hero photo split test on /free-class (live-class version of the page).
 *
 *   jake      Jake alone at address, with the body labels
 *   coaching  Jake coaching a senior golfer
 *
 * src/proxy.ts puts each new visitor in one group, 50/50, and remembers it in a
 * cookie, so a returning visitor keeps seeing the same photo.
 *
 * Each photo has its own GHL form (config/workshops.ts: `form` for jake,
 * `coachingForm` for coaching), so GHL counts views and sign-ups per photo:
 * Sites > Forms > Analytics. Both forms redirect to the same thank-you page, and
 * both must be triggers on that class's sign-up workflow.
 *
 * A class with no `coachingForm` shows everyone the "jake" photo.
 *
 * To end the test, set WINNER to the photo that won.
 */
export const heroPhotos = ["jake", "coaching"] as const;
export type HeroPhoto = (typeof heroPhotos)[number];

export const WINNER: HeroPhoto | null = null;

export const HERO_PHOTO_COOKIE = "bg_hero_photo";
/** Request header the proxy uses to hand the group to the page on a first visit. */
export const HERO_PHOTO_HEADER = "x-hero-photo";

export function asHeroPhoto(value: string | null | undefined): HeroPhoto | null {
  return heroPhotos.find((p) => p === value) ?? null;
}
