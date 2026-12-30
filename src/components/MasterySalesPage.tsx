import MasteryMembershipPage from "@/app/mastery/MasteryMembershipPage";
import Mastery2027 from "@/components/Mastery2027";
import { annualBonusLive, annualPerks, blackFridayLive, onboardingFeeWaived, priceLockLive, type SgmChannel } from "@/config/masteryMembership";

// /mastery and /sgm: the year-end page through Dec 31, then the 2027 page.
// Off production only, ?preview=2027 shows the new page early, and
// ?preview=class-night shows it as it runs on the evening of Jan 5.
const PREVIEW_AT: Record<string, string> = {
  "2027": "2027-01-02T17:00:00Z",
  "class-night": "2027-01-05T21:00:00Z",
};

export default async function MasterySalesPage({ channel, searchParams }: { channel: SgmChannel; searchParams: Promise<{ preview?: string }> }) {
  const { preview } = process.env.VERCEL_ENV === "production" ? {} : await searchParams;
  const at = preview ? PREVIEW_AT[preview] : undefined;
  const now = at ? new Date(at).getTime() : undefined;
  if (priceLockLive(now)) {
    return <MasteryMembershipPage channel={channel} bonusLive={annualBonusLive(now)} blackFridayLive={blackFridayLive(now)} perks={annualPerks(now)} />;
  }
  return <Mastery2027 channel={channel} perks={annualPerks(now)} feeWaived={onboardingFeeWaived(now)} />;
}
