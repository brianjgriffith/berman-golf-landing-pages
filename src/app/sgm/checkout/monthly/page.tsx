import MasteryCheckout from "@/components/MasteryCheckout";
import { annualBonusLive, annualPerks, blackFridayLive } from "@/config/masteryMembership";

export const dynamic = "force-dynamic";

export default function SgmMonthlyCheckout() {
  return (
    <MasteryCheckout
      channel="events"
      planKey="monthly"
      bonusLive={annualBonusLive()}
      blackFridayLive={blackFridayLive()}
      perks={annualPerks()}
    />
  );
}
