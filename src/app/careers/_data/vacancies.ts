export interface Vacancy {
  id: string;
  position: string;
  department: string;
  specialisations: string[];
  qualification: string;
  additionalEligibility: string;
  poster: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
}

export interface CareersContactInfo {
  email: string;
  phoneDisplay: string;
  phoneHref: string;
  applySubject: string;
}

export const CAREERS_HERO = {
  breadcrumbCurrent: "Careers & Opportunities",
  heading: "Careers & Opportunities",
  subheading: "Build Your Career With Us",
  intro:
    "Be a part of Swami Vivekanand College of Pharmacy and contribute to advancing healthcare, pharmaceutical education and research. Explore our current career opportunities and join our dedicated team of academicians and professionals committed to excellence in education, innovation and research.",
  ctaLabel: "Explore Openings",
  ctaHref: "#current-openings",
} as const;

export const CURRENT_VACANCY: Vacancy = {
  id: "assistant-professor",
  position: "Assistant Professor",
  department: "Faculty Recruitment — Pharmaceutical Sciences",
  specialisations: [
    "Pharmacognosy",
    "Pharmaceutical Chemistry",
    "Pharmacology",
    "Pharm.D.",
  ],
  qualification: "Ph.D/M.Pharmacy in respective Specialization.",
  additionalEligibility: "Freshers can also apply.",
  poster: {
    src: "/Careers%20%26%20Opportunities/hiring%20photo.jpeg",
    alt: "SVCP Assistant Professor Recruitment Poster",
    width: 480,
    height: 432,
  },
};

export const APPLICATION_DETAILS = {
  instructionPrefix:
    "Interested candidates are requested to send their updated CV/Resume to ",
  instructionSuffix:
    ", with the position applied for clearly mentioned in the subject line.",
  steps: [
    {
      stepNumber: 1,
      title: "Prepare an updated CV/Resume.",
    },
    {
      stepNumber: 2,
      title: "Mention the position applied for in the email subject line.",
    },
    {
      stepNumber: 3,
      title: "Send the application to career@sviet.ac.in.",
    },
  ],
} as const;

export const CAREERS_CONTACT: CareersContactInfo = {
  email: "career@sviet.ac.in",
  phoneDisplay: "+91-788-8744295",
  phoneHref: "tel:+917888744295",
  applySubject: "Application for Assistant Professor - SVCP",
};
