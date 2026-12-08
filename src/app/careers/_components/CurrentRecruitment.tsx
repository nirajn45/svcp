import Image from "next/image";
import {
  Briefcase,
  CheckCircle2,
  ExternalLink,
  Mail,
} from "lucide-react";
import { CAREERS_CONTACT, CURRENT_VACANCY } from "../_data/vacancies";

export default function CurrentRecruitment() {
  const mailtoHref = `mailto:${CAREERS_CONTACT.email}?subject=${encodeURIComponent(
    CAREERS_CONTACT.applySubject
  )}`;

  return (
    <section id="current-openings" className="scroll-mt-20">
      {/* Section Heading (matches Anti-Ragging heading hierarchy) */}
      <div className="flex items-center gap-3 mb-5">
        <Briefcase className="w-5 h-5 text-[#0F4C81] shrink-0" />
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-gray-900">
            Current Openings
          </h2>
          <div className="w-14 h-1 bg-[#F59E0B] rounded-full mt-2" />
        </div>
      </div>

      {/* Recruitment Card */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-lg overflow-hidden">
        {/* Card Header Bar */}
        <div className="bg-[#0F4C81] px-6 py-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="text-white font-black text-sm uppercase tracking-wider">
              Position: {CURRENT_VACANCY.position}
            </span>
          </div>
          <span className="bg-[#F59E0B] text-white text-xs font-bold px-3 py-1 rounded-lg">
            Applications Open
          </span>
        </div>

        {/* Two-Column Body: Details + Official Hiring Poster */}
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left: Recruitment Details */}
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#0F4C81]">
                {CURRENT_VACANCY.department}
              </p>
              <h3 className="text-2xl sm:text-3xl font-black text-gray-900 mt-1.5">
                {CURRENT_VACANCY.position}
              </h3>
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed mt-3">
                Applications are invited from eligible candidates for the post of{" "}
                <strong className="text-gray-900">
                  {CURRENT_VACANCY.position}
                </strong>{" "}
                in the following specialisations:
              </p>

              {/* Specialisations List */}
              <div className="mt-6">
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3">
                  Specialisations
                </h4>
                <div className="rounded-xl border border-gray-200 overflow-hidden divide-y divide-gray-100">
                  {CURRENT_VACANCY.specialisations.map((spec, index) => (
                    <div
                      key={spec}
                      className="flex items-center gap-3 px-4 py-3.5 bg-white hover:bg-gray-50 transition-colors"
                    >
                      <span className="w-6 h-6 rounded-full bg-[#0F4C81] text-white font-bold text-xs flex items-center justify-center shrink-0">
                        {index + 1}
                      </span>
                      <span className="font-bold text-gray-900 text-sm sm:text-base flex-1">
                        {spec}
                      </span>
                      <CheckCircle2 className="w-4 h-4 text-[#F59E0B] shrink-0" />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Action Buttons (matching Anti-Ragging document button style) */}
            <div className="mt-8 pt-6 border-t border-gray-100 flex flex-col sm:flex-row gap-3">
              <a
                href={mailtoHref}
                className="flex items-center justify-center gap-2.5 bg-[#0F4C81] hover:bg-[#0a3a63] text-white font-bold px-5 py-3.5 rounded-xl shadow-md transition-colors duration-200 text-sm"
              >
                <Mail className="w-4 h-4 text-[#F59E0B]" />
                <span>Apply for {CURRENT_VACANCY.position}</span>
              </a>
              <a
                href={CURRENT_VACANCY.poster.src}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2.5 bg-white hover:bg-gray-50 border-2 border-[#0F4C81] text-[#0F4C81] font-bold px-5 py-3.5 rounded-xl shadow-sm transition-colors duration-200 text-sm"
              >
                <span>View Full Poster</span>
                <ExternalLink className="w-4 h-4 text-[#F59E0B]" />
              </a>
            </div>
          </div>

          {/* Right: Official Hiring Poster */}
          <div className="lg:col-span-5 bg-[#F8FAFC] border-t lg:border-t-0 lg:border-l border-gray-200 p-5 sm:p-6 flex flex-col items-center justify-center">
            <a
              href={CURRENT_VACANCY.poster.src}
              target="_blank"
              rel="noopener noreferrer"
              title="Open full-size recruitment poster in a new tab"
              className="group block w-full max-w-md rounded-xl border border-gray-200 bg-white p-2 shadow-sm hover:shadow-md transition-shadow"
            >
              <Image
                src={CURRENT_VACANCY.poster.src}
                alt={CURRENT_VACANCY.poster.alt}
                width={CURRENT_VACANCY.poster.width}
                height={CURRENT_VACANCY.poster.height}
                className="w-full h-auto object-contain rounded-lg"
                priority
              />
              <span className="mt-2 pb-1 flex items-center justify-center gap-1.5 text-xs font-semibold text-gray-600 group-hover:text-[#0F4C81] transition-colors">
                <ExternalLink className="w-3.5 h-3.5 text-[#F59E0B]" />
                <span>Official Recruitment Poster — View Full Size</span>
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
