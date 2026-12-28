"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { seniorGolfMasteryCohort as cohort } from "@/config/cohort";
import { twentyMoreYardsEvent, isWaitlist } from "@/config/events";
import { clubhouse } from "@/config/clubhouse";
import { masteryMembership, eventsMembership } from "@/config/masteryMembership";
import { evergreen, evergreenLive } from "@/config/evergreen";

/**
 * `banner` renders a strip under the nav, inside the fixed header, so it stays
 * on screen while the page scrolls (used for the Black Friday bar on /mastery).
 * Pages that pass one need extra top padding on their first section.
 */
export default function Header({ banner }: { banner?: ReactNode } = {}) {
  const pathname = usePathname();

  const getCtaConfig = () => {
    // Thank-you pages (poster): keep it non-salesy — just a help link.
    if (
      pathname === "/20-more-yards/thank-you" ||
      pathname === "/senior-golf-mastery/thank-you" ||
      pathname === masteryMembership.thankYouPath ||
      pathname === eventsMembership.thankYouPath ||
      pathname === "/free-class-intl/thank-you"
    ) {
      return { text: "Need Help?", href: "mailto:distance@bermangolf.com", isPopup: false };
    }
    if (pathname === "/senior-golf-mastery-cohort") {
      return { text: `Enroll Now - ${cohort.price}`, href: "/senior-golf-mastery-cohort/checkout", isPopup: false };
    }
    // Replay page (poster): point warm viewers at the post-challenge offer.
    if (pathname === "/20-more-yards/replay") {
      return { text: "Choose Your Plan", href: `${masteryMembership.path}#join`, isPopup: false };
    }
    // Evergreen class: the watch page sells, the opt-in says "watch now".
    if (pathname === evergreen.watchPath) {
      return { text: "Choose Your Plan", href: `${masteryMembership.path}#join`, isPopup: false };
    }
    if (pathname === "/free-class" && evergreenLive()) {
      return { text: "Watch Free", href: "#register", isPopup: false };
    }
    if (pathname === masteryMembership.path || pathname === eventsMembership.path) {
      return { text: "Choose Your Plan", href: "#join", isPopup: false };
    }
    if (pathname === "/free-book/thank-you" || pathname === "/senior-golf-warm-up/thank-you") {
      return { text: "Join The Clubhouse", href: clubhouse.path, isPopup: false };
    }
    if (pathname === "/free-book") {
      return { text: "Get Free Book", href: "#get-book", isPopup: true };
    }
    if (pathname === "/10yards-30days") {
      return { text: "Enroll Now - $97", href: "#enroll", isPopup: false };
    }
    if (pathname === "/senior-golf-mastery" || pathname === "/senior-golf-mastery/checkout") {
      return { text: "Enroll Now - $997", href: "/senior-golf-mastery/checkout", isPopup: false };
    }
    if (pathname === "/community") {
      return {
        text: `Join - ${clubhouse.monthly.price}${clubhouse.monthly.cadence}`,
        href: "#join",
        isPopup: false,
      };
    }
    if (pathname === "/20-more-yards") {
      return {
        text: isWaitlist(twentyMoreYardsEvent) ? "Join The Waitlist" : "Reserve My Seat",
        href: "#register",
        isPopup: false,
      };
    }
    return { text: "Save My Spot", href: "#register", isPopup: false };
  };

  const { text: ctaText, href: ctaHref, isPopup } = getCtaConfig();
  const posterRoutes = [
    "/20-more-yards",
    "/20-more-yards/thank-you",
    "/20-more-yards/replay",
    "/senior-golf-mastery-cohort",
    "/senior-golf-mastery/thank-you",
  ];
  const isPoster = posterRoutes.includes(pathname);

  const handlePopupClick = () => {
    window.dispatchEvent(new CustomEvent("openBookPopup"));
  };

  if (isPoster) {
    return (
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#1a365d] text-[#f5ede0] border-b-2 border-[#1a365d]">
        <div className="max-w-7xl mx-auto px-4 py-3 md:py-4 flex items-center justify-between gap-4">
          <a href="/20-more-yards" className="flex items-baseline gap-2 group">
            <span className="font-display text-xl md:text-2xl font-black uppercase tracking-tight text-[#F26B4E] leading-none">
              Berman
            </span>
            <span className="font-display text-xl md:text-2xl font-black uppercase tracking-tight text-[#f5ede0] leading-none">
              Golf
            </span>
          </a>
          <a
            href={ctaHref}
            className="inline-block bg-[#F26B4E] text-white px-4 sm:px-6 py-2.5 font-bold text-xs sm:text-sm uppercase tracking-[0.15em] hover:bg-[#e05a3d] transition-colors"
          >
            {ctaText} <span aria-hidden>&rarr;</span>
          </a>
        </div>
      </header>
    );
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-2xl font-bold">
            <span className="text-[#F26B4E]">BERMAN</span>
            <span className="text-gray-800">GOLF</span>
          </span>
        </div>
        {isPopup ? (
          <button
            onClick={handlePopupClick}
            className="btn-primary bg-[#F26B4E] text-white px-6 py-2 rounded-full font-semibold text-sm hover:bg-[#e05a3d] cursor-pointer"
          >
            {ctaText}
          </button>
        ) : (
          <a
            href={ctaHref}
            className="btn-primary bg-[#F26B4E] text-white px-6 py-2 rounded-full font-semibold text-sm hover:bg-[#e05a3d]"
          >
            {ctaText}
          </a>
        )}
      </div>
      {banner}
    </header>
  );
}
