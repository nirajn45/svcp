import { GraduationCap, Sparkles } from "lucide-react";
import { CURRENT_VACANCY } from "../_data/vacancies";

export default function EligibilityRequirements() {
  return (
    <section>
      {/* Section Heading (matches Anti-Ragging heading hierarchy) */}
      <div className="flex items-center gap-3 mb-5">
        <GraduationCap className="w-5 h-5 text-[#0F4C81] shrink-0" />
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-gray-900">
            Eligibility Requirements
          </h2>
          <div className="w-14 h-1 bg-[#F59E0B] rounded-full mt-2" />
        </div>
      </div>

      {/* Two Structured Information Blocks */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Educational Qualification Card */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-lg overflow-hidden">
          <div className="bg-[#0F4C81] px-5 py-4 flex items-center gap-3">
            <GraduationCap className="w-4 h-4 text-[#F59E0B] shrink-0" />
            <h3 className="text-white font-black text-sm uppercase tracking-wider">
              Educational Qualification
            </h3>
          </div>
          <div className="p-6">
            <p className="text-gray-800 font-semibold text-sm sm:text-base leading-relaxed">
              {CURRENT_VACANCY.qualification}
            </p>
          </div>
        </div>

        {/* Additional Eligibility Card */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-lg overflow-hidden">
          <div className="bg-[#F59E0B] px-5 py-4 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <Sparkles className="w-4 h-4 text-white shrink-0" />
              <h3 className="text-white font-black text-sm uppercase tracking-wider">
                Additional Eligibility
              </h3>
            </div>
            <span className="bg-white text-[#0F4C81] text-xs font-bold px-2.5 py-1 rounded-md shrink-0">
              Freshers Welcome
            </span>
          </div>
          <div className="p-6">
            <div className="border-l-4 border-[#F59E0B] bg-amber-50/70 px-4 py-3 rounded-r-xl">
              <p className="text-gray-900 font-bold text-sm sm:text-base leading-relaxed">
                {CURRENT_VACANCY.additionalEligibility}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
