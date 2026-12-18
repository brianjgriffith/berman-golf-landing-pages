import MasteryMembershipPage from "../mastery/MasteryMembershipPage";
import { annualBonusLive, annualPerks, blackFridayLive } from "@/config/masteryMembership";

// Same per-request switches as /mastery (onboarding group, Jan 1 notice).
export const dynamic = "force-dynamic";

export default function SgmPage() {
  return (
    <MasteryMembershipPage
      channel="events"
      bonusLive={annualBonusLive()}
      blackFridayLive={blackFridayLive()}
      perks={annualPerks()}
    />
  );
}
