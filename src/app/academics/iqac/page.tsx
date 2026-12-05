"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { FileText, FileCheck, Download, Users, Lightbulb, Target, ShieldCheck, Calendar, BookOpen, ExternalLink } from "lucide-react";

const objectives = [
  "To develop a systematic approach for continuous improvement in academic and administrative performance.",
  "To ensure quality in teaching-learning processes, especially in pharmaceutical education and laboratory practices.",
  "To promote research, innovation, and industry-oriented training in the pharmacy field.",
  "To encourage faculty development programs, workshops, and skill enhancement activities.",
  "To establish effective feedback systems from students, alumni, and stakeholders for quality improvement.",
  "To enhance student performance through academic monitoring, remedial classes, and mentoring.",
  "To document and maintain institutional data for accreditation and quality assessment.",
  "To foster collaborations with pharmaceutical industries, hospitals, and research organizations.",
  "To create a quality culture within the institution focused on excellence and continuous growth."
];

const committeeMembers = [
  { sr: "1", composition: "Chairperson", name: "Dr. Manish Goswami", designation: "Principal" },
  { sr: "2", composition: "Teachers", name: "Dr. Deepak Garg", designation: "Associate Professor" },
  { sr: "", composition: "", name: "Dr. Gaurav Sharma", designation: "Professor" },
  { sr: "", composition: "", name: "Dr. Swikriti", designation: "Professor" },
  { sr: "", composition: "", name: "Mr. Anshu Gupta", designation: "Associate Professor" },
  { sr: "", composition: "", name: "Dr. Damit Kumar", designation: "Associate Professor" },
  { sr: "3", composition: "Management Member", name: "Er. Vishal Garg", designation: "Director Secretarial & Administration, Management Representative" },
  { sr: "4", composition: "Senior Administrative Officers", name: "Adv. Shubham Garg", designation: "Director Training & Placement" },
  { sr: "", composition: "", name: "Er. Ankur Gill", designation: "Director Operations" },
  { sr: "5", composition: "Local Society, Students and Alumni", name: "Mr. Gaurav Garg", designation: "Local Society" },
  { sr: "", composition: "", name: "Ms. Garima", designation: "B. Pharmacy 3rd Year" },
  { sr: "", composition: "", name: "Mr. Sagnik Roy", designation: "B. Pharmacy 3rd Year" },
  { sr: "", composition: "", name: "Mr. Lal Krishna Kumar", designation: "Alumnus, B.Pharmacy" },
  { sr: "6", composition: "Nominee from Employers/ Industrialists/ Stakeholders", name: "Mr. Pradeep Sharma", designation: "General Manager, (Katherine & Kyoor Pharmaceuticals)" },
  { sr: "7", composition: "Coordinator", name: "Dr. Meenakshi Rana", designation: "IQAC Coordinator" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0 },
};

