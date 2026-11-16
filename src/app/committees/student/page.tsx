"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Users, FileText, ExternalLink, ChevronRight,
  Shield, CheckCircle2, User,
  Download, Eye, RefreshCw, ShieldCheck, Info
} from "lucide-react";

// ── Document & Form URLs ─────────────────────────────────────────────────────
const SGRC_PDF_URL = "/documents/Student%20Grievance%20Redressal%20Committee%202026-27.pdf";
const COMPLAINT_FORM_PDF_URL = "/documents/Complaint%20Form.pdf";
const GOOGLE_FORM_PUBLIC_URL = "https://forms.gle/jWKguiWTSLT7okwG9";
const GOOGLE_FORM_EMBED_URL = "https://docs.google.com/forms/d/e/1FAIpQLSfa6248PDyCiqnh1AG3454AnzcetJd6Bd1GPwASiouiLg7U-g/viewform?embedded=true";

// ── Animation Variants ───────────────────────────────────────────────────────
const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

// ── Committee Members Data (Source: Ref SVCP/CELL/2026/112, Dated 22/07/2026) ─
const committeeMembers = [
  {
    sNo: 1,
    composition: "Chairperson",
    type: "chair",
    members: [
      { name: "Mr. Sarabjeet Singh", designation: "Dean (Student Welfare)" },
    ],
  },
  {
    sNo: 2,
    composition: "Senior Faculty Members",
    type: "faculty",
    members: [
      { name: "Dr. Swikriti",       designation: "Professor" },
      { name: "Dr. Meenakshi Rana", designation: "Associate Professor" },
      { name: "Dr. Damit Kumar",    designation: "Associate Professor" },
    ],
  },
  {
    sNo: 3,
    composition: "Students as Members",
    type: "student",
    members: [
      { name: "Mr. Nishikant Singh", designation: "B. Pharmacy 4th Year" },
      { name: "Mr. Shubh Kumar",     designation: "B.Pharmacy 4th Year" },
    ],
  },
];

const categoryStyles: Record<string, { badge: string; border: string }> = {
  chair:   { badge: "bg-[#0F4C81] text-white", border: "border-l-4 border-[#0F4C81]" },
  faculty: { badge: "bg-[#F59E0B] text-white", border: "border-l-4 border-[#F59E0B]" },
  student: { badge: "bg-emerald-700 text-white", border: "border-l-4 border-emerald-700" },
};

// ── Official Distribution List from PDF ──────────────────────────────────────
const distributionList = [
  "Honorable Chairman/President for their kind information",
  "All Directors/Principals",
  "All HODs",
  "HR",
  "All Committee Members",
  "Concerned Official",
  "Notice Board/ERP Login",
];

