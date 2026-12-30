import Image from "next/image";
import type { ReactNode } from "react";
import { Band, BODY, figtree, Footer2027, H2, Wordmark, WRAP, WayCard } from "@/components/look2027";
import { december as dec, membershipFor, onboardingFeeWaiver, usd, type AnnualPerks, type SgmChannel } from "@/config/masteryMembership";

// The /mastery sales page from Jan 1, 2027 (and /sgm, its mirror). Until then
// the older page runs, with the year-end deadline on it.
// Same offer and prices, from config/masteryMembership.ts.

const alone = [
  "Buy a course and watch it alone",
  "Guess whether you’re doing it right",
  "Practice the wrong move for months",
  "End up back where you started",
];
const withJake = [
  "Follow one plan, step by step",
  "Send your swing and get it broken down",
  "Ask Jake your questions live every month",
  "Track your progress instead of guessing",
];

// Existing quotes, shortened. Check the testimonial notes before adding numbers.
const stories = [
  { age: 65, quote: "It’s so simple as long as you just follow the instructions.", name: "Perry, Knoxville, TN", result: "Driver average: 200 to 220 yards", video: "n-yNUxO1fGM" },
  { age: 69, quote: "It really taught me about the body and how to use the body.", name: "Richard, Naples, FL", result: "Three club lengths shorter from tee to green", video: "jgMnW1dy1lU" },
  { age: 77, quote: "I was 80% certain I was canceling my golf club membership.", name: "Michael, Quail Creek, FL", result: "Gained 50 yards with the driver", video: "JpIUsGG1nhk" },
  { age: 78, quote: "Now five out of five driver shots are right down the middle.", name: "Karen, Florida", result: "And she finally beat her husband", video: "-BtarQM1mVs" },
];

const VIDEO_ALLOW = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";

function Video({ id, title, lazy }: { id: string; title: string; lazy?: boolean }) {
  return (
    <div className="aspect-video w-full rounded-[20px] overflow-hidden bg-[#111820]">
      <iframe
        src={`https://www.youtube.com/embed/${id}?rel=0`}
        title={title}
        allow={VIDEO_ALLOW}
        allowFullScreen
        loading={lazy ? "lazy" : undefined}
        className="w-full h-full"
      />
    </div>
  );
}

function Plan({ name, price, cadence, terms, children, href, cta, className, buttonClass }: {
  name: string; price: string; cadence: string; terms: ReactNode; children: ReactNode; href: string; cta: string; className: string; buttonClass: string;
}) {
  return (
    <div className={`rounded-[20px] p-6 md:p-11 flex flex-col ${className}`}>
      <h3 className="text-[28px] md:text-[34px] font-black tracking-[-0.02em]">{name}</h3>
      <p className="mt-3 flex items-baseline gap-1.5">
        <span className="text-[64px] md:text-[84px] leading-none font-black tracking-[-0.04em]">{price}</span>
        <span className="text-xl md:text-2xl font-bold">{cadence}</span>
      </p>
      <div className="mt-3 text-[19px] md:text-xl font-bold leading-snug">{terms}</div>
      <div className="mt-6 mb-8 pt-6 border-t-2 border-[#111820] text-[19px] md:text-xl leading-[1.45] space-y-4 flex-1">{children}</div>
      <a href={href} className={`block text-center text-[22px] font-extrabold leading-tight px-6 py-5 rounded-full transition-colors ${buttonClass}`}>
        {cta}
      </a>
    </div>
  );
}

