import { intlClass } from "@/config/intlClass";

/** Strip under the nav: who the time suits, and the local times. Everyone is welcome. */
export default function IntlBanner() {
  return (
    <div className="bg-[#1a365d] text-white text-center px-4 py-2 text-xs sm:text-sm">
      <strong className="text-[#F26B4E] uppercase tracking-wider">Timed for golfers outside the US</strong>
      <span className="mx-2 opacity-60">·</span>
      {intlClass.date}:{" "}
      {intlClass.zones.map((z, i) => (
        <span key={z.place} className="whitespace-nowrap">
          {i > 0 && <span className="opacity-60"> · </span>}
          {z.time} {z.place}
        </span>
      ))}
    </div>
  );
}