// ── Page Component ───────────────────────────────────────────────────────────
export default function StudentGrievancePage() {
  const [iframeKey, setIframeKey] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Auto-scroll handler for hash links (#student-complaint-form / #complaint-form)
  useEffect(() => {
    const scrollToSection = () => {
      const hash = window.location.hash;
      if (hash === "#student-complaint-form" || hash === "#complaint-form") {
        const el = document.getElementById("student-complaint-form") || document.getElementById("complaint-form");
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        }
      }
    };

    const timer = setTimeout(scrollToSection, 150);
    window.addEventListener("hashchange", scrollToSection);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("hashchange", scrollToSection);
    };
  }, []);

  const handleReloadForm = () => {
    setIsLoading(true);
    setIframeKey((prev) => prev + 1);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans antialiased">

      {/* ── HERO BANNER (Matches ICC Page Layout) ────────────────────────────── */}
      <section className="relative bg-[#0F4C81] overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_20%_50%,white,transparent_60%)]" />
        <div className="absolute -right-32 -top-32 w-[500px] h-[500px] rounded-full bg-[#F59E0B]/10 blur-3xl" />
        <div className="absolute -left-20 bottom-0 w-80 h-80 rounded-full bg-white/5 blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          {/* Breadcrumb */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2 text-white/60 text-xs font-medium uppercase tracking-widest mb-6"
          >
            <span>Home</span>
            <ChevronRight className="w-3.5 h-3.5" />
            <span>Committees</span>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#F59E0B]">Student Grievance Redressal Committee</span>
          </motion.div>

          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            {/* Title */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              className="flex items-start gap-5"
            >
              <div className="w-16 h-16 rounded-2xl bg-[#F59E0B]/20 border border-[#F59E0B]/30 flex items-center justify-center shrink-0 shadow-lg">
                <Users className="w-8 h-8 text-[#F59E0B]" />
              </div>
              <div>
                <span className="inline-flex items-center gap-2 bg-[#F59E0B]/20 border border-[#F59E0B]/30 text-[#F59E0B] font-bold text-xs uppercase tracking-widest px-3 py-1 rounded-full mb-3">
                  <Shield className="w-3.5 h-3.5" />
                  UGC Regulations 2018 Compliant
                </span>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight tracking-tight">
                  Student Grievance
                  <span className="block text-[#F59E0B]">Redressal Committee (SGRC)</span>
                </h1>
                <p className="text-white/70 text-sm mt-2">
                  Session <span className="text-white font-semibold">2026–27</span> &nbsp;·&nbsp; Ref: <span className="text-white font-semibold">SVCP/CELL/2026/112</span> &nbsp;·&nbsp; Dated: <span className="text-white font-semibold">22/07/2026</span>
                </p>
              </div>
            </motion.div>

            {/* Action Button */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="shrink-0"
            >
              <motion.a
                href={SGRC_PDF_URL}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.04, y: -2 }}
                className="inline-flex items-center gap-3 bg-[#F59E0B] hover:bg-[#d97706] text-white font-bold px-6 py-4 rounded-xl shadow-lg transition-all duration-300 text-sm group"
              >
                <FileText className="w-5 h-5" />
                View Official SGRC PDF
                <ExternalLink className="w-4 h-4 opacity-70 group-hover:opacity-100 transition-opacity" />
              </motion.a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── OFFICIAL OFFICE ORDER (Matches ICC Notice Strip Layout) ──────────── */}
      <section className="bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7">
          <motion.div {...fadeInUp} className="flex items-start gap-4">
            <div className="w-1 min-h-[56px] bg-[#0F4C81] rounded-full shrink-0 mt-1" />
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                <h2 className="text-sm font-bold text-[#0F4C81] uppercase tracking-wide">Official Office Order</h2>
                <span className="bg-blue-50 text-[#0F4C81] text-xs font-semibold px-2.5 py-0.5 rounded">
                  Ref: SVCP/CELL/2026/112
                </span>
                <span className="text-gray-500 text-xs">Dated: 22/07/2026</span>
              </div>
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed max-w-5xl">
                The following composition of the Student Grievance Redressal Committee has been approved as per{" "}
                <strong>UGC (Grievance Redressal of Students) regulations, 2018</strong> for the academic session{" "}
                <strong>2026–27</strong> to develop a responsive and accountable attitude among all the students in order to
                maintain a harmonious educational atmosphere in the institute.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── MAIN CONTENT (Matches ICC Page Layout) ──────────────────────────── */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10">

            {/* ── LEFT COLUMN: Committee Table & Official Notification ── */}
            <div className="lg:col-span-8 space-y-10">
              <motion.div {...fadeInUp}>
                <div className="flex items-center gap-3 mb-6">
                  <Users className="w-5 h-5 text-[#0F4C81]" />
                  <div>
                    <h2 className="text-xl sm:text-2xl font-black text-gray-900">
                      Composition of Student Grievance Redressal Committee (2026–27)
                    </h2>
                    <div className="w-14 h-1 bg-[#F59E0B] rounded-full mt-2" />
                  </div>
                </div>

                {/* ── Desktop Table ── */}
                <div className="hidden sm:block rounded-2xl overflow-hidden shadow-lg border border-gray-200">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-[#0F4C81] text-white">
                        <th className="px-5 py-4 text-left font-bold text-xs uppercase tracking-wider w-16">S. No.</th>
                        <th className="px-5 py-4 text-left font-bold text-xs uppercase tracking-wider w-64">Composition of SGRC</th>
                        <th className="px-5 py-4 text-left font-bold text-xs uppercase tracking-wider">Name & Designation</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 bg-white">
                      {committeeMembers.map((group) => {
                        const style = categoryStyles[group.type];
                        return group.members.map((member, mIdx) => (
                          <motion.tr
                            key={`${group.sNo}-${mIdx}`}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: (group.sNo + mIdx) * 0.04 }}
                            className={`transition-colors duration-200 hover:bg-gray-50 ${mIdx === 0 ? style.border : ""}`}
                          >
                            {/* S. No. — rendered with rowSpan on first row */}
                            {mIdx === 0 && (
                              <td
                                className="px-5 py-4 font-black text-[#0F4C81] text-base align-top"
                                rowSpan={group.members.length}
                              >
                                {group.sNo}.
                              </td>
                            )}

                            {/* Composition of SGRC — rendered with rowSpan on first row */}
                            {mIdx === 0 && (
                              <td
                                className="px-5 py-4 align-top"
                                rowSpan={group.members.length}
                              >
                                <span className={`inline-block px-3 py-1.5 rounded-lg text-xs font-bold ${style.badge}`}>
                                  {group.composition}
                                </span>
                              </td>
                            )}

                            {/* Name & Designation */}
                            <td className="px-5 py-4">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center shrink-0">
                                  <User className="w-4 h-4 text-[#0F4C81]" />
                                </div>
                                <div>
                                  <p className="font-bold text-gray-900 text-sm">{member.name}</p>
                                  <p className="text-gray-500 text-xs mt-0.5">{member.designation}</p>
                                </div>
                              </div>
                            </td>
                          </motion.tr>
                        ));
                      })}
                    </tbody>
                  </table>
                </div>

                {/* ── Mobile Cards (Matches ICC Mobile Card Style) ── */}
                <div className="sm:hidden space-y-3">
                  {committeeMembers.map((group) => {
                    const style = categoryStyles[group.type];
                    return (
                      <div
                        key={group.sNo}
                        className={`rounded-xl border border-gray-200 overflow-hidden bg-white p-4 shadow-sm ${style.border}`}
                      >
                        <div className="flex items-center gap-2 mb-3">
                          <span className="w-6 h-6 rounded-full bg-[#0F4C81] text-white font-bold text-xs flex items-center justify-center">
                            {group.sNo}
                          </span>
                          <span className={`px-2.5 py-0.5 rounded text-[11px] font-bold ${style.badge}`}>
                            {group.composition}
                          </span>
                        </div>
                        <div className="divide-y divide-gray-100">
                          {group.members.map((member, mIdx) => (
                            <div key={mIdx} className="py-2.5 first:pt-0 last:pb-0">
                              <h4 className="font-bold text-gray-900 text-sm">{member.name}</h4>
                              <p className="text-gray-500 text-xs mt-0.5">{member.designation}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>

              {/* ── Official Notification & Dispatch Details (from PDF) ── */}
              <motion.div {...fadeInUp} className="bg-white rounded-2xl border border-gray-200 shadow-lg p-6 sm:p-8">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-gray-100 mb-5 gap-3">
                  <div>
                    <h3 className="text-lg font-bold text-[#0F4C81]">Official Endorsement & Notification</h3>
                    <p className="text-xs text-gray-500 mt-0.5">Office of the Principal, Swami Vivekanand College of Pharmacy</p>
                  </div>
                  <div className="sm:text-right">
                    <span className="text-sm font-bold text-gray-900 block">Dr. Manish Goswami</span>
                    <span className="text-xs text-gray-500">Principal, SVCP</span>
                  </div>
                </div>

                <div className="text-xs text-gray-600">
                  <p className="font-bold text-gray-800 mb-3">
                    Copy forwarded for information and necessary action (CC to):
                  </p>
                  <ul className="grid sm:grid-cols-2 gap-2.5">
                    {distributionList.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-gray-700">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#F59E0B] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </div>

            {/* ── RIGHT COLUMN: Sidebar (Matches ICC Page Sidebar) ── */}
            <div className="lg:col-span-4 space-y-6">

              {/* Chairperson Card (Matches ICC Presiding Officer Card) */}
              <motion.div
                {...fadeInUp}
                className="bg-gradient-to-br from-[#0F4C81] to-[#0a3a63] rounded-2xl p-6 text-white shadow-xl relative overflow-hidden"
              >
                <div className="absolute -top-6 -right-6 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
                <div className="relative">
                  <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center mb-4">
                    <Users className="w-5 h-5 text-[#F59E0B]" />
                  </div>
                  <span className="text-[#F59E0B] text-xs uppercase font-bold tracking-wider">
                    Chairperson — SGRC
                  </span>
                  <h3 className="text-xl font-black mt-1">Mr. Sarabjeet Singh</h3>
                  <p className="text-white/80 text-xs mb-4">Dean (Student Welfare), SVCP</p>
                  <div className="pt-4 border-t border-white/20 text-xs text-white/70">
                    Academic Session: <span className="text-white font-bold">2026–27</span>
                  </div>
                </div>
              </motion.div>

              {/* Statutory Framework Card (Matches ICC Statutory Card) */}
              <motion.div {...fadeInUp} className="bg-white rounded-2xl border border-gray-200 shadow-md p-6">
                <h4 className="font-bold text-[#0F4C81] text-base mb-2">Statutory Framework</h4>
                <p className="text-gray-600 text-xs leading-relaxed mb-4">
                  Constituted as per <strong>UGC (Grievance Redressal of Students) regulations, 2018</strong> for the
                  academic session <strong>2026–27</strong> to develop a responsive and accountable attitude among all students
                  in order to maintain a harmonious educational atmosphere in the institute.
                </p>
                <div className="bg-gray-50 rounded-xl p-3.5 text-[11px] text-gray-600 space-y-1.5">
                  <div className="flex justify-between">
                    <strong className="text-gray-700">Academic Session:</strong>
                    <span>2026–27</span>
                  </div>
                  <div className="flex justify-between">
                    <strong className="text-gray-700">Office Order Ref:</strong>
                    <span>SVCP/CELL/2026/112</span>
                  </div>
                  <div className="flex justify-between">
                    <strong className="text-gray-700">Date of Issue:</strong>
                    <span>22/07/2026</span>
                  </div>
                  <div className="flex justify-between">
                    <strong className="text-gray-700">Issuing Authority:</strong>
                    <span>Principal, SVCP</span>
                  </div>
                </div>
              </motion.div>

              {/* Download PDF Card (Matches ICC Download Card) */}
              <motion.div {...fadeInUp}>
                <a
                  href={SGRC_PDF_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 bg-[#0F4C81] hover:bg-[#0a3a63] text-white font-bold px-5 py-4 rounded-xl shadow-md transition-all duration-300 group w-full"
                >
                  <FileText className="w-5 h-5 text-[#F59E0B]" />
                  <span className="flex-1 text-sm">Download SGRC 2026-27 PDF</span>
                  <ExternalLink className="w-4 h-4 opacity-60 group-hover:opacity-100 transition-opacity" />
                </a>
              </motion.div>

            </div>

          </div>
        </div>
      </section>

      {/* ── ONLINE COMPLAINT FORM SECTION (Connected to Website Footer) ──────── */}
      <section
        id="student-complaint-form"
        className="scroll-mt-24 py-16 bg-white border-t border-gray-200/70 relative"
      >
        <span id="complaint-form" className="scroll-mt-24 sr-only" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <motion.div {...fadeInUp} className="mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-[#0F4C81]/10 text-[#0F4C81] mb-3">
              <ShieldCheck className="w-3.5 h-3.5 text-[#0F4C81]" />
              <span>Online Grievance Submission Portal</span>
            </div>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
              <div>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-gray-900 tracking-tight">
                  Student Complaint Form
                </h2>
                <div className="w-16 h-1.5 bg-[#F59E0B] rounded-full mt-2" />
                <p className="text-gray-600 text-sm sm:text-base mt-3 max-w-3xl leading-relaxed">
                  Students can submit their grievance directly online to the Student Grievance Redressal Committee using the official Google Complaint Form below.
                  All grievances submitted are confidential and reviewed promptly as per UGC regulations.
                </p>
              </div>

              {/* Open Form Button */}
              <div className="shrink-0">
                <a
                  href={GOOGLE_FORM_PUBLIC_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 bg-[#0F4C81] hover:bg-[#0a3a63] text-white font-bold px-6 py-3.5 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 text-sm group"
                >
                  <span>Open Complaint Form</span>
                  <ExternalLink className="w-4 h-4 text-[#F59E0B] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Form Instructions / Notice Banner */}
          <motion.div
            {...fadeInUp}
            className="mb-6 bg-blue-50/70 border border-blue-100 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
          >
            <div className="flex items-start gap-3">
              <Info className="w-5 h-5 text-[#0F4C81] mt-0.5 shrink-0" />
              <div className="text-xs sm:text-sm text-gray-700">
                <p className="font-semibold text-[#0F4C81] mb-0.5">
                  Online Complaint Submission
                </p>
                <p>
                  You can fill out and submit your complaint directly below. If your browser restricts embedded forms or Google account cookies, click the button to open the form in a new tab.
                </p>
              </div>
            </div>
            <a
              href={GOOGLE_FORM_PUBLIC_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F4C81] hover:text-[#F59E0B] transition-colors whitespace-nowrap"
            >
              <span>Open in new tab</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </motion.div>

          {/* Clean White Form Container */}
          <motion.div
            {...fadeInUp}
            className="bg-white rounded-2xl border border-gray-200 shadow-xl overflow-hidden"
          >
            {/* Card Toolbar */}
            <div className="bg-white px-4 sm:px-6 py-3.5 border-b border-gray-200 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-700 font-medium">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Official SGRC Google Form • Confidential & Secure</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleReloadForm}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-gray-700 hover:text-gray-900 bg-white hover:bg-gray-100 border border-gray-200 shadow-sm transition-colors"
                  title="Reload embedded form"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Reload Form</span>
                </button>
                <a
                  href={GOOGLE_FORM_PUBLIC_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold text-[#0F4C81] hover:text-white bg-white hover:bg-[#0F4C81] border border-[#0F4C81]/30 hover:border-[#0F4C81] shadow-sm transition-all"
                >
                  <span>Open Complaint Form</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Responsive Iframe Frame */}
            <div className="relative w-full bg-white flex flex-col items-center justify-center min-h-[850px] sm:min-h-[950px] lg:min-h-[1050px]">
              {isLoading && (
                <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-white/95 backdrop-blur-sm p-6 text-center">
                  <div className="w-10 h-10 border-4 border-[#0F4C81] border-t-transparent rounded-full animate-spin mb-4" />
                  <p className="text-gray-800 font-semibold text-base mb-1">
                    Loading Student Complaint Form...
                  </p>
                  <p className="text-gray-500 text-xs sm:text-sm max-w-sm mb-4">
                    Please wait while the form is fetched from Google Forms.
                  </p>
                  <a
                    href={GOOGLE_FORM_PUBLIC_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold text-[#0F4C81] bg-blue-50 hover:bg-blue-100 border border-blue-200 transition-colors"
                  >
                    <span>Open Complaint Form directly</span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#F59E0B]" />
                  </a>
                </div>
              )}

              <iframe
                key={iframeKey}
                src={GOOGLE_FORM_EMBED_URL}
                title="Student Complaint Form - Swami Vivekanand College of Pharmacy"
                className="w-full bg-white border-0 min-h-[850px] sm:min-h-[950px] lg:min-h-[1050px]"
                onLoad={() => setIsLoading(false)}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                loading="lazy"
              >
                Loading complaint form...
              </iframe>
            </div>

            {/* Bottom Fallback Notice */}
            <div className="bg-white p-4 sm:p-5 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
              <div>
                <p className="text-sm font-bold text-gray-800">
                  Having trouble submitting inside the page?
                </p>
                <p className="text-xs text-gray-500 mt-0.5">
                  Some browser restrictions or network settings may affect embedded forms. You can open and submit the form directly in a new browser tab.
                </p>
              </div>
              <a
                href={GOOGLE_FORM_PUBLIC_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#0F4C81] hover:bg-[#0a3a63] text-white font-bold px-5 py-2.5 rounded-xl shadow-md transition-all text-xs shrink-0"
              >
                <span>Open Complaint Form</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#F59E0B]" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── OFFICIAL COMPLAINT FORM PDF SECTION ──────────────────────────────── */}
      <section id="complaint-pdf" className="py-16 bg-[#F8FAFC] border-t border-gray-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <motion.div {...fadeInUp} className="mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-[#F59E0B]/10 text-amber-800 mb-3 border border-[#F59E0B]/20">
              <FileText className="w-3.5 h-3.5 text-[#F59E0B]" />
              <span>Official Printable Document</span>
            </div>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
              <div>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-gray-900 tracking-tight">
                  Official Complaint Form
                </h2>
                <div className="w-16 h-1.5 bg-[#F59E0B] rounded-full mt-2" />
                <p className="text-gray-600 text-sm sm:text-base mt-3 max-w-3xl leading-relaxed">
                  Students who wish to submit a physical written grievance may view or download the official SVCP Complaint Form PDF.
                  Print the form, complete the required details, and submit it directly to the SGRC Chairperson or the Grievance Box.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <a
                  href={COMPLAINT_FORM_PDF_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#0F4C81] hover:bg-[#0a3a63] text-white font-bold px-5 py-3.5 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 text-sm group"
                >
                  <Eye className="w-4 h-4 text-[#F59E0B]" />
                  <span>View Complaint Form PDF</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-70 group-hover:opacity-100 transition-opacity" />
                </a>
                <a
                  href={COMPLAINT_FORM_PDF_URL}
                  download="Complaint Form.pdf"
                  className="inline-flex items-center justify-center gap-2 bg-[#F59E0B] hover:bg-[#d97706] text-white font-bold px-5 py-3.5 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 text-sm group"
                >
                  <Download className="w-4 h-4 text-white" />
                  <span>Download Complaint Form PDF</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* In-Page Responsive PDF Viewer */}
          <motion.div
            {...fadeInUp}
            className="bg-white rounded-2xl border border-gray-200 shadow-xl overflow-hidden mb-8"
          >
            {/* Viewer Top Toolbar */}
            <div className="bg-gradient-to-r from-gray-50 to-blue-50/50 px-4 sm:px-6 py-3.5 border-b border-gray-200 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-red-50 border border-red-200 flex items-center justify-center shrink-0">
                  <FileText className="w-5 h-5 text-red-600" />
                </div>
                <div>
                  <p className="text-xs sm:text-sm font-bold text-gray-900">Complaint Form.pdf</p>
                  <p className="text-[11px] text-gray-500">Official SVCP Student Grievance Redressal Form</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={COMPLAINT_FORM_PDF_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold text-[#0F4C81] hover:text-white bg-white hover:bg-[#0F4C81] border border-[#0F4C81]/30 transition-all"
                >
                  <Eye className="w-3.5 h-3.5 text-[#F59E0B]" />
                  <span>View PDF</span>
                </a>
                <a
                  href={COMPLAINT_FORM_PDF_URL}
                  download="Complaint Form.pdf"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold text-white bg-[#F59E0B] hover:bg-[#d97706] transition-colors shadow-sm"
                >
                  <Download className="w-3.5 h-3.5 text-white" />
                  <span>Download PDF</span>
                </a>
              </div>
            </div>

            {/* PDF Viewport */}
            <div className="relative w-full bg-gray-100 flex flex-col items-center justify-center min-h-[600px] sm:min-h-[750px] lg:min-h-[850px]">
              <object
                data={COMPLAINT_FORM_PDF_URL}
                type="application/pdf"
                className="w-full min-h-[600px] sm:min-h-[750px] lg:min-h-[850px]"
              >
                <iframe
                  src={`${COMPLAINT_FORM_PDF_URL}#toolbar=1`}
                  title="Official SVCP Complaint Form PDF"
                  className="w-full min-h-[600px] sm:min-h-[750px] lg:min-h-[850px] border-0"
                >
                  <div className="p-8 text-center flex flex-col items-center justify-center min-h-[400px]">
                    <FileText className="w-16 h-16 text-gray-400 mb-4" />
                    <p className="text-gray-800 font-bold text-base mb-1">
                      PDF Preview
                    </p>
                    <p className="text-gray-500 text-xs sm:text-sm max-w-md mb-6">
                      Your browser does not support inline PDF viewing. Please use the options below to view or download the Complaint Form PDF.
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-3">
                      <a
                        href={COMPLAINT_FORM_PDF_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-[#0F4C81] text-white font-bold px-5 py-2.5 rounded-xl text-xs"
                      >
                        <Eye className="w-4 h-4 text-[#F59E0B]" />
                        <span>View Complaint Form PDF</span>
                      </a>
                      <a
                        href={COMPLAINT_FORM_PDF_URL}
                        download="Complaint Form.pdf"
                        className="inline-flex items-center gap-2 bg-[#F59E0B] text-white font-bold px-5 py-2.5 rounded-xl text-xs"
                      >
                        <Download className="w-4 h-4" />
                        <span>Download Complaint Form PDF</span>
                      </a>
                    </div>
                  </div>
                </iframe>
              </object>
            </div>

            {/* Viewer Bottom Footer Bar */}
            <div className="bg-gray-50 px-5 py-4 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-600">
              <span className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Document: <code className="bg-gray-200 px-1.5 py-0.5 rounded text-gray-800 font-mono text-[11px]">/documents/Complaint Form.pdf</code></span>
              </span>
              <div className="flex items-center gap-3 font-medium">
                <a
                  href={COMPLAINT_FORM_PDF_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-[#0F4C81] hover:underline"
                >
                  View Complaint Form PDF
                </a>
                <span>•</span>
                <a
                  href={COMPLAINT_FORM_PDF_URL}
                  download="Complaint Form.pdf"
                  className="font-bold text-[#F59E0B] hover:underline"
                >
                  Download Complaint Form PDF
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── BOTTOM CTA (Matches Committee Pages) ────────────────────────────── */}
      <section className="pb-16 pt-8 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            {...fadeInUp}
            className="relative bg-gradient-to-r from-[#0F4C81] via-[#0a3a63] to-[#0F4C81] rounded-3xl overflow-hidden px-8 sm:px-12 py-10 shadow-2xl"
          >
            <div className="absolute -top-10 -left-10 w-52 h-52 bg-[#F59E0B]/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-10 -right-10 w-52 h-52 bg-white/5 rounded-full blur-3xl pointer-events-none" />

            <div className="relative flex flex-col sm:flex-row items-center gap-8 text-center sm:text-left">
              <div className="w-14 h-14 rounded-2xl bg-[#F59E0B]/20 border border-[#F59E0B]/30 flex items-center justify-center shrink-0">
                <Users className="w-7 h-7 text-[#F59E0B]" />
              </div>
              <div className="flex-1">
                <h3 className="text-white font-black text-xl">Student Grievance Redressal Committee</h3>
                <p className="text-white/70 text-sm mt-1.5 max-w-xl">
                  SVCP is committed to maintaining a harmonious educational atmosphere. Students may view the official committee order or submit a complaint online.
                </p>
              </div>
              <motion.a
                href={SGRC_PDF_URL}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.04, y: -2 }}
                className="inline-flex items-center gap-2 bg-[#F59E0B] hover:bg-[#d97706] text-white font-bold px-7 py-4 rounded-xl shadow-lg transition-all duration-300 text-sm shrink-0 group"
              >
                <FileText className="w-5 h-5" />
                View Official SGRC PDF
                <ExternalLink className="w-4 h-4 opacity-70 group-hover:opacity-100 transition-opacity" />
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
