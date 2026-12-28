import { Metadata } from "next";
import Header from "@/components/Header";
import HeroV2 from "@/components/HeroV2";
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
import RegistrationForm from "@/components/RegistrationForm";
import Footer from "@/components/Footer";
import { currentWorkshop, type Workshop } from "@/config/workshops";
import { evergreenLive, evergreenVideoId } from "@/config/evergreen";
import { openHouseOver } from "@/config/openHouse";
import { redirect } from "next/navigation";

// Per request, like the page: the title drops "Live" once the class is evergreen.
export function generateMetadata(): Metadata {
  const live = !evergreenLive();
  const kind = live ? "Free Live Class" : "Free Class";
  return {
    title: `Out-Drive Your Buddies | ${kind} with Dr. Jake Berman`,
    description: `Gain 20-50 yards without rebuilding your swing. ${live ? "Join" : "Watch"} Dr. Jake Berman (PT, DPT) ${live ? "for a free, live class" : "teach his free class"} on the biomechanics that add distance for senior golfers — no matter your age or handicap.`,
    openGraph: {
      title: `Out-Drive Your Buddies | ${kind}`,
      description: `${live ? "Free live class" : "Free class"} with Dr. Jake Berman on how senior golfers are gaining 20-50 yards without rebuilding their swing.`,
      type: "website",
    },
  };
}

// Per request: the class on offer flips to the next date when one ends, and
// the whole page turns evergreen ("watch now") once the Dec 15 class is over
// (config/evergreen.ts).
export const dynamic = "force-dynamic";

export default function FreeClassPage() {
  const isEvergreen = evergreenLive();
  // Dec 16 (Brian): until the evergreen video is uploaded, /free-class sends
  // people to the Dec 22 open house instead of a "being uploaded" page. After
  // the open house ends it falls back to the evergreen page (the open house
  // page links back here, so this must stop then or it would loop).
  if (isEvergreen && !evergreenVideoId() && !openHouseOver()) redirect("/open-house");
  // Evergreen puts its one form in the hero (EvergreenHero); live classes keep
  // it at the bottom (RegistrationForm).
  const workshops: Workshop[] = [currentWorkshop()];
  const evergreenCta = isEvergreen ? "Send Me The Free Class" : undefined;
  return (
    <main className="min-h-screen">
      <Header />
      {isEvergreen ? <EvergreenHero /> : <HeroV2 workshops={workshops} />}
      <StatStrip />
      <WrongVsRight />
      <WhatYoullLearn />
      <WalkAwayWith evergreen={isEvergreen} />
      <BonusGift evergreen={isEvergreen} />
      <WhoThisIsFor ctaLabel={evergreenCta} />
      <Instructor />
      <JakeQuote />
      <Testimonials
        eyebrow="Real Senior Golfers. Real Results."
        title="Don't let them tell you it's just your age."
        subtitle="Real results from golfers who refused to age out of the game."
        ctaLabel={evergreenCta}
      />
      {!isEvergreen && <RegistrationForm workshops={workshops} />}
      <Footer />
    </main>
  );
}
