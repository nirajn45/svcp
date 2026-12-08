import Link from "next/link";
import { Briefcase, ChevronRight, ArrowDown, Mail } from "lucide-react";
import { CAREERS_HERO } from "../_data/vacancies";

const GMAIL_COMPOSE_URL =
  "https://mail.google.com/mail/?view=cm&fs=1&to=career%40sviet.ac.in&su=Application%20for%20Assistant%20Professor%20-%20SVCP&body=Dear%20Recruitment%20Team%2C%0A%0AI%20am%20interested%20in%20applying%20for%20the%20position%20of%20Assistant%20Professor%20at%20SVCP.%0A%0APlease%20find%20my%20CV%2FResume%20attached.%0A%0ARegards%2C";

export default function CareersHero() {

  return (
    <>
      {/* ── SECTION 1: BREADCRUMB & PAGE HEADING ─────────────────────────────── */}
      <section className="relative bg-[#0F4C81] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_20%_50%,white,transparent_60%)]"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-18">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-white/70 text-xs font-medium uppercase tracking-widest mb-6"
          >
            <Link
              href="/"
              className="hover:text-white transition-colors" 
            >
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 shrink-0" />
            <span className="text-[#F59E0B]">{CAREERS_HERO.breadcrumbCurrent}</span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            {/* Title */}
            <div className="flex items-start gap-5">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center shrink-0 shadow-lg">
                <Briefcase className="w-7 h-7 sm:w-8 sm:h-8 text-[#F59E0B]" />
              </div>
              <div>
                <span className="inline-flex items-center gap-2 bg-[#F59E0B]/20 border border-[#F59E0B]/40 text-[#F59E0B] font-bold text-xs uppercase tracking-widest px-3 py-1 rounded-full mb-3">
                  {CAREERS_HERO.subheading}
                </span>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight tracking-tight">
                  {CAREERS_HERO.heading}
                </h1>
                <p className="text-white/75 text-sm mt-2">
                  Swami Vivekanand College of Pharmacy &nbsp;·&nbsp;{" "}
                  <span className="text-[#F59E0B] font-semibold">
                    Faculty Recruitment
                  </span>
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <a
                href={CAREERS_HERO.ctaHref}
                className="inline-flex items-center justify-center gap-2 bg-[#F59E0B] hover:bg-[#d97706] text-white font-bold px-5 py-3.5 rounded-xl shadow-lg transition-colors duration-200 text-sm"
              >
                <ArrowDown className="w-4 h-4" />
                <span>{CAREERS_HERO.ctaLabel}</span>
              </a>
              <a
                href={GMAIL_COMPOSE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex cursor-pointer items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold px-5 py-3.5 rounded-xl transition-colors duration-200 text-sm"
              >
                <Mail className="w-4 h-4 text-[#F59E0B]" />
                <span>Apply Now</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 2: INTRODUCTION (NOTICE STRIP) ───────────────────────────── */}
      <section className="bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7">
          <div className="flex items-start gap-4">
            <div className="w-1 min-h-[56px] bg-[#F59E0B] rounded-full shrink-0 mt-1" />
            <div>
              <h2 className="text-sm font-bold text-[#0F4C81] uppercase tracking-wide mb-1.5">
                {CAREERS_HERO.subheading}
              </h2>
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed max-w-5xl">
                {CAREERS_HERO.intro}
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
