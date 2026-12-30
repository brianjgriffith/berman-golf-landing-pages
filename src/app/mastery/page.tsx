import MasterySalesPage from "@/components/MasterySalesPage";

// Per request, not prerendered: the page, the bonuses and the fee all change
// at fixed instants (config/masteryMembership.ts).
export const dynamic = "force-dynamic";

export default function MasteryPage({ searchParams }: { searchParams: Promise<{ preview?: string }> }) {
  return <MasterySalesPage channel="mastery" searchParams={searchParams} />;
}
