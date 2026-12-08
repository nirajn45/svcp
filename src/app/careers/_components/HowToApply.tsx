import { ClipboardList, Send } from "lucide-react";
import { APPLICATION_DETAILS, CAREERS_CONTACT } from "../_data/vacancies";

export default function HowToApply() {
  const gmailComposeHref =
    "https://mail.google.com/mail/?view=cm&fs=1&to=career%40sviet.ac.in&su=Application%20for%20Assistant%20Professor%20-%20SVCP&body=Dear%20Recruitment%20Team%2C%0A%0AI%20am%20interested%20in%20applying%20for%20the%20position%20of%20Assistant%20Professor%20at%20SVCP.%0A%0APlease%20find%20my%20CV%2FResume%20attached.%0A%0ARegards%2C";

  return (
    <section>
      {/* Section Heading (matches Anti-Ragging heading hierarchy) */}
      <div className="flex items-center gap-3 mb-5">
        <ClipboardList className="w-5 h-5 text-[#0F4C81] shrink-0" />
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-gray-900">
            How to Apply
          </h2>
          <div className="w-14 h-1 bg-[#F59E0B] rounded-full mt-2" />
        </div>
      </div>

      {/* Application Instructions Card */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-lg overflow-hidden">
        <div className="p-6 sm:p-8 space-y-6">
          {/* Official Application Instruction */}
          <div className="border-l-4 border-[#0F4C81] bg-[#0F4C81]/5 px-4 py-3.5 rounded-r-xl">
            <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
              {APPLICATION_DETAILS.instructionPrefix}
              <a
                href={`mailto:${CAREERS_CONTACT.email}`}
                className="font-bold text-[#0F4C81] underline decoration-[#F59E0B] decoration-2 underline-offset-4 hover:text-[#d97706] transition-colors"
              >
                {CAREERS_CONTACT.email}
              </a>
              {APPLICATION_DETAILS.instructionSuffix}
            </p>
          </div>

          {/* Numbered Steps */}
          <div className="space-y-3">
            {APPLICATION_DETAILS.steps.map((step) => (
              <div
                key={step.stepNumber}
                className="flex items-start gap-3 rounded-xl border border-gray-100 bg-[#F8FAFC] px-4 py-3.5"
              >
                <span className="w-6 h-6 rounded-full bg-[#0F4C81] text-white font-black text-xs flex items-center justify-center shrink-0 mt-0.5">
                  {step.stepNumber}
                </span>
                <p className="text-gray-800 text-sm sm:text-base font-medium leading-relaxed">
                  {step.stepNumber === 3 ? (
                    <>
                      Send the application to{" "}
                      <a
                        href={`mailto:${CAREERS_CONTACT.email}`}
                        className="font-bold text-[#0F4C81] underline decoration-[#F59E0B] underline-offset-4 hover:text-[#d97706]"
                      >
                        {CAREERS_CONTACT.email}
                      </a>
                      .
                    </>
                  ) : (
                    step.title
                  )}
                </p>
              </div>
            ))}
          </div>

          {/* Apply Now Action */}
          <div className="pt-2">
            <a
              href={gmailComposeHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex cursor-pointer items-center justify-center gap-2.5 bg-[#F59E0B] hover:bg-[#d97706] text-white font-bold px-6 py-3.5 rounded-xl shadow-md transition-colors duration-200 text-sm"
            >
              <Send className="w-4 h-4" />
              <span>Apply Now</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
