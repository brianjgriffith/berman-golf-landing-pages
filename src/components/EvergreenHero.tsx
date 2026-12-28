import Image from "next/image";
import Script from "next/script";
import { evergreen } from "@/config/evergreen";

/**
 * Top of /free-class in evergreen mode (Dec 28, 2026): the opt-in form sits in
 * the hero instead of at the bottom of the page, and every CTA says "watch",
 * not "reserve your seat". Live classes still use HeroV2 + RegistrationForm.
 *
 * The GHL form is embedded ONCE on purpose: GHL counts a view each time the
 * iframe loads, so a second copy would double the views and halve the opt-in
 * rate. Every other CTA on the page links back up to #register.
 */

const bullets = [
  <>Stop swinging &ldquo;loose&rdquo; and start using <strong className="text-white">Ground Force</strong>.</>,
  <>Gain 20+ yards by waking up your <strong className="text-white">&ldquo;asleep&rdquo; muscles</strong>.</>,
  <>Do it all at home today. No range, no course.</>,
];

export default function EvergreenHero() {
  const { form } = evergreen;

  return (
    <section className="pt-24 pb-14 md:pb-20 bg-gradient-to-br from-[#081a2e] via-[#0a2845] to-[#0f4c81] text-white">
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-12 gap-10 items-start">
        {/* Copy */}
        <div className="md:col-span-7 text-center md:text-left md:pt-6">
          <span className="inline-block bg-[#F26B4E] text-white font-bold tracking-widest uppercase text-xs md:text-sm px-5 py-2 rounded-full mb-5">
            Free Class For Senior Golfers
          </span>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-[1.05] tracking-tight mb-4">
            You Don&apos;t Have a Swing Problem. You Have a Body Problem.
          </h1>
          <p className="text-2xl md:text-3xl text-[#F26B4E] font-extrabold leading-tight mb-6 tracking-tight">
            Grab a club and do 3 drills with me at home.
          </p>

          {/* Phones: the form is below the copy, so give them a way straight to it. */}
          <div className="md:hidden mb-8">
            <a
              href="#register"
              className="btn-primary inline-block bg-[#F26B4E] text-white px-8 py-4 rounded-lg font-bold text-lg uppercase tracking-wide shadow-[0_10px_30px_rgba(242,107,78,0.45)]"
            >
              Send Me The Free Class &rarr;
            </a>
            <p className="mt-3 text-sm font-bold text-white/90">Free to watch here through {evergreen.lastDayLabel}</p>
          </div>

          <p className="text-base md:text-lg text-white/90 leading-relaxed mb-6 max-w-xl mx-auto md:mx-0">
            <strong className="text-white">Dr. Jake Berman (PT, DPT)</strong> shows you the biomechanics that add
            distance for senior golfers, without rebuilding your swing. No matter your age or handicap.
          </p>

          <ul className="space-y-3 max-w-xl mx-auto md:mx-0 text-left">
            {bullets.map((b, i) => (
              <li key={i} className="flex items-start gap-3">
                <svg className="w-6 h-6 text-[#F26B4E] flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-base md:text-lg font-semibold text-white/95">{b}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Jake + form */}
        <div id="register" className="md:col-span-5 scroll-mt-24">
          <div className="relative w-32 h-32 mx-auto -mb-6 z-10 rounded-full overflow-hidden border-4 border-white bg-[#F26B4E]">
            <Image src="/jake-orange.png" alt="Dr. Jake Berman" fill className="object-cover object-top" priority />
          </div>
          <div className="bg-white text-gray-900 rounded-2xl p-6 md:p-8 pt-10 md:pt-10 shadow-2xl">
            <h2 className="text-2xl md:text-3xl font-extrabold text-center mb-2">Watch The Free Class Now</h2>
            <p className="text-center text-gray-600 mb-3">Tell me where to send it. It opens on the next page.</p>
            <p className="text-center font-bold text-[#c8472b] mb-2">
              Free to watch here through {evergreen.lastDayLabel}
            </p>
            <div className="w-full min-h-[560px]">
              <iframe
                src={form.src}
                style={{ width: "100%", height: "560px", border: "none", borderRadius: "3px" }}
                id={form.id}
                data-layout='{"id":"INLINE"}'
                data-trigger-type="alwaysShow"
                data-trigger-value=""
                data-activation-type="alwaysActivated"
                data-activation-value=""
                data-deactivation-type="neverDeactivate"
                data-deactivation-value=""
                data-form-name={form.formName}
                data-height="560"
                data-layout-iframe-id={form.id}
                data-form-id={form.formId}
                title={form.formName}
              />
            </div>
            <p className="text-center text-gray-500 text-sm mt-2">
              About an hour · plus a free digital copy of The Berman Method
            </p>
          </div>
        </div>
      </div>
      <Script src="https://link.physiofunnels.com/js/form_embed.js" strategy="lazyOnload" />
    </section>
  );
}
