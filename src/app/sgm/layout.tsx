import { Metadata } from "next";

// /sgm mirrors /mastery for the in-person events team, with its own GHL
// checkout so those sales count separately (config: eventsMembership).
// Unlinked and kept out of search.
export const metadata: Metadata = {
  title: "Senior Golf Mastery Membership | Berman Golf",
  description:
    "The complete Senior Golf Mastery curriculum, monthly group coaching with Dr. Jake, and the Berman Clubhouse community. $199/month or $1,997/year.",
  robots: { index: false, follow: false },
};

export default function SgmLayout({ children }: { children: React.ReactNode }) {
  return children;
}
