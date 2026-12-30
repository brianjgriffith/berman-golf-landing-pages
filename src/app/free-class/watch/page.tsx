import { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { evergreen, evergreenVideoId } from "@/config/evergreen";
import {
  masteryMembership as mm,
  december as dec,
  annualBonusLive,
  annualPerks,
} from "@/config/masteryMembership";

// The evergreen class (config/evergreen.ts). The GHL evergreen form redirects
// here on submit, and the evergreen emails link here.
//
// Per request: the next onboarding group, the 1-on-1 and the Jan 1 notice all
// switch at fixed instants (config/masteryMembership.ts).
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Watch the Free Class | Dr. Jake Berman",
  description: "Dr. Jake Berman's free class for senior golfers: turn, load and sequence.",
  robots: { index: false, follow: false },
};

function Check() {
  return (
    <svg className="w-5 h-5 text-[#F26B4E] flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
    </svg>
  );
}

export default function FreeClassWatchPage() {
  const perks = annualPerks();
  const bonusLive = annualBonusLive();
  const pi = dec.priceIncrease;
  const videoId = evergreenVideoId();

  const annualIncludes = [
    "The full 7-step Berman Method, Address to Finish, done at home",
    "Swing reviews from Dr. Jake: upload your homework, he tells you what to fix next",
    "Monthly live group coaching, your personalized practice plan, and the full video library",
    perks.onboarding
      ? `Live group onboarding with Jake, ${perks.onboarding.label} (join by ${perks.onboarding.joinByLabel})`
      : null,
    bonusLive ? `A free 1-on-1 session with Dr. Jake, through ${mm.annualBonus.endsLabel}` : null,
    dec.workshopTicket.label,
  ].filter((x): x is string => x !== null);

  return (
    <main className="min-h-screen bg-[#f5ede0] text-[#1a365d]">
      <Header />

      {/* The class */}
      <section className="pt-28 md:pt-32 pb-12">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-[11px] md:text-xs font-bold tracking-[0.35em] uppercase text-[#F26B4E] mb-4">
            Your Free Class Is Ready
          </p>
          <h1 className="font-display text-[clamp(2rem,6vw,4rem)] font-black leading-[0.95] tracking-tight mb-4">
            Grab a Club. Let&apos;s Go.
          </h1>
          <p className="font-serif text-lg md:text-xl text-[#1a365d]/80 max-w-2xl mx-auto mb-8">
            You don&apos;t have a swing problem. You have a body problem, and body problems are fixable at any
            age. Stand up, find a little space, and do the drills with me.
          </p>

          {videoId ? (
            <div className="relative w-full aspect-video bg-black shadow-[0_20px_50px_rgba(26,54,93,0.25)] border-2 border-[#1a365d]">
              <iframe
                className="absolute inset-0 w-full h-full"
                src={`https://www.youtube-nocookie.com/embed/${videoId}?rel=0&modestbranding=1`}
                title="Free class with Dr. Jake Berman"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          ) : (
            <div className="w-full aspect-video bg-white border-2 border-dashed border-[#1a365d]/40 flex items-center justify-center p-8">
              <div>
                <p className="font-display text-2xl font-black mb-2">The class is being uploaded</p>
                <p className="font-serif text-[#1a365d]/70">
                  Check back shortly. We&apos;ll also email you the link from distance@bermangolf.com.
                </p>
              </div>
            </div>
          )}
          {videoId && evergreen.chapters && (
            <p className="mt-4 text-sm font-bold uppercase tracking-[0.15em] text-[#1a365d]/70">{evergreen.chapters}</p>
          )}
        </div>
      </section>

      {/* The offer */}
      <section id="join" className="pb-20 scroll-mt-24">
        <div className="max-w-3xl mx-auto px-4">
          <div className="bg-white border-2 border-[#1a365d] p-8 md:p-10 shadow-[0_10px_30px_rgba(26,54,93,0.12)]">
            <p className="text-xs font-bold tracking-[0.3em] uppercase text-[#F26B4E] mb-2 text-center">
              Felt Something Click?
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-black text-center mb-3">
              Do This With Me All Year
            </h2>
            <p className="font-serif text-center text-[#1a365d]/75 mb-8 max-w-xl mx-auto">
              Senior Golf Mastery is the whole system, with me in your corner. Annual is{" "}
              <strong className="text-[#1a365d]">{mm.annual.price}{mm.annual.cadence}</strong>
              {perks.fee > 0 && ` plus a one-time $${perks.fee} onboarding fee`}, and it comes with:
            </p>

            <ul className="space-y-3 mb-8">
              {annualIncludes.map((line) => (
                <li key={line} className="flex items-start gap-3">
                  <Check />
                  <span className="font-serif text-lg leading-snug">{line}</span>
                </li>
              ))}
            </ul>

            {perks.priceLockLive && (
              <div className="bg-amber-50 border-2 border-amber-300 p-5 mb-8 text-center">
                <p className="text-xs font-bold tracking-widest uppercase text-amber-700 mb-1">
                  Annual goes up {pi.increaseLabel} on January 1
                </p>
                {perks.spotsLeft !== null && (
                  <p className="text-lg font-extrabold text-amber-800 mb-1">Only {perks.spotsLeft} more at this price</p>
                )}
                <p className="text-gray-800">
                  {pi.whatChanges} Join by {pi.deadlineLabel} and you get both.
                </p>
              </div>
            )}

            <div className="text-center">
              <a
                href={mm.annual.checkoutPath}
                className="inline-block bg-[#F26B4E] text-white px-10 py-5 rounded-md font-extrabold text-lg sm:text-xl uppercase tracking-wider hover:bg-[#e05a3d] shadow-[0_10px_30px_rgba(242,107,78,0.4)] hover:-translate-y-0.5 transition-all"
              >
                Join Annual at {mm.annual.price} &rarr;
              </a>
              <p className="mt-4 text-sm text-[#1a365d]/70">
                Rather test the water? Monthly is {mm.monthly.price}{mm.monthly.cadence} (no onboarding, 1-on-1 or workshop
                ticket).{" "}
                <a href={mm.path} className="font-semibold underline hover:text-[#F26B4E]">
                  See everything inside
                </a>
                .
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-[#1a365d]/15 text-center">
              <p className="font-display font-black uppercase tracking-tight mb-1">{mm.guarantee.title}</p>
              <p className="font-serif text-sm text-[#1a365d]/75 max-w-xl mx-auto">{mm.guarantee.body}</p>
            </div>
          </div>

          <p className="text-center mt-10 font-serif italic text-[#1a365d]/70">
            If you don&apos;t plan on dying this year, why not plan on being better? Let the big dog eat, baby!
          </p>
        </div>
      </section>

      <Footer variant="poster" />
    </main>
  );
}
