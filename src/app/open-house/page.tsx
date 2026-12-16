import { Metadata } from "next";
import Image from "next/image";
import Script from "next/script";
import Header from "@/components/Header";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";
import { openHouse, openHouseOver } from "@/config/openHouse";
import { december } from "@/config/masteryMembership";

// Senior Golf Mastery open house, Tue Dec 22 (config/openHouse.ts).
// One section on purpose: who it's for, what happens, why now, sign up.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Senior Golf Mastery Open House | Live Q&A with Dr. Jake Berman",
  description: `Look inside Senior Golf Mastery and ask Dr. Jake Berman anything, live on Zoom. ${openHouse.date} at ${openHouse.time}. Free.`,
  openGraph: {
    title: "Senior Golf Mastery Open House | Live Q&A",
    description: `Look inside the program and ask Dr. Jake anything. ${openHouse.date}, ${openHouse.time}.`,
    type: "website",
  },
};

const check = (
  <svg className="w-6 h-6 text-[#F26B4E] flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
  </svg>
);

export default function OpenHousePage() {
  const over = openHouseOver();
  const pi = december.priceIncrease;
  const { form } = openHouse;

  return (
    <main className="min-h-screen">
      <Header />

      <section className="pt-24 pb-14 md:pb-20 bg-gradient-to-br from-[#081a2e] via-[#0a2845] to-[#0f4c81] text-white">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-12 gap-10 items-start">
          {/* Copy */}
          <div className="md:col-span-7 text-center md:text-left">
            <span className="inline-block bg-[#F26B4E] text-white font-bold tracking-widest uppercase text-xs md:text-sm px-5 py-2 rounded-full mb-5">
              Live On Zoom · {openHouse.date} · {openHouse.time}
            </span>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-[1.05] tracking-tight mb-4">
              The Senior Golf Mastery Open House
            </h1>
            <p className="text-2xl md:text-3xl text-[#F26B4E] font-extrabold leading-tight mb-6 tracking-tight">
              Look around inside. Ask me anything.
            </p>

            <p className="text-base md:text-lg text-white/90 leading-relaxed mb-6 max-w-xl mx-auto md:mx-0">
              Want to play better golf in 2027, but not 100% sure Senior Golf Mastery will get you there? Come
              find out. <strong className="text-white">Dr. Jake Berman (PT, DPT)</strong> opens the doors live
              and answers your questions, about your swing, your body, or whether this is right for you.
            </p>

            <ul className="space-y-3 mb-8 max-w-xl mx-auto md:mx-0 text-left">
              <li className="flex items-start gap-3">
                {check}
                <span className="text-base md:text-lg font-semibold text-white/95">
                  <strong className="text-white">The full tour.</strong> Jake shares his screen and walks you through the
                  7 steps, the swing reviews and the member community.
                </span>
              </li>
              <li className="flex items-start gap-3">
                {check}
                <span className="text-base md:text-lg font-semibold text-white/95">
                  <strong className="text-white">Your questions, answered live.</strong> Nothing&apos;s off the table.
                </span>
              </li>
              <li className="flex items-start gap-3">
                {check}
                <span className="text-base md:text-lg font-semibold text-white/95">
                  <strong className="text-white">No pressure.</strong> Come see it for yourself, then decide.
                </span>
              </li>
            </ul>

            <div className="bg-white/10 border border-white/20 rounded-xl p-5 max-w-xl mx-auto md:mx-0 text-left">
              <p className="font-extrabold text-white mb-1">Why before January 1?</p>
              <p className="text-white/85 leading-relaxed">
                On January 1, annual goes up {pi.increaseLabel}. {pi.whatChanges} Join by{" "}
                {pi.deadlineLabel} and you get both.
              </p>
            </div>
          </div>

          {/* Jake + form */}
          <div id="register" className="md:col-span-5 scroll-mt-24">
            <div className="relative w-40 h-40 mx-auto -mb-6 z-10 rounded-full overflow-hidden border-4 border-white bg-[#F26B4E]">
              <Image src="/jake-orange.png" alt="Dr. Jake Berman" fill className="object-cover object-top" priority />
            </div>
            <div className="bg-white text-gray-900 rounded-2xl p-6 md:p-8 pt-10 shadow-2xl">
              {over ? (
                <div className="text-center py-6">
                  <p className="text-2xl font-extrabold mb-3">The open house has ended</p>
                  <p className="text-gray-600 mb-6">Thanks to everyone who came. You can still watch Jake&apos;s free class.</p>
                  <a
                    href="/free-class"
                    className="inline-block bg-[#F26B4E] text-white px-8 py-4 rounded-lg font-bold uppercase tracking-wide hover:bg-[#e05a3d]"
                  >
                    Watch The Free Class &rarr;
                  </a>
                </div>
              ) : (
                <>
                  <h2 className="text-2xl md:text-3xl font-extrabold text-center mb-1">Save Your Seat</h2>
                  <p className="text-center text-gray-600 mb-1">
                    {openHouse.date} · <strong>{openHouse.time}</strong>
                  </p>
                  <p className="text-center text-gray-500 text-sm mb-6">{openHouse.zones}</p>
                  {!form.formId ? (
                    <div className="rounded-xl bg-gray-50 border-2 border-dashed border-gray-300 p-8 text-center">
                      <p className="text-xl font-bold mb-2">Registration opens shortly</p>
                      <p className="text-gray-600">
                        Check back soon, or email{" "}
                        <a href="mailto:distance@bermangolf.com" className="font-semibold text-[#F26B4E] hover:underline">
                          distance@bermangolf.com
                        </a>{" "}
                        and we&apos;ll save you a seat.
                      </p>
                    </div>
                  ) : (
                    <div className="w-full min-h-[600px]">
                      <iframe
                        src={form.src}
                        style={{ width: "100%", height: "600px", border: "none", borderRadius: "3px" }}
                        id={form.id}
                        data-layout='{"id":"INLINE"}'
                        data-trigger-type="alwaysShow"
                        data-trigger-value=""
                        data-activation-type="alwaysActivated"
                        data-activation-value=""
                        data-deactivation-type="neverDeactivate"
                        data-deactivation-value=""
                        data-form-name={form.formName}
                        data-height="600"
                        data-layout-iframe-id={form.id}
                        data-form-id={form.formId}
                        title={form.formName}
                      />
                    </div>
                  )}
                  <p className="text-center text-gray-500 text-xs mt-4">Free · about an hour · your Zoom link comes by email</p>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      <Testimonials
        eyebrow="Real Senior Golfers. Real Results."
        title="Hear it from the members"
        subtitle="Senior golfers who refused to age out of the game."
        ctaLabel="Save My Seat"
      />

      <Footer />
      {form.formId && !over && <Script src="https://link.physiofunnels.com/js/form_embed.js" strategy="lazyOnload" />}
    </main>
  );
}
