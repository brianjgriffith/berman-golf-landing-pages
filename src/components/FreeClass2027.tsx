import Image from "next/image";
import Script from "next/script";
import { Figtree } from "next/font/google";
import type { ReactNode } from "react";
import type { Workshop } from "@/config/workshops";
import type { HeroPhoto } from "@/config/heroPhotoTest";

// The live-class version of /free-class, from Jan 1, 2027. The evergreen
// ("watch now") version still uses the older components.
//
// The three steps are the three drills Jake teaches in the class: turn, load,
// then sequence ("body first"), always in that order.

const figtree = Figtree({ subsets: ["latin"], weight: ["400", "500", "700", "800", "900"] });

const CTA = "Save my free spot";
const H2 = "text-4xl md:text-[56px] leading-[1.06] font-black tracking-[-0.025em] text-balance";
const BODY = "text-xl md:text-[23px] leading-normal";
const WRAP = "max-w-[1440px] mx-auto px-5 md:px-16";

const oldWay = [
  "Learn another swing technique",
  "Try to move the club differently",
  "Hope your body cooperates",
  "Buy new clubs to make up for it",
];
const newWay = [
  "Wake up the muscles you stopped using",
  "Move your body better first",
  "Then add the golf club",
  "Swing easier and get distance back",
];

const steps = [
  {
    title: "Learn to turn",
    body: "Hold a foam roller or a golf club to your chest and feel what a real turn is.",
    src: "/free-class/turn.jpg",
    alt: "Jake on the range, turning with a foam roller held to his chest",
    position: "52% 30%",
  },
  {
    title: "Load your back leg",
    body: "Push your back foot into the ground. That’s where your power comes from.",
    src: "/free-class/load.jpg",
    alt: "Jake bending at the hips with his weight in his legs",
    position: "42% 30%",
  },
  {
    title: "Let your body go first",
    body: "Start down with your hips, not your hands and arms. The club follows.",
    src: "/free-class/body-first.jpg",
    alt: "Jake set up over the ball with an iron",
    position: "40% 40%",
  },
];

// Shortened from the quotes in components/Testimonials.tsx.
const stories = [
  { age: 69, quote: "Jake fixed the root problem, now I’m piping 200-yard drives at 69.", name: "Jimmy, Marco Island, FL", video: "hK_7KxT3KxM" },
  { age: 71, quote: "I’ve taken lessons all over the world, and I’ve never learned this much about how the body actually creates power.", name: "Richard, 4-5 handicap", video: "LeZnsDmc2Ns" },
  { age: 80, quote: "I’m hitting it 20 yards farther, and I’m playing better at 80 than I did ten years ago.", name: "Ray", video: "K1JpsnlRZAY" },
  { age: 90, quote: "I’m walking with confidence, and I’m playing more golf than I did at home.", name: "Dave, Kansas City and Naples", video: "F2fRAc6z0a0" },
];

function BodyLabel({ x, y, boxX, boxY, width, text }: { x: number; y: number; boxX: number; boxY: number; width: number; text: string }) {
  const mid = boxX + width / 2;
  return (
    <g>
      <line x1={x} y1={y} x2={mid} y2={boxY} stroke="#fff" strokeWidth={5} />
      <circle cx={x} cy={y} r={17} fill="#ff5a2c" stroke="#fff" strokeWidth={6} />
      <rect x={boxX} y={boxY - 40} width={width} height={80} rx={12} fill="#111820" />
      <text x={mid} y={boxY + 14} textAnchor="middle" fontSize={42} fontWeight={800} fill="#fff">{text}</text>
    </g>
  );
}

function HeroImage({ photo }: { photo: HeroPhoto }) {
  if (photo === "coaching") {
    return (
      <div className="relative w-full h-[400px] md:h-full">
        <Image
          src="/free-class/hero-coaching-shoulder.jpg"
          alt="Dr. Jake Berman guiding a senior golfer’s shoulder during the backswing"
          fill
          priority
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover object-[50%_20%]"
        />
      </div>
    );
  }
  return (
    <div className="relative w-full h-[562px] md:h-full overflow-hidden">
      <div className="relative w-full md:w-auto md:h-full md:aspect-[1000/1440] md:ml-auto aspect-[1000/1440]">
        <Image
          src="/free-class/hero-jake.jpg"
          alt="Dr. Jake Berman set up to the ball, with his core, glutes, legs and ground force labeled"
          fill
          priority
          sizes="(min-width: 768px) 40vw, 100vw"
          className="object-cover"
        />
        <svg viewBox="0 0 1000 1440" aria-hidden="true" className="absolute inset-0 w-full h-full">
          <BodyLabel x={395} y={530} boxX={30} boxY={420} width={190} text="Core" />
          <BodyLabel x={300} y={690} boxX={30} boxY={760} width={220} text="Glutes" />
          <BodyLabel x={560} y={1000} boxX={650} boxY={1090} width={190} text="Legs" />
          <BodyLabel x={245} y={1300} boxX={300} boxY={1375} width={330} text="Ground force" />
        </svg>
      </div>
    </div>
  );
}

