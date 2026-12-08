import { Mail, PhoneCall } from "lucide-react";
import { CAREERS_CONTACT } from "../_data/vacancies";

export default function CareersContact() {
  return (
    <section>
      <div className="relative bg-gradient-to-r from-[#0F4C81] via-[#0a3a63] to-[#0F4C81] rounded-3xl overflow-hidden px-6 sm:px-10 py-8 sm:py-10 shadow-xl">
        <div className="relative flex flex-col md:flex-row items-center gap-6 text-center md:text-left justify-between">
          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-5">
            <div className="w-14 h-14 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center shrink-0">
              <PhoneCall className="w-7 h-7 text-[#F59E0B]" />
            </div>
            <div>
              <h2 className="text-white font-black text-lg sm:text-xl">
                Recruitment Contact
              </h2>
              <p className="text-white/75 text-sm mt-1 max-w-xl">
                For faculty recruitment inquiries and application submissions,
                reach out via email or phone.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 w-full md:w-auto">
            <a
              href={CAREERS_CONTACT.phoneHref}
              className="w-full sm:w-auto flex items-center justify-center gap-2.5 bg-[#F59E0B] hover:bg-[#d97706] text-white font-bold text-sm px-5 py-3.5 rounded-xl shadow-md transition-colors"
            >
              <PhoneCall className="w-4 h-4 shrink-0" />
              <span>{CAREERS_CONTACT.phoneDisplay}</span>
            </a>
            <a
              href={`mailto:${CAREERS_CONTACT.email}`}
              className="w-full sm:w-auto flex items-center justify-center gap-2.5 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-sm px-5 py-3.5 rounded-xl transition-colors break-all"
            >
              <Mail className="w-4 h-4 text-[#F59E0B] shrink-0" />
              <span>{CAREERS_CONTACT.email}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
