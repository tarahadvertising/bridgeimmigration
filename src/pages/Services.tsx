import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Briefcase, 
  ShieldCheck, 
  Building2, 
  GraduationCap, 
  Users2, 
  Award, 
  Compass, 
  ChevronDown, 
  ChevronUp, 
  CheckCircle2, 
  Scale, 
  Clock, 
  FileCheck2, 
  Coins 
} from "lucide-react";
import { SectionTitle } from "../components/ui/SectionTitle";
import { Card } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Badge } from "../components/ui/Badge";

export const Services: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [activeTab, setActiveTab] = useState<"all" | "employment" | "business" | "residency">("all");
  const [openServiceId, setOpenServiceId] = useState<string | null>("work-permit");

  const serviceCategories = [
    { id: "all", label: "All Programs" },
    { id: "employment", label: "Employment & Placement" },
    { id: "business", label: "Business & Investment" },
    { id: "residency", label: "Residency & Settlement" }
  ];

  const fullServices = [
    {
      id: "work-permit",
      category: "employment",
      name: "Schengen Work Permit & Single Permit",
      icon: <Briefcase className="w-5 h-5 text-primary" />,
      tagline: "Direct employment sponsorship and entry files",
      time: "6 - 12 Weeks",
      difficulty: "High Compliance",
      summary: "Securing full work permit authorizations through official government labor channels, including labor market tests, biometric clearances, and employer verification checks.",
      requirements: [
        "Signed Employment Contract with a licensed European host employer",
        "Valid international passport (valid for at least 18 months)",
        "Certified professional degrees or verified specialized training credentials",
        "Clean international background criminal clearance certificate"
      ],
      steps: [
        "Employer files local vacancy notification & undergoes Labor Market Test.",
        "Bridge Immigration drafts legal submissions and submits file to Voivodship/Ministry.",
        "Government issues local Work Permit Authorization (Zezwolenie/Zustimmung).",
        "Candidate visits local Consulate to receive National D-Visa stamp."
      ]
    },
    {
      id: "residence-permit",
      category: "residency",
      name: "Temporary & Permanent Residence Permits",
      icon: <ShieldCheck className="w-5 h-5 text-primary" />,
      tagline: "Secure long-term residency status and PR conversions",
      time: "12 - 24 Weeks",
      difficulty: "Medium Compliance",
      summary: "Managing biometric applications, local housing registration (Meldung), lease alignments, and annual renewal file compile indexes to achieve permanent status.",
      requirements: [
        "Active Schengen National D-Visa or existing legal stay parameters",
        "Registered rental lease contract conforming to local square-meter standards",
        "Local comprehensive EU-compliant health insurance coverage",
        "Proof of sufficient recurring financial funds or direct salary flow"
      ],
      steps: [
        "In-country biometric registration at local Immigration Office (Ausländerbehörde).",
        "Submission of physical housing registrations and registered lease files.",
        "Issuance of high-durability plastic biometric EU residence card.",
        "Continuous annual compliance audits to secure Permanent Residency pathways."
      ]
    },
    {
      id: "business-immigration",
      category: "business",
      name: "Business Relocation & Company Formations",
      icon: <Building2 className="w-5 h-5 text-primary" />,
      tagline: "Incorporate, invest, and relocation your operations",
      time: "4 - 8 Weeks",
      difficulty: "Commercial Review",
      summary: "End-to-end guidance for registering Limited Liability structures (e.g. Sp. z o.o., GmbH), establishing commercial bank accounts, and securing executive residency permits.",
      requirements: [
        "Incorporate share capital (varies, e.g., €1,200 in Poland to €25,000 in Germany)",
        "Comprehensive, notarized Business Plan outlining local employment creation",
        "Notarized Articles of Association registered in Local Court (KRS/Handelsregister)",
        "Company office lease or premium virtual business address registry"
      ],
      steps: [
        "Notarized articles compilation and online court registration.",
        "Opening of corporate bank accounts and share capital deposit bookings.",
        "Obtaining national tax (NIP/Steuernummer) and statistical identifier numbers.",
        "Filing of executive Work Permit and Residence permits based on company operations."
      ]
    },
    {
      id: "student-visa",
      category: "residency",
      name: "Student Visas & Higher Education Placement",
      icon: <GraduationCap className="w-5 h-5 text-primary" />,
      tagline: "Fast-track admissions and conversion to post-grad permits",
      time: "4 - 6 Weeks",
      difficulty: "Moderate Requirements",
      summary: "Filing and tracking university placements, admissions, blocked bank accounts (Sperrkonto), and arranging part-time working rights.",
      requirements: [
        "Official Acceptance Letter from an accredited European Higher Education Institute",
        "Proof of full tuition fee payment for the first semester/year",
        "Blocked bank account verification holding state-mandated subsistence funds",
        "Certified secondary education diploma with legal translations"
      ],
      steps: [
        "Submit university applications & secure formal Admission/Offer letters.",
        "Set up secure Blocked Subsistence Bank Account (e.g., Fintiba, Expatrio).",
        "File National D-Visa student application with local Consulate.",
        "Arrive, register housing, and obtain biometric residence card."
      ]
    },
    {
      id: "family-reunification",
      category: "residency",
      name: "Family Reunification Sponsorships",
      icon: <Users2 className="w-5 h-5 text-primary" />,
      tagline: "Reunite spouses and children under Schengen codes",
      time: "12 - 16 Weeks",
      difficulty: "High Document Detail",
      summary: "Securing aligned legal entrances, educational placements, and working permissions for immediate dependents of primary visa holders.",
      requirements: [
        "Primary visa holder's valid Work Permit or Residence Card with sufficient stay duration",
        "Legalized, apostilled, and officially translated Marriage/Birth certificates",
        "Proof of adequate family-sized apartment lease registrations",
        "Proof of secondary recurring financial means to sustain all dependents"
      ],
      steps: [
        "Sponsor files local family-reunification request in European state.",
        "Consulate conducts document verification and apostille authentication audits.",
        "Dependents attend biometric interview at corresponding host Consulate.",
        "Issuance of dependent National D-visas allowing immediate arrival and employment."
      ]
    },
    {
      id: "job-placement",
      category: "employment",
      name: "Certified Recruiter Placement Services",
      icon: <Award className="w-5 h-5 text-primary" />,
      tagline: "Connect with pre-approved corporate sponsors",
      time: "2 - 4 Weeks",
      difficulty: "Skills Assessment",
      summary: "Comprehensive career restructuring, EuroPass CV transformations, and guaranteed direct matching to employers holding pre-authorized visa quotas.",
      requirements: [
        "Complete employment history and technical certifications review",
        "Standard conversational English or European language indicators (A2-B2)",
        "Willingness to relocate to high-need industrial and transport clusters",
        "Successful completion of Bridge initial vetting interview"
      ],
      steps: [
        "Submit CV & undergo technical skills vetting by our placement officers.",
        "Adjustment of candidate dossiers to conform with European Europass templates.",
        "Introduce file to hiring managers holding pre-authorized state quotas.",
        "Schedule live corporate interviews and obtain formal draft contracts."
      ]
    }
  ];

  const filteredServices = fullServices.filter(
    (s) => activeTab === "all" || s.category === activeTab
  );

  return (
    <div className="w-full pt-24 min-h-screen bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Header Title */}
        <SectionTitle
          title="Certified Legal & Placement Services"
          tagline="Immigration Programs"
          subtitle="Bridge Immigration operates a highly regulated, secure, and professional relocation framework."
          alignment="left"
        />

        {/* Categories Tab Selector */}
        <div className="flex flex-wrap gap-2.5 mt-12 mb-10 border-b border-border pb-4">
          {serviceCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id as any)}
              className={`px-4 py-2.5 text-xs font-display font-semibold uppercase tracking-wider border rounded-sm transition-all cursor-pointer ${
                activeTab === cat.id 
                  ? "bg-primary text-white border-primary" 
                  : "bg-white text-primary border-border hover:bg-surface"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Main Services Accordion Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Interactive List */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {filteredServices.map((service) => {
              const isOpen = openServiceId === service.id;
              return (
                <Card
                  key={service.id}
                  onClick={() => setOpenServiceId(isOpen ? null : service.id)}
                  className={`p-6 cursor-pointer border transition-all ${
                    isOpen ? "border-primary bg-white shadow-md" : "border-border bg-white"
                  }`}
                  hoverEffect={false}
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-sm bg-surface border border-border flex items-center justify-center text-primary">
                        {service.icon}
                      </div>
                      <div>
                        <h3 className="font-display font-bold text-primary text-sm leading-tight group-hover:text-secondary">
                          {service.name}
                        </h3>
                        <p className="text-[10px] text-muted font-light mt-1">
                          {service.tagline}
                        </p>
                      </div>
                    </div>
                    <div>
                      {isOpen ? <ChevronUp className="w-4 h-4 text-muted" /> : <ChevronDown className="w-4 h-4 text-muted" />}
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>

          {/* Right Column: Comprehensive Detail Card with animation */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {openServiceId ? (
                (() => {
                  const current = fullServices.find((s) => s.id === openServiceId);
                  if (!current) return null;
                  return (
                    <motion.div
                      key={current.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3 }}
                      className="bg-white border border-border p-8 rounded-sm shadow-sm"
                    >
                      {/* Title Header */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-border mb-6">
                        <div>
                          <h2 className="text-xl font-display font-bold text-primary leading-tight">
                            {current.name}
                          </h2>
                          <p className="text-xs text-secondary font-medium tracking-wide mt-1">
                            {current.tagline}
                          </p>
                        </div>
                        <div className="flex gap-2">
                          <Badge variant="secondary" size="sm">
                            ⏱ {current.time}
                          </Badge>
                          <Badge variant="primary" size="sm">
                            ⚙ {current.difficulty}
                          </Badge>
                        </div>
                      </div>

                      {/* Summary Narrative */}
                      <p className="text-xs text-muted leading-relaxed font-light mb-8">
                        {current.summary}
                      </p>

                      {/* Requirements List */}
                      <div className="mb-8">
                        <h4 className="text-xs font-display font-bold text-primary uppercase tracking-wider mb-4 flex items-center gap-2">
                          <Scale className="w-4 h-4 text-secondary" />
                          Prerequisite Requirements
                        </h4>
                        <ul className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                          {current.requirements.map((req, rIdx) => (
                            <li key={rIdx} className="flex gap-2.5 text-xs text-muted font-light leading-snug">
                              <CheckCircle2 className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                              <span>{req}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Structural Process Timeline */}
                      <div className="pt-6 border-t border-border">
                        <h4 className="text-xs font-display font-bold text-primary uppercase tracking-wider mb-4 flex items-center gap-2">
                          <Compass className="w-4 h-4 text-secondary" />
                          Standard Filing Pipeline
                        </h4>
                        <div className="flex flex-col gap-5">
                          {current.steps.map((step, sIdx) => (
                            <div key={sIdx} className="flex gap-4">
                              <div className="w-6 h-6 rounded-full bg-primary/5 text-primary border border-primary/10 flex items-center justify-center text-xs font-display font-bold shrink-0">
                                {sIdx + 1}
                              </div>
                              <p className="text-xs text-muted font-light leading-relaxed">
                                {step}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Contact trigger button */}
                      <div className="mt-8 pt-6 border-t border-border flex justify-end">
                        <Button 
                          variant="primary"
                          onClick={() => {
                            window.location.href = `/contact?consultation=true&service=${current.name}`;
                          }}
                        >
                          Initiate Submission File
                        </Button>
                      </div>

                    </motion.div>
                  );
                })()
              ) : (
                <div className="bg-white border border-border p-12 text-center rounded-sm">
                  <Compass className="w-12 h-12 text-secondary mx-auto mb-4 animate-spin-slow" />
                  <h3 className="text-base font-display font-bold text-primary mb-2">Examine Relocation Steps</h3>
                  <p className="text-xs text-muted max-w-sm mx-auto">
                    Select any of the immigration programs on the left to view requirements, processing intervals, and timelines.
                  </p>
                </div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </div>
  );
};
