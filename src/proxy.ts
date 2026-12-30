import { NextResponse, type NextRequest } from "next/server";
import { challengeOwnsFunnel } from "@/config/funnelSwitch";
import { evergreenLive } from "@/config/evergreen";
import { WINNER, HERO_PHOTO_COOKIE, HERO_PHOTO_HEADER, asHeroPhoto } from "@/config/heroPhotoTest";

const CHALLENGE = "/20-more-yards";
const WEBCLASS = "/free-class";

// The archived webclass page always follows the live one.
const ARCHIVED = "/free-class-v1";

const VANITY_HOST = /^(?:www\.)?20moreyards\.com$/i;

// Hero photo test (config/heroPhotoTest.ts): keep the visitor's photo, or pick
// one 50/50 on a first visit. Off while /free-class is evergreen.
function serveFreeClass(request: NextRequest, rewriteTo?: URL) {
  const headers = new Headers(request.headers);
  headers.delete(HERO_PHOTO_HEADER);
  const testing = !WINNER && !evergreenLive();
  const known = asHeroPhoto(request.cookies.get(HERO_PHOTO_COOKIE)?.value);
  const photo = known ?? (Math.random() < 0.5 ? "jake" : "coaching");
  if (testing) headers.set(HERO_PHOTO_HEADER, photo);

  const init = { request: { headers } };
  const response = rewriteTo ? NextResponse.rewrite(rewriteTo, init) : NextResponse.next(init);
  if (testing && !known) {
    response.cookies.set(HERO_PHOTO_COOKIE, photo, { maxAge: 60 * 60 * 24 * 90, path: "/", sameSite: "lax" });
  }
  return response;
}

// Send whichever opt-in page doesn't own the funnel to the one that does.
// See config/funnelSwitch.ts.
export default function proxy(request: NextRequest) {
  const owner = challengeOwnsFunnel() ? CHALLENGE : WEBCLASS;
  const { pathname } = request.nextUrl;

  // 20moreyards.com root serves the owning page under its own clean URL.
  // Rewrite (not redirect) so the vanity domain stays in the address bar.
  //
  // This lives here rather than in next.config's `beforeFiles` rewrites
  // because those run *after* the proxy.
  if (pathname === "/" && VANITY_HOST.test(request.headers.get("host") ?? "")) {
    const url = request.nextUrl.clone();
    url.pathname = owner;
    return owner === WEBCLASS ? serveFreeClass(request, url) : NextResponse.rewrite(url);
  }

  // 307, not 308: ownership flips back and forth between runs, so browsers
  // must not cache any of these as permanent.
  const nonOwner = owner === WEBCLASS ? CHALLENGE : WEBCLASS;
  if (pathname === nonOwner || pathname === ARCHIVED) {
    const url = request.nextUrl.clone();
    url.pathname = owner;
    // clone() carries the query string, so ad UTMs survive the hop.
    return NextResponse.redirect(url, 307);
  }

  if (pathname === WEBCLASS) return serveFreeClass(request);

  return NextResponse.next();
}

// Exact paths only — /20-more-yards/replay and /20-more-yards/thank-you must
// never be caught here.
export const config = {
  matcher: ["/", "/free-class", "/free-class-v1", "/20-more-yards"],
};