const IQACPage = () => {
  return (
    <div className="min-h-screen bg-gray-50/50">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-12">
        
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#0F4C81]/10 text-[#0F4C81] mb-4">
            <ShieldCheck className="w-4 h-4 text-[#0F4C81]" />
            <span>Academic Session 2026–27 • NAAC Quality Framework</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-[#0F4C81] mb-4">
            Internal Quality Assurance Cell (IQAC)
          </h1>
          <div className="w-24 h-1.5 bg-[#F59E0B] rounded-full mb-6"></div>
          <p className="text-gray-600 max-w-3xl text-lg leading-relaxed">
            Ensuring continuous quality enhancement through systematic academic and administrative performance monitoring, 
            facilitating a learner-centric environment at Swami Vivekanand College of Pharmacy (SVCP).
          </p>
        </motion.div>

        {/* Empowering Education Through Quality Assurance & Coordinator Profile */}
        <section className="mb-12">
          <div className="grid grid-cols-1 md:grid-cols-12 lg:grid-cols-10 gap-8 items-start">
            {/* Left Column – IQAC Information (70%) */}
            <div className="md:col-span-7 lg:col-span-7 bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">
              <h2 className="text-2xl md:text-3xl font-bold text-[#0F4C81]">
                Empowering Education Through Quality Assurance
              </h2>
              <div className="w-16 h-1 bg-[#F59E0B] rounded-full mt-3 mb-6"></div>

              <div className="space-y-6">
                <div>
                  <h3 className="text-base font-bold text-[#0F4C81] border-l-4 border-[#F59E0B] pl-3 mb-2">
                    Quality Sustenance &amp; Enhancement
                  </h3>
                  <p className="text-gray-700 text-base leading-relaxed">
                    The Internal Quality Assurance (IQAC) cell of Swami Vivekanand College of Pharmacy (SVCP) spearheads the quality initiatives across the college in terms of quality sustenance and quality enhancements. The IQAC is committed to promoting quality education that upholds social responsibility, ethical values and universal human values while ensuring their meaningful integration into institutional activities. It also aims at setting a framework, which will serve as a guide to channelize the College efforts to continuously provide quality education.
                  </p>
                </div>

                <div>
                  <h3 className="text-base font-bold text-[#0F4C81] border-l-4 border-[#F59E0B] pl-3 mb-2">
                    Quality Monitoring &amp; Development
                  </h3>
                  <p className="text-gray-700 text-base leading-relaxed">
                    The IQAC undertakes regular quality review meetings, quality activities and deliberations with various statutory and standing committees to formulate college development strategies and facilitate informed decision making. The IQAC is responsible for ensuring that the quality assurance policies and procedures of the college are robust and effective in maintaining and monitoring the teaching, learning and research initiatives. It also organizes Induction Programs for newly recruited staff &amp; admitted students, Capacity Building Programs and Faculty Development Programs for teaching and non teaching faculty.
                  </p>
                </div>

                <div>
                  <h3 className="text-base font-bold text-[#0F4C81] border-l-4 border-[#F59E0B] pl-3 mb-2">
                    Commitment to Excellence
                  </h3>
                  <p className="text-gray-700 text-base leading-relaxed">
                    The IQAC is a step towards excellence. The IQAC team of the college believes that this Cell will be a valued addition to the college resources and will play a key role in its future development.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column – IQAC Coordinator Profile (30%) */}
            <div className="md:col-span-5 lg:col-span-3 bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden">
              <div className="h-1.5 bg-[#0F4C81]"></div>
              <div className="p-6 text-center">
                <div className="w-48 sm:w-52 md:w-full max-w-[240px] mx-auto aspect-square rounded-xl overflow-hidden border border-gray-100 bg-white shadow-sm mb-5">
                  <Image
                    src="/iqac-image/image.jpeg"
                    alt="Dr. Meenakshi Rana - IQAC Coordinator"
                    width={400}
                    height={400}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <h3 className="text-xl font-bold text-[#0F4C81]">
                  Dr. Meenakshi Rana
                </h3>
                <p className="text-sm text-gray-600 mt-1.5 leading-snug">
                  Associate Professor (Pharmaceutical Chemistry)
                </p>
                <div className="mt-3 inline-block px-3.5 py-1 rounded-full bg-[#F59E0B]/10 border border-[#F59E0B]/30 text-xs font-semibold text-[#0F4C81]">
                  Coordinator – IQAC
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Official Notification Strip */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bg-white rounded-2xl shadow-sm border-l-4 border-[#0F4C81] p-6 mb-12 flex flex-col md:flex-row md:items-center justify-between gap-4"
        >
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-bold text-[#0F4C81] text-base">Official Office Order:</span>
              <span className="bg-blue-50 text-[#0F4C81] text-xs font-semibold px-2.5 py-1 rounded-md">
                Ref: SVCP/Cell/2026/113
              </span>
              <span className="text-gray-500 text-xs">
                Dated: <strong>25/07/2026</strong> (Effective w.e.f. 25th July, 2026)
              </span>
            </div>
            <p className="text-gray-600 text-sm">
              The IQAC committee is reconstituted for Session 2026–27 and shall conduct proceedings as per NAAC IQAC guidelines.
            </p>
          </div>
          <a 
            href="/documents/IQAC%202026-27.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#F59E0B] text-white px-5 py-2.5 rounded-xl font-bold hover:bg-[#d97706] transition-colors whitespace-nowrap shadow-sm text-sm shrink-0 self-start md:self-auto"
          >
            <FileText className="w-4 h-4" />
            <span>Download IQAC 2026-27 PDF</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-80" />
          </a>
        </motion.div>

        {/* Section 1: Top PDF Cards */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16"
        >
          {/* Card 1 */}
          <motion.div 
            variants={itemVariants}
            className="bg-white rounded-2xl shadow-md p-6 border border-gray-100 flex items-center gap-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group"
          >
            <div className="bg-blue-50 p-4 rounded-xl text-[#0F4C81] group-hover:bg-[#0F4C81] group-hover:text-white transition-colors duration-300">
              <FileCheck size={32} />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-[#0F4C81]">IQAC Constitution / Manual</h3>
              <p className="text-gray-500 text-sm mt-1">Foundational quality guidelines and institutional vision.</p>
            </div>
            <a 
              href="https://sm7p82l93d.ufs.sh/f/zpMFlB41AFrhUhFfzDtLDPe7fJQ0dYxH6AGR5kbzZvLr2T8m"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#0F4C81] text-white px-5 py-2.5 rounded-lg font-semibold hover:bg-[#0c3d68] transition-colors whitespace-nowrap shadow-sm active:scale-95 text-sm"
            >
              View Manual
            </a>
          </motion.div>

          {/* Card 2 */}
          <motion.div 
            variants={itemVariants}
            className="bg-white rounded-2xl shadow-md p-6 border border-gray-100 flex items-center gap-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group"
          >
            <div className="bg-orange-50 p-4 rounded-xl text-[#F59E0B] group-hover:bg-[#F59E0B] group-hover:text-white transition-colors duration-300">
              <Users size={32} />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-[#0F4C81]">IQAC Committee Composition 2026-27</h3>
              <p className="text-gray-500 text-sm mt-1">Official constitution order SVCP/Cell/2026/113.</p>
            </div>
            <a 
              href="/documents/IQAC%202026-27.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#F59E0B] text-white px-5 py-2.5 rounded-lg font-semibold hover:bg-[#d97706] transition-colors whitespace-nowrap shadow-sm active:scale-95 text-sm"
            >
              View Document
            </a>
          </motion.div>
        </motion.div>

        {/* Section 2: IQAC Committee Table */}
        <section className="mb-20">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="mb-8"
          >
            <div className="flex items-center gap-4 mb-2">
              <div className="bg-[#F59E0B] w-1.5 h-10 rounded-full"></div>
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-[#0F4C81]">
                  Internal Quality Assurance Cell (IQAC) Committee (2026–27)
                </h2>
                <p className="text-gray-500 text-sm sm:text-base mt-1">
                  Reconstituted w.e.f. 25th July, 2026 as per NAAC IQAC guidelines (Ref: SVCP/Cell/2026/113).
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100"
          >
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#0F4C81] text-white">
                    <th className="px-6 py-4 font-semibold text-sm uppercase tracking-wider w-20">Sr. No</th>
                    <th className="px-6 py-4 font-semibold text-sm uppercase tracking-wider">Composition Category</th>
                    <th className="px-6 py-4 font-semibold text-sm uppercase tracking-wider">Name & Designation</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {committeeMembers.map((member, index) => (
                    <motion.tr 
                      key={index}
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      transition={{ delay: index * 0.03 }}
                      viewport={{ once: true }}
                      className="hover:bg-orange-50/50 transition-colors duration-200"
                    >
                      <td className="px-6 py-4 text-gray-600 font-medium">{member.sr}</td>
                      <td className="px-6 py-4 text-gray-800 font-semibold">{member.composition}</td>
                      <td className="px-6 py-4">
                        <div className="flex flex-col">
                          <span className="text-[#0F4C81] font-bold text-base sm:text-lg">{member.name}</span>
                          <span className="text-gray-500 text-sm font-medium">{member.designation}</span>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="bg-gray-50 px-6 py-4 border-t border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-gray-500">
              <span>* The IQAC shall conduct proceedings as per the NAAC IQAC guidelines.</span>
              <span className="font-semibold text-[#0F4C81]">Effective w.e.f: 25th July, 2026</span>
            </div>
          </motion.div>
        </section>

        {/* Section 3: Objectives */}
        <section className="mb-20">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-4 mb-10"
          >
            <div className="bg-[#F59E0B] w-1.5 h-10 rounded-full"></div>
            <h2 className="text-2xl md:text-3xl font-bold text-[#0F4C81]">
              Objectives of the Internal Quality Assurance Cell
            </h2>
          </motion.div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4"
          >
            {objectives.map((obj, idx) => (
              <motion.div 
                key={idx}
                variants={itemVariants}
                className="bg-white border border-gray-100 hover:border-[#F59E0B]/40 rounded-xl p-5 shadow-sm transition-all duration-300 group hover:shadow-md flex gap-4 items-start"
              >
                <div className="mt-1.5 p-1 rounded-full bg-orange-50 text-[#F59E0B] group-hover:bg-[#F59E0B] group-hover:text-white transition-colors">
                  <FileText size={14} />
                </div>
                <p className="text-gray-700 text-base leading-relaxed">{obj}</p>
              </motion.div>
            ))}
          </motion.div>
        </section>

      </div>
    </div>
  );
};

export default IQACPage;
