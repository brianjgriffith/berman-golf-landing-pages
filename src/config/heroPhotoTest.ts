/**
 * Hero photo split test on /free-class (live-class version of the page).
 *
 *   jake      Jake alone at address, with the body labels
 *   coaching  Jake coaching a senior golfer
 *
 * src/proxy.ts puts each new visitor in one group, 50/50, and remembers it in a
 * cookie, so a returning visitor keeps seeing the same photo. SiteAnalytics
 * reads the same cookie and reports page views as
 *   /free-class/photo-jake            /free-class/photo-coaching
 *   /free-class/thank-you/photo-jake  /free-class/thank-you/photo-coaching
 * Sign-up rate per photo = thank-you visitors / page visitors.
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