function WhenLine({ workshop }: { workshop: Workshop }) {
  return (
    <p className="text-[19px] md:text-xl font-bold leading-snug">
      {workshop.date} at {workshop.time}
      <span className="block">Live on Zoom</span>
    </p>
  );
}

function WayCard({ title, rows, mark, className }: { title: string; rows: string[]; mark: string; className: string }) {
  return (
    <div className={`rounded-[20px] px-6 py-7 md:p-11 ${className}`}>
      <h3 className="text-[28px] md:text-[38px] font-black tracking-[-0.02em] mb-5 md:mb-7">{title}</h3>
      <ul className="space-y-3.5 md:space-y-5">
        {rows.map((row) => (
          <li key={row} className="flex gap-3.5 text-[21px] md:text-[26px] leading-[1.3] font-bold">
            <span aria-hidden="true">{mark}</span>
            <span>{row}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Band({ className, children, id }: { className: string; children: ReactNode; id?: string }) {
  return (
    <section id={id} className={`py-12 md:py-[88px] ${className}`}>
      <div className={WRAP}>{children}</div>
    </section>
  );
}

export default function FreeClass2027({ workshop, photo }: { workshop: Workshop; photo: HeroPhoto }) {
  // "Tuesday, January 5th" → "January 5"
  const shortDate = workshop.date.split(", ").pop()!.replace(/(\d+)(st|nd|rd|th)$/, "$1");

  return (
    <main className={`${figtree.className} bg-white text-[#111820]`}>
      <header className={`${WRAP} py-4 flex items-center justify-between gap-4`}>
        <span className="text-[22px] font-black tracking-[-0.01em]">
          <span className="text-[#c8411a]">BERMAN</span>GOLF
        </span>
        <a href="#register" className="hidden md:inline text-lg font-extrabold underline underline-offset-4">{CTA}</a>
      </header>

      <section className="max-w-[1440px] mx-auto md:grid md:grid-cols-[minmax(0,1.08fr)_minmax(0,1fr)] md:h-[740px]">
        <div className="flex flex-col justify-center items-stretch md:items-start gap-[17px] md:gap-6 px-5 pt-5 pb-8 md:py-10 md:pl-16 md:pr-10">
          <p className="text-[19px] md:text-[21px] font-bold text-[#b83a14]">Free live class for senior golfers</p>
          <h1 className="text-[44px] md:text-[clamp(48px,5.3vw,76px)] leading-[1.02] font-black tracking-[-0.03em]">
            Move your body better. Swing the club easier.
          </h1>
          <p className="text-xl md:text-[22px] leading-[1.45] max-w-[590px]">
            Get back the distance you&rsquo;ve lost, without another swing technique. Dr. Jake Berman, Doctor of
            Physical Therapy, takes you through three simple drills you can do at home.
          </p>
          <a
            href="#register"
            className="block md:inline-block text-center bg-[#111820] text-white hover:bg-[#2b3642] text-[22px] font-extrabold leading-tight px-9 py-5 rounded-full transition-colors"
          >
            {CTA}
          </a>
          <WhenLine workshop={workshop} />
        </div>
        <HeroImage photo={photo} />
      </section>

      <Band className="bg-[#e9eef1]">
        <h2 className={`${H2} max-w-[900px] mb-7 md:mb-11`}>There&rsquo;s a new way to play senior golf in 2027.</h2>
        <div className="grid md:grid-cols-2 gap-4 md:gap-7">
          <WayCard title="The old way" rows={oldWay} mark="✕" className="bg-white text-[#4a535c]" />
          <WayCard title="The new way" rows={newWay} mark="✓" className="bg-[#ff7a52]" />
        </div>
      </Band>

      <Band className="bg-white">
        <h2 className={`${H2} mb-4`}>What you&rsquo;ll do in class</h2>
        <p className={`${BODY} max-w-[720px] mb-8 md:mb-11`}>
          Three drills, done live with Jake. The order matters, because each one sets up the next.
        </p>
        <ol className="grid md:grid-cols-3 gap-9 md:gap-7">
          {steps.map((step, i) => (
            <li key={step.title}>
              <div className="relative h-[235px] md:h-[330px] rounded-[20px] overflow-hidden mb-4">
                <Image src={step.src} alt={step.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" style={{ objectPosition: step.position }} />
              </div>
              <h3 className="text-[25px] md:text-[30px] leading-[1.15] font-black tracking-[-0.02em] mb-2.5">{i + 1}. {step.title}</h3>
              <p className="text-[19px] md:text-xl leading-[1.45] text-pretty">{step.body}</p>
            </li>
          ))}
        </ol>
      </Band>

      <Band className="bg-[#111820] text-white">
        <h2 className={`${H2} mb-8 md:mb-11`}>Your age is not the problem.</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-7 md:gap-8">
          {stories.map((story) => (
            <div key={story.age} className="flex lg:flex-col gap-[18px] border-t-[3px] border-white pt-[18px]">
              <p className="flex-none text-[60px] lg:text-[104px] leading-[0.9] font-black tracking-[-0.04em] text-[#ff7a52]">{story.age}</p>
              <div>
                <p className="text-[19px] md:text-[21px] leading-[1.4] font-bold mb-2.5">&ldquo;{story.quote}&rdquo;</p>
                <p className="text-lg mb-1">{story.name}</p>
                <a href={`https://youtu.be/${story.video}`} target="_blank" rel="noopener noreferrer" aria-label={`Watch the story of ${story.name}`} className="inline-block py-2 text-lg font-extrabold underline underline-offset-4">
                  Watch the story
                </a>
              </div>
            </div>
          ))}
        </div>
      </Band>

      <Band className="bg-white">
        <div className="grid md:grid-cols-2 gap-7 md:gap-16 items-center">
          <div className="relative h-[340px] md:h-[560px] rounded-[20px] overflow-hidden">
            <Image src="/jake-solo.png" alt="Dr. Jake Berman smiling with his arms crossed" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover object-[50%_15%]" />
          </div>
          <div className="space-y-5 md:space-y-6">
            <h2 className={H2}>Jake isn&rsquo;t a golf pro. That&rsquo;s the point.</h2>
            <p className={BODY}>
              Dr. Jake Berman is a Doctor of Physical Therapy. He started out helping golfers with back pain, and
              noticed that once they moved correctly, they hit the ball better too.
            </p>
            <p className={`${BODY} font-bold`}>So he doesn&rsquo;t fix swings. He fixes how your body moves.</p>
          </div>
        </div>
      </Band>

      <Band id="register" className="bg-[#ff7a52]">
        <div className="grid md:grid-cols-2 gap-7 md:gap-16 items-center">
          <div className="space-y-5 md:space-y-6">
            <h2 className={H2}>Come move with Jake on {shortDate}.</h2>
            <WhenLine workshop={workshop} />
            <p className={BODY}>
              Grab a club and some floor space. Jake teaches live and answers your questions. You&rsquo;ll also get a
              free digital copy of his book, <em>The Berman Method</em>.
            </p>
          </div>
          <div className="bg-white rounded-[20px] px-3 py-5 md:p-8">
            {workshop.form.formId ? (
              <iframe
                src={workshop.form.src}
                style={{ width: "100%", height: 638, border: "none" }}
                id={workshop.form.id}
                data-layout='{"id":"INLINE"}'
                data-trigger-type="alwaysShow"
                data-activation-type="alwaysActivated"
                data-deactivation-type="neverDeactivate"
                data-form-name={workshop.form.formName}
                data-height="638"
                data-layout-iframe-id={workshop.form.id}
                data-form-id={workshop.form.formId}
                title="Sign up for the free class"
              />
            ) : (
              <p className={`${BODY} p-4`}>
                Sign-ups open shortly. Email{" "}
                <a className="font-bold underline" href="mailto:distance@bermangolf.com">distance@bermangolf.com</a> and
                we&rsquo;ll save you a spot.
              </p>
            )}
          </div>
        </div>
      </Band>

      <footer className="bg-[#111820] text-white">
        <div className={`${WRAP} py-8 flex flex-col md:flex-row justify-between gap-3 text-lg`}>
          <p>&copy; {new Date().getFullYear()} Berman Golf</p>
          <p>
            Questions? <a className="font-bold underline underline-offset-4" href="mailto:distance@bermangolf.com">distance@bermangolf.com</a>
          </p>
        </div>
      </footer>
      <Script src="https://link.physiofunnels.com/js/form_embed.js" strategy="lazyOnload" />
    </main>
  );
}
