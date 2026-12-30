import { Metadata } from "next";
import Header from "@/components/Header";
import EvergreenHero from "@/components/EvergreenHero";
import StatStrip from "@/components/StatStrip";
import WrongVsRight from "@/components/WrongVsRight";
import WhatYoullLearn from "@/components/WhatYoullLearn";
import WalkAwayWith from "@/components/WalkAwayWith";
import BonusGift from "@/components/BonusGift";
import WhoThisIsFor from "@/components/WhoThisIsFor";
import Instructor from "@/components/Instructor";
import JakeQuote from "@/components/JakeQuote";
import Testimonials from "@/components/Testimonials";
import FreeClass2027 from "@/components/FreeClass2027";
import Footer from "@/components/Footer";
import { currentWorkshop } from "@/config/workshops";
import { WINNER, HERO_PHOTO_HEADER, asHeroPhoto } from "@/config/heroPhotoTest";
import { evergreenLive, evergreenVideoId } from "@/config/evergreen";
import { openHouseOver } from "@/config/openHouse";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

// Per request, like the page: the title drops "Live" once the class is evergreen.
export function generateMetadata(): Metadata {
  if (evergreenLive()) {
    return {
      title: "Out-Drive Your Buddies | Free Class with Dr. Jake Berman",
      description:
        "Gain 20-50 yards without rebuilding your swing. Watch Dr. Jake Berman (PT, DPT) teach his free class on the biomechanics that add distance for senior golfers — no matter your age or handicap.",
      openGraph: {
        title: "Out-Drive Your Buddies | Free Class",
        description:
          "Free class with Dr. Jake Berman on how senior golfers are gaining 20-50 yards without rebuilding their swing.",
        type: "website",
      },
    };
  }
  const title = "Move Your Body Better. Swing The Club Easier. | Free Live Class";
  const description =
    "A free live class for senior golfers. Dr. Jake Berman, Doctor of Physical Therapy, takes you through three simple drills you can do at home to get your distance back.";
  return { title, description, openGraph: { title, description, type: "website" } };
}

// Per request: the class on offer flips to the next date when one ends, and
// the whole page turns evergreen ("watch now") once the Dec 15 class is over
// (config/evergreen.ts).
export const dynamic = "force-dynamic";

interface PageProps {
  searchParams: Promise<{ preview?: string; photo?: string }>;
}

export default async function FreeClassPage({ searchParams }: PageProps) {
  // Off production only: ?preview=live shows the live-class page early, and
  // &photo=jake or &photo=coaching picks the hero photo.
  const params = process.env.VERCEL_ENV === "production" ? {} : await searchParams;
  const isEvergreen = evergreenLive() && params.preview !== "live";
  // Dec 16 (Brian): until the evergreen video is uploaded, /free-class sends
  // people to the Dec 22 open house instead of a "being uploaded" page. After
  // the open house ends it falls back to the evergreen page (the open house
  // page links back here, so this must stop then or it would loop).
  if (isEvergreen && !evergreenVideoId() && !openHouseOver()) redirect("/open-house");
  if (!isEvergreen) {
    const workshop = currentWorkshop();
    const picked =
      asHeroPhoto(params.photo) ?? WINNER ?? asHeroPhoto((await headers()).get(HERO_PHOTO_HEADER)) ?? "jake";
    const photo = workshop.coachingForm || WINNER ? picked : "jake";
    const form = (photo === "coaching" && workshop.coachingForm) || workshop.form;
    return <FreeClass2027 workshop={{ ...workshop, form }} photo={photo} />;
  }
  const evergreenCta = "Send Me The Free Class";
  return (
    <main className="min-h-screen">
      <Header />
      <EvergreenHero />
      <StatStrip />
      <WrongVsRight />
      <WhatYoullLearn />
      <WalkAwayWith evergreen />
      <BonusGift evergreen />
      <WhoThisIsFor ctaLabel={evergreenCta} />
      <Instructor />
      <JakeQuote />
      <Testimonials
        eyebrow="Real Senior Golfers. Real Results."
        title="Don't let them tell you it's just your age."
        subtitle="Real results from golfers who refused to age out of the game."
        ctaLabel={evergreenCta}
      />
      <Footer />
    </main>
  );
}
