import type { Metadata } from "next";
import CareersHero from "./_components/CareersHero";
import CurrentRecruitment from "./_components/CurrentRecruitment";
import EligibilityRequirements from "./_components/EligibilityRequirements";
import HowToApply from "./_components/HowToApply";
import CareersContact from "./_components/CareersContact";

export const metadata: Metadata = {
  title: "Careers & Opportunities | Swami Vivekanand College of Pharmacy",
  description:
    "Explore faculty career opportunities at Swami Vivekanand College of Pharmacy (SVCP). Current openings for Assistant Professor in Pharmacognosy, Pharmaceutical Chemistry, Pharmacology, and Pharm.D.",
};

export default function CareersPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans antialiased overflow-x-hidden">
      {/* Section 1 (Breadcrumb & Page Heading) + Section 2 (Introduction Notice Strip) */}
      <CareersHero />

      {/* Main Content Container matching Anti-Ragging page alignment & spacing */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-12">
        {/* Section 3: Current Openings + Official Hiring Poster */}
        <CurrentRecruitment />

        {/* Section 4: Eligibility Requirements */}
        <EligibilityRequirements />

        {/* Section 5: How to Apply */}
        <HowToApply />

        {/* Section 6: Recruitment Contact */}
        <CareersContact />
      </div>
    </div>
  );
}
