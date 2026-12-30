import { Figtree } from "next/font/google";
import type { ReactNode } from "react";

// The 2027 look, shared by /free-class (FreeClass2027) and /mastery (Mastery2027).

export const figtree = Figtree({ subsets: ["latin"], weight: ["400", "500", "700", "800", "900"] });

export const H2 = "text-4xl md:text-[56px] leading-[1.06] font-black tracking-[-0.025em] text-balance";
export const BODY = "text-xl md:text-[23px] leading-normal";
export const WRAP = "max-w-[1440px] mx-auto px-5 md:px-16";

export function Wordmark() {
  return (
    <span className="text-[22px] font-black tracking-[-0.01em]">
      <span className="text-[#c8411a]">BERMAN</span>GOLF
    </span>
  );
}

export function WayCard({ title, rows, mark, className }: { title: string; rows: string[]; mark: string; className: string }) {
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

export function Band({ className, children, id }: { className: string; children: ReactNode; id?: string }) {
  return (
    <section id={id} className={`py-12 md:py-[88px] ${className}`}>
      <div className={WRAP}>{children}</div>
    </section>
  );
}

export function Footer2027() {
  return (
      <footer className="bg-[#111820] text-white">
        <div className={`${WRAP} py-8 flex flex-col md:flex-row justify-between gap-3 text-lg`}>
          <p>&copy; {new Date().getFullYear()} Berman Golf</p>
          <p>
            Questions? <a className="font-bold underline underline-offset-4" href="mailto:distance@bermangolf.com">distance@bermangolf.com</a>
          </p>
        </div>
      </footer>
  );
}
