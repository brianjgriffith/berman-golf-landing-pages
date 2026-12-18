import { Metadata } from "next";
import { redirect } from "next/navigation";
import Header from "@/components/Header";
import HeroV2 from "@/components/HeroV2";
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
import IntlBanner from "./IntlBanner";
import { intlClass, intlClassOver } from "@/config/intlClass";

export const metadata: Metadata = {
  title: "Free Live Class, Timed for Golfers Outside the US | Dr. Jake Berman",
  description:
    "Gain 20-50 yards without rebuilding your swing. A free live class with Dr. Jake Berman (PT, DPT), Sunday, December 27: 9:30 AM London, 8:30 PM Sydney.",
  robots: { index: false, follow: false },
};

// Per request: once the class is over, send people to the regular class.
export const dynamic = "force-dynamic";

export default function IntlClassPage() {
  if (intlClassOver()) redirect("/free-class");
  const workshops = [intlClass];
  return (
    <main className="min-h-screen">
      <Header banner={<IntlBanner />} />
      <HeroV2 workshops={workshops} withBanner />
      <StatStrip />
      <WrongVsRight />
      <WhatYoullLearn />
      <WalkAwayWith />
      <BonusGift />
      <WhoThisIsFor />
      <Instructor />
      <JakeQuote />
      <Testimonials
        eyebrow="Real Senior Golfers. Real Results."
        title="Don't let them tell you it's just your age."
        subtitle="Real results from golfers who refused to age out of the game."
      />
      <RegistrationForm workshops={workshops} />
      <Footer />
    </main>
  );
}
