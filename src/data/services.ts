import { Service } from "../types";

export const services: Service[] = [
  {
    id: "work-permit",
    name: "Schengen Work Permit",
    description: "Secure legal employment authorization across 29 Schengen member states with our comprehensive job-matching and sponsorship facilitation services.",
    details: [
      "Employer sponsorship coordination and verification",
      "Labour market test exemption assistance (where applicable)",
      "National Visa D application prep and guidance",
      "Schengen single permit compilation"
    ],
    icon: "Briefcase",
    processTime: "6 - 12 Weeks",
    requirements: [
      "Valid employment offer or contract",
      "Relevant academic or professional certifications",
      "Clean criminal record background check",
      "Valid passport with at least 18 months validity"
    ]
  },
  {
    id: "residence-permit",
    name: "Schengen Residence Permit",
    description: "Transition your temporary work authorization into a multi-year, renewable national residence permit, paving the way for EU permanent residency.",
    details: [
      "Temporary Residence Permit (TRP) application filing",
      "Local registration support (Anmeldung / Biometrics booking)",
      "Annual renewal and expansion assistance",
      "Family track alignment options"
    ],
    icon: "ShieldCheck",
    processTime: "4 - 8 Weeks",
    requirements: [
      "Registered local residential lease contract",
      "Proof of active national health insurance coverage",
      "Verification of sufficient local funds or employment salary",
      "Completed biometric scanning files"
    ]
  },
  {
    id: "business-immigration",
    name: "Business Immigration",
    description: "Launch, acquire, or relocate your company in Europe. Benefit from business visas, entrepreneur schemes, and Golden Visa options with premium counsel.",
    details: [
      "Business plan writing to meet local economic standards",
      "Incorporation, company registry, and licensing",
      "Investor/D2-D3 visa processing",
      "Capital funding proof assistance"
    ],
    icon: "Building2",
    processTime: "12 - 24 Weeks",
    requirements: [
      "Realistic, high-impact business plan",
      "Proof of investment capital (varies by destination, €50k-€250k)",
      "Qualifications verifying relevant managerial experience",
      "Evidence of positive regional economic impact"
    ]
  },
  {
    id: "student-visa",
    name: "Student Visa Assistance",
    description: "Accelerate your educational journey in world-class European universities with complete enrollment, blocked account setup, and student visa handling.",
    details: [
      "University enrollment and admission letter validation",
      "Schengen Blocked Bank Account setup guide (Sperrkonto)",
      "Part-time work authorization integration",
      "Post-graduation work permit conversion paths"
    ],
    icon: "GraduationCap",
    processTime: "4 - 8 Weeks",
    requirements: [
      "Official University Acceptance or Enrollment Letter",
      "Sufficient funds proof (€900 - €1,100/month blocked)",
      "Academic credentials (transcripts & certifications)",
      "Language proficiency proof (IELTS/TOEFL or equivalent)"
    ]
  },
  {
    id: "family-reunification",
    name: "Family Reunification",
    description: "Bring your spouse, children, or dependent family members to Europe with absolute legal alignment, matching national reunion directives.",
    details: [
      "Sponsor financial eligibility calculations",
      "Marriage and birth certificate legalizations (Apostille)",
      "Family visa application processing",
      "Immediate work rights for spouses upon arrival"
    ],
    icon: "Users2",
    processTime: "8 - 16 Weeks",
    requirements: [
      "Valid residence permit of the primary sponsor in Europe",
      "Apostilled Marriage Certificate & Birth Certificates",
      "Proof of suitable housing space for the entire family",
      "Sufficient consolidated household income"
    ]
  },
  {
    id: "employer-sponsorship",
    name: "Employer Sponsorship Facilitation",
    description: "We guide European corporations on how to sponsor international candidates, handle quotas, and manage bureaucratic requirements smoothly.",
    details: [
      "Company certification and sponsor registration",
      "Fast-track program alignment",
      "Labor inspection agency communications",
      "Corporate compliance audits"
    ],
    icon: "FileSignature",
    processTime: "2 - 6 Weeks",
    requirements: [
      "Valid business registration in a Schengen country",
      "Evidence of local labor market search (if required)",
      "Compliance with local average salary standard scales",
      "Fully executed corporate tax clearance certificate"
    ]
  },
  {
    id: "document-preparation",
    name: "Document Preparation & Apostille",
    description: "Flawless legal translation, certified authentication, and international apostille services ensuring your files are recognized immediately.",
    details: [
      "Certified translation to destination language",
      "Foreign ministry & consular apostille notarization",
      "Background check and health declaration certifications",
      "Document vault digital copies storage"
    ],
    icon: "FileCheck2",
    processTime: "1 - 3 Weeks",
    requirements: [
      "Original academic diplomas or professional titles",
      "Original national background checks (police clearance)",
      "State birth, marital status, or ID records",
      "Official medical health declarations"
    ]
  },
  {
    id: "visa-consultation",
    name: "Visa Consultation",
    description: "One-on-one tailored legal strategy sessions with European immigration experts to analyze your profile, select the ideal country, and draft a path.",
    details: [
      "Custom point-system assessment (RWR, Chancenkarte)",
      "Budget and timeline optimization plan",
      "Comparative analysis of Schengen destinations",
      "Detailed checklist of strategic documents"
    ],
    icon: "FileHeart",
    processTime: "Immediate",
    requirements: [
      "Updated professional CV or Resume",
      "High-level overview of savings or financial assets",
      "List of preferred European destinations",
      "Specific career or family timeline goals"
    ]
  },
  {
    id: "application-review",
    name: "Pre-Submission Application Review",
    description: "Avoid devastating rejection rates. Our expert review team cross-checks your complete application package to guarantee 100% compliance with consular guidelines.",
    details: [
      "Meticulous error detection across all forms",
      "Completeness check on accompanying proofs",
      "Mock visa interview prep sessions",
      "Consular appointment scheduling coordination"
    ],
    icon: "FileText",
    processTime: "1 - 2 Weeks",
    requirements: [
      "Drafted consular visa forms completed",
      "Full stack of physical and digital supporting documents",
      "Proof of paid visa fees and insurance drafts",
      "Sponsor paperwork copies"
    ]
  },
  {
    id: "job-placement",
    name: "Job Placement Assistance",
    description: "Direct bridge to vetted European employers seeking skilled and semi-skilled talent. Our recruiters align profiles with active visa sponsorship options.",
    details: [
      "Euro-format resume tailoring (Europass design)",
      "Direct introductions to registered sponsor employers",
      "Employer-immigrant contract coordination",
      "Interview prep for European corporate standards"
    ],
    icon: "Award",
    processTime: "4 - 12 Weeks",
    requirements: [
      "Professional CV and verified skill credentials",
      "Minimum basic conversational language ability (A2/B1)",
      "Adaptability for relocation commitments",
      "Successful interview completion with employer"
    ]
  },
  {
    id: "appeal-assistance",
    name: "Visa Appeal Assistance",
    description: "If your visa has been rejected, don't lose hope. Our senior legal consultants craft rigorous appeal briefs to overturn consular rejections.",
    details: [
      "In-depth analysis of the official rejection letter",
      "Drafting legal appeal briefs referencing national codes",
      "Submitting corrective evidence to administrative courts",
      "Consular interface representation"
    ],
    icon: "Scale",
    processTime: "4 - 12 Weeks",
    requirements: [
      "Copy of the formal written refusal/rejection letter",
      "Original visa application package files",
      "Newly generated supporting documents to address refutation",
      "Power of Attorney authorization"
    ]
  },
  {
    id: "citizenship-guidance",
    name: "Citizenship Guidance",
    description: "Long-term transition advisory to obtain your EU Passport, naturalization rules, language requirements, and dual-citizenship codes.",
    details: [
      "Naturalization residency years audit",
      "Language and integration test preparation",
      "Biometric background passport application prep",
      "Dual-nationality regulatory checks"
    ],
    icon: "Globe",
    processTime: "24 - 48 Weeks",
    requirements: [
      "5 to 10 years of legal stay in Schengen destination",
      "Integration or language certificate (generally B1/B2 level)",
      "Proof of persistent employment or economic stability",
      "Clean criminal and tax records during state residence"
    ]
  }
];
