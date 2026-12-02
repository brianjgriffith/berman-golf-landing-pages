import MasteryMembershipPage from "./MasteryMembershipPage";
import { annualBonusLive, annualPerks, blackFridayLive } from "@/config/masteryMembership";

// Per request, not prerendered: the bonuses, the next onboarding group and
// the Jan 1 price notice all change at fixed instants
// (config/masteryMembership.ts), and the page has to follow them then, not at
// the next deploy.
export const dynamic = "force-dynamic";

export default function MasteryPage() {
  return <MasteryMembershipPage bonusLive={annualBonusLive()} blackFridayLive={blackFridayLive()} perks={annualPerks()} />;
}
