import Link from "next/link";

export default function CareersPage() {
  return (
    <div className="min-h-screen bg-gray-50/50">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-12">
        <div className="mb-8">
          <h1 className="text-3xl md:text-5xl font-bold text-[#0F4C81] mb-4">
            Careers &amp; Opportunities
          </h1>
          <div className="w-24 h-1.5 bg-[#F59E0B] rounded-full mb-6" />
          <p className="text-gray-600 max-w-3xl text-lg leading-relaxed">
            Swami Vivekanand College of Pharmacy (SVCP) welcomes qualified and
            dedicated faculty and staff members to join our academic community.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8 max-w-3xl">
          <h2 className="text-xl font-bold text-[#0F4C81] mb-3">
            Current Openings &amp; Applications
          </h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            Detailed recruitment notifications and application guidelines will be
            updated here shortly. Interested candidates may reach out to the
            college administration for current faculty and staff opportunities.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-[#0F4C81] text-white px-5 py-2.5 rounded-lg font-semibold hover:bg-[#0c3d68] transition-colors text-sm"
          >
            Contact Administration
          </Link>
        </div>
      </div>
    </div>
  );
}