function faqs(mm: ReturnType<typeof membershipFor>, fee: number) {
  const g = mm.guarantee.body;
  return [
    {
      q: "What’s the difference between monthly and annual?",
      a: `The membership is the same. Annual also comes with live group onboarding with Dr. Jake and a ticket to his 2027 in-person workshops. It’s ${mm.annual.price} for the year${fee > 0 ? `, plus a one-time ${usd(fee)} onboarding fee` : `, which is ${mm.annualSavings} less than twelve months of monthly`}. Monthly is ${mm.monthly.price} with no onboarding fee.`,
    },
    { q: "Is there a guarantee?", a: `Yes, 90 days. ${g}` },
    {
      q: "Will this work with a hip replacement, a bad back or limited mobility?",
      a: "Jake is a Doctor of Physical Therapy, and this was built for senior bodies. Plenty of our golfers have replacements and old injuries. You can bring your own situation to the monthly call.",
    },
    {
      q: "What equipment do I need?",
      a: "None to start. No clubs, no balls, no range. Plan on 30–45 minutes, a few days a week. You’ll want a phone to film your swing when you’re ready for Jake to look at it.",
    },
    {
      q: "What if I’m not good with computers?",
      a: "If you can watch a YouTube video, you can do this. The lessons are short, step-by-step videos for your computer, tablet or phone. If you get stuck, Jake’s team is a message away.",
    },
    { q: "When are the coaching calls?", a: "Jake goes live on Zoom once a month. The schedule is posted inside the Clubhouse, and every call is recorded if you can’t make it." },
    { q: "What’s the 2027 workshop ticket?", a: `${dec.workshopTicket.body} It comes with the annual plan.` },
    { q: "Can I cancel monthly?", a: "Yes, whenever you like. You won’t be billed again, and your access runs through the end of the month you’ve paid for." },
    { q: "Do I keep the course forever?", a: "It’s a membership, so you have the curriculum, the coaching calls, the Clubhouse and the library for as long as you’re a member." },
    {
      q: "I already bought Senior Golf Mastery, or I’m in the Clubhouse. What should I do?",
      a: "Email us at distance@bermangolf.com before you join and we’ll sort out the right option for you.",
    },
  ];
}

