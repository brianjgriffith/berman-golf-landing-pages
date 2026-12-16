import { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { openHouse, openHouseCalendarUrl } from "@/config/openHouse";

// Where the open-house GHL form lands (On Submit → Open URL →
// gaindistance.com/open-house/thank-you). Shows the Zoom link once it's in
// config/openHouse.ts; until then, it says the link comes by email.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "You're In | Senior Golf Mastery Open House",
  description: "Your seat for the Senior Golf Mastery open house with Dr. Jake Berman is saved.",
  robots: { index: false, follow: false },
};

export default function OpenHouseThankYouPage() {
  return (
    <main className="min-h-screen bg-[#f5ede0] text-[#1a365d]">
      <Header />
      <section className="pt-28 md:pt-32 pb-16 md:pb-20">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <p className="text-[11px] md:text-xs font-bold tracking-[0.35em] uppercase mb-6">You&apos;re In</p>
          <h1 className="font-display text-[clamp(2.5rem,7vw,4.5rem)] font-black leading-[0.95] tracking-tight mb-6">
            See You At The Open House.
          </h1>
          <p className="font-serif text-lg sm:text-xl text-[#1a365d]/80 leading-relaxed max-w-xl mx-auto mb-8">
            Bring your questions. Jake will walk you through Senior Golf Mastery live and answer anything you want to
            know.
          </p>

          <div className="inline-block bg-white border-2 border-[#1a365d] px-8 py-6 shadow-[0_10px_30px_rgba(26,54,93,0.12)]">
            <p className="text-[11px] font-bold tracking-[0.3em] uppercase text-[#F26B4E] mb-2">Live On Zoom</p>
            <p className="font-display text-2xl sm:text-3xl font-black leading-tight">{openHouse.date}</p>
            <p className="font-display text-xl sm:text-2xl font-black text-[#1a365d]/80 mb-1">{openHouse.time}</p>
            <p className="text-sm text-[#1a365d]/60 mb-5">{openHouse.zones}</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={openHouseCalendarUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-[#F26B4E] text-white px-8 py-4 rounded-md font-extrabold uppercase tracking-wider hover:bg-[#e05a3d]"
              >
                Add To My Calendar &rarr;
              </a>
              {openHouse.zoomUrl && (
                <a
                  href={openHouse.zoomUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-[#1a365d] text-white px-8 py-4 rounded-md font-extrabold uppercase tracking-wider hover:bg-[#0f2440]"
                >
                  Zoom Link
                </a>
              )}
            </div>
          </div>

          <p className="font-serif text-[#1a365d]/75 mt-10 max-w-xl mx-auto">
            {openHouse.zoomUrl ? "We'll also email you the link and send reminders" : "Your Zoom link and reminders come by email"}{" "}
            from <strong>distance@bermangolf.com</strong>. Add it to your contacts so they don&apos;t land in spam.
          </p>
        </div>
      </section>
      <Footer />
    </main>
  );
}
