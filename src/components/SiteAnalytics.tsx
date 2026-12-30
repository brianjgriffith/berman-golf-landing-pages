"use client";

import { Analytics, type BeforeSendEvent } from "@vercel/analytics/next";
import { WINNER, HERO_PHOTO_COOKIE, asHeroPhoto } from "@/config/heroPhotoTest";

const TESTED = ["/free-class", "/free-class/thank-you"];

function heroPhotoFromCookie() {
  const match = document.cookie.match(new RegExp(`(?:^|; )${HERO_PHOTO_COOKIE}=([^;]*)`));
  return asHeroPhoto(match?.[1]);
}

// Form redirects can carry a name or email in the query string, so only UTMs
// are ever sent. Free-class views also get the visitor's hero photo added to
// the path (see config/heroPhotoTest.ts).
function beforeSend(event: BeforeSendEvent) {
  const url = new URL(event.url);
  for (const key of [...url.searchParams.keys()]) {
    if (!key.startsWith("utm_")) url.searchParams.delete(key);
  }
  url.hash = "";
  const path = url.pathname.replace(/\/$/, "");
  if (!WINNER && TESTED.includes(path)) {
    const photo = heroPhotoFromCookie();
    if (photo) url.pathname = `${path}/photo-${photo}`;
  }
  return { ...event, url: url.toString() };
}

export default function SiteAnalytics() {
  return <Analytics beforeSend={beforeSend} />;
}