export default function Mastery2027({ perks, feeWaived, channel = "mastery" }: { perks: AnnualPerks; feeWaived: boolean; channel?: SgmChannel }) {
  const mm = membershipFor(channel);
  const { fee, onboarding } = perks;

  return (
    <main className={`${figtree.className} bg-white text-[#111820]`}>
      <header className={`${WRAP} py-4 flex items-center justify-between gap-4`}>
        <Wordmark />
        <a href="#join" className="py-2 text-lg font-extrabold underline underline-offset-4">See the plans</a>
      </header>

      <section className={`${WRAP} pt-5 pb-12 md:pt-12 md:pb-20 grid lg:grid-cols-2 gap-9 lg:gap-14 items-center`}>
        <div className="flex flex-col items-stretch md:items-start gap-[17px] md:gap-6">
          <p className="text-[19px] md:text-[21px] font-bold text-[#b83a14]">Senior Golf Mastery</p>
          <h1 className="text-[44px] md:text-[clamp(48px,5vw,72px)] leading-[1.02] font-black tracking-[-0.03em]">
            Move your body better, with Jake checking your work.
          </h1>
          <p className="text-xl md:text-[22px] leading-[1.45] max-w-[590px]">
            One class gets you started. This is how you make it stick: the full 7-step program you do at home, plus
            live coaching with Dr. Jake Berman every month.
          </p>
          <a href="#join" className="block md:inline-block text-center bg-[#111820] text-white hover:bg-[#2b3642] text-[22px] font-extrabold leading-tight px-9 py-5 rounded-full transition-colors">
            See the plans
          </a>
          <p className="text-[19px] md:text-xl font-bold leading-snug">
            Plans from {mm.monthly.price} a month
            <span className="block">90-day guarantee</span>
          </p>
        </div>
        <Video id="3lTHnMGGH2c" title="Senior Golf Mastery with Dr. Jake Berman" />
      </section>

      <Band className="bg-[#e9eef1]">
        <h2 className={`${H2} max-w-[1000px] mb-7 md:mb-11`}>You don&rsquo;t need another course to finish by yourself.</h2>
        <div className="grid md:grid-cols-2 gap-4 md:gap-7">
          <WayCard title="On your own" rows={alone} mark="✕" className="bg-white text-[#4a535c]" />
          <WayCard title="With Jake" rows={withJake} mark="✓" className="bg-[#ff7a52]" />
        </div>
      </Band>

      {/* Jeff: his handicap INDEX, and no distance claim. */}
      <Band className="bg-white">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          <Video id="HJCHFrbrS-Q" title="Jeff’s story" lazy />
          <div>
            <h2 className={`${H2} mb-5 md:mb-6`}>Jeff was ready to quit.</h2>
            <p className={`${BODY} mb-5`}>
              &ldquo;I was really thinking about just stopping playing golf because it was getting so, so frustrating. I
              took the mastery class, started getting more consistent, and golf really became fun again.&rdquo;
            </p>
            <p className={`${BODY} font-bold`}>His handicap index went from 13 to 10.3 in two months.</p>
            <p className="text-lg mt-2">Jeff, 68, north of Boston</p>
          </div>
        </div>
      </Band>

      <Band className="bg-[#e9eef1]">
        <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.45fr)] gap-8 lg:gap-16">
          <div>
            <h2 className={`${H2} mb-7`}>What you get as a member</h2>
            <div className="relative h-[300px] lg:h-[560px] rounded-[20px] overflow-hidden">
              <Image src="/free-class/hero-coaching-shoulder.jpg" alt="Dr. Jake Berman guiding a senior golfer’s shoulder during the backswing" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover object-[50%_20%]" />
            </div>
          </div>
          <dl>
            {mm.includes.map((item) => (
              <div key={item.label} className="border-t-2 border-[#111820] py-5 md:py-6">
                <dt className="text-[25px] md:text-[28px] leading-[1.15] font-black tracking-[-0.02em] mb-2">{item.label}</dt>
                <dd className="text-[19px] md:text-xl leading-[1.45] max-w-[640px]">{item.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Band>

      <Band className="bg-[#111820] text-white">
        <h2 className={`${H2} mb-8 md:mb-11`}>They&rsquo;re not pros. They&rsquo;re golfers like you.</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-7 md:gap-8">
          {stories.map((s) => (
            <div key={s.video} className="flex lg:flex-col gap-[18px] border-t-[3px] border-white pt-[18px]">
              <p className="flex-none text-[60px] lg:text-[104px] leading-[0.9] font-black tracking-[-0.04em] text-[#ff7a52]">{s.age}</p>
              <div>
                <p className="text-[19px] md:text-[21px] leading-[1.4] font-bold mb-2.5">&ldquo;{s.quote}&rdquo;</p>
                <p className="text-lg mb-1">{s.result}</p>
                <p className="text-lg mb-1">{s.name}</p>
                <a href={`https://youtu.be/${s.video}`} target="_blank" rel="noopener noreferrer" aria-label={`Watch the story of ${s.name}`} className="inline-block py-2 text-lg font-extrabold underline underline-offset-4">
                  Watch the story
                </a>
              </div>
            </div>
          ))}
        </div>
      </Band>

      <Band id="join" className="bg-white">
        <h2 className={`${H2} mb-4`}>Pick your plan</h2>
        <p className={`${BODY} max-w-[760px] mb-8 md:mb-11`}>Both plans get everything in the membership. Annual adds a live start with Jake and his workshops.</p>
        <div className="grid md:grid-cols-2 gap-5 md:gap-7">
          <Plan name="Annual" price={mm.annual.price} cadence="a year" href={mm.annual.checkoutPath} cta="Join for the year"
            className="bg-[#ff7a52]" buttonClass="bg-[#111820] text-white hover:bg-[#2b3642]"
            terms={
              fee > 0 ? <p>Plus a one-time {usd(fee)} onboarding fee</p>
              : feeWaived ? <p>No {usd(dec.priceIncrease.fee)} onboarding fee if you join by {onboardingFeeWaiver.label}</p>
              : <p>{mm.annualSavings} less than twelve months of monthly</p>
            }
          >
            <p className="font-bold">Everything in the membership, plus:</p>
            <div>
              <p className="font-bold">{dec.onboarding.label}</p>
              <p>
                Jake walks your group through the 7 steps on Zoom, and his team helps you get set up.
                {onboarding && ` Next group: ${onboarding.label}. Join by ${onboarding.joinByLabel}.`}
              </p>
            </div>
            <div>
              <p className="font-bold">{dec.workshopTicket.label}</p>
              <p>24+ live workshops planned across America. Come to one near you, or every one.</p>
            </div>
          </Plan>
          <Plan name="Monthly" price={mm.monthly.price} cadence="a month" href={mm.monthly.checkoutPath} cta="Join month to month"
            className="bg-[#e9eef1]" buttonClass="bg-white text-[#111820] border-2 border-[#111820] hover:bg-[#111820] hover:text-white"
            terms={<p>Cancel anytime</p>}
          >
            <p className="font-bold">Everything in the membership:</p>
            <ul className="space-y-2.5">
              {mm.includes.map((item) => (
                <li key={item.label} className="flex gap-3"><span aria-hidden="true" className="font-bold">✓</span><span>{item.label}</span></li>
              ))}
            </ul>
          </Plan>
        </div>
        <div className="mt-9 md:mt-14 grid md:grid-cols-[auto_minmax(0,1fr)] gap-4 md:gap-10 items-start">
          <p className="text-[72px] md:text-[120px] leading-[0.85] font-black tracking-[-0.04em] text-[#c8411a]">90<span className="block text-2xl md:text-3xl leading-tight tracking-normal">days</span></p>
          <div className="max-w-[820px]">
            <h3 className="text-[28px] md:text-[34px] leading-[1.15] font-black tracking-[-0.02em] mb-3">Do the work, or get your money back.</h3>
            <p className={BODY}>{mm.guarantee.body}</p>
          </div>
        </div>
      </Band>

      <Band className="bg-[#e9eef1]">
        <div className="grid md:grid-cols-2 gap-7 md:gap-16 items-center">
          <div className="relative h-[340px] md:h-[560px] rounded-[20px] overflow-hidden">
            <Image src="/jake-solo.png" alt="Dr. Jake Berman smiling with his arms crossed" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover object-[50%_15%]" />
          </div>
          <div className="space-y-5 md:space-y-6">
            <h2 className={H2}>Your coach isn&rsquo;t a golf pro.</h2>
            <p className={BODY}>
              Dr. Jake Berman is a Doctor of Physical Therapy who has spent 15+ years helping golfers over 60 get their
              game back. He fixes how your body moves, and the swing follows.
            </p>
            <p className={`${BODY} font-bold`}>&ldquo;{mm.guarantee.quote}&rdquo;</p>
          </div>
        </div>
      </Band>

      <Band className="bg-white">
        <h2 className={`${H2} mb-7 md:mb-10`}>Questions golfers ask</h2>
        <div className="max-w-[1000px] border-b-2 border-[#111820]">
          {faqs(mm, fee).map(({ q, a }) => (
            <details key={q} className="group border-t-2 border-[#111820]">
              <summary className="cursor-pointer list-none [&::-webkit-details-marker]:hidden flex justify-between gap-5 py-5 text-[21px] md:text-2xl leading-snug font-extrabold">
                {q}
                <span aria-hidden="true" className="text-3xl leading-none transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="pb-6 pr-8 text-[19px] md:text-[21px] leading-normal">{a}</p>
            </details>
          ))}
        </div>
      </Band>

      <Band className="bg-[#ff7a52]">
        <h2 className={`${H2} max-w-[1000px] mb-6`}>If you don&rsquo;t plan on dying this year, why not plan on being better?</h2>
        <a href="#join" className="block md:inline-block text-center bg-[#111820] text-white hover:bg-[#2b3642] text-[22px] font-extrabold leading-tight px-9 py-5 rounded-full transition-colors">
          See the plans
        </a>
      </Band>

      <Footer2027 />
    </main>
  );
}
