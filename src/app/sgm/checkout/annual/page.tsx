import MasteryCheckout from "@/components/MasteryCheckout";
import { annualBonusLive, annualPerks, blackFridayLive } from "@/config/masteryMembership";

export const dynamic = "force-dynamic";

export default function SgmAnnualCheckout() {
  return (
    <MasteryCheckout
      channel="events"
      planKey="annual"
      bonusLive={annualBonusLive()}
      blackFridayLive={blackFridayLive()}
      perks={annualPerks()}
    />
  );
}
