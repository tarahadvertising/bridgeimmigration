import React, { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { 
  Briefcase, 
  Search, 
  MapPin, 
  DollarSign, 
  Clock, 
  CheckCircle2, 
  FileCheck2, 
  Info, 
  X, 
  Send,
  Building,
  GraduationCap
} from "lucide-react";
import { SectionTitle } from "../components/ui/SectionTitle";
import { Card } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Badge } from "../components/ui/Badge";
import { jobs } from "../data/jobs";
import { useApp } from "../context/AppContext";

export const Jobs: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { applyForJob, applications } = useApp();

  // Search/Filter States
  const initialApplyId = searchParams.get("apply") || "";
  const initialSearch = searchParams.get("search") || "";
  
  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [experienceFilter, setExperienceFilter] = useState("all");
  
  // Application Form Modal States
  const [applyingJobId, setApplyingJobId] = useState<string | null>(initialApplyId || null);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    nationality: "",
    experienceYears: "0-2",
    resumeLink: "",
    coverLetter: "",
    gdprAccepted: false
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Sync state if query params change
  useEffect(() => {
    const applyId = searchParams.get("apply");
    if (applyId) {
      setApplyingJobId(applyId);
    }
  }, [searchParams]);

  // Unique categories list
  const categories = useMemo(() => {
    const cats = new Set(jobs.map((j) => j.category));
    return ["all", ...Array.from(cats)];
  }, []);

  // Filtered jobs list
  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      const matchesSearch = 
        job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.requirements.some((s) => s.toLowerCase().includes(searchTerm.toLowerCase()));

      const matchesCategory = categoryFilter === "all" || job.category === categoryFilter;

      let matchesExp = true;
      if (experienceFilter === "entry") {
        matchesExp = job.experience.toLowerCase().includes("0-2") || job.experience.toLowerCase().includes("no experience");
      } else if (experienceFilter === "mid") {
        matchesExp = job.experience.toLowerCase().includes("2-5") || job.experience.toLowerCase().includes("1-3") || job.experience.toLowerCase().includes("3+");
      } else if (experienceFilter === "senior") {
        matchesExp = job.experience.toLowerCase().includes("5+") || job.experience.toLowerCase().includes("senior") || job.experience.toLowerCase().includes("management");
      }

      return matchesSearch && matchesCategory && matchesExp;
    });
  }, [searchTerm, categoryFilter, experienceFilter]);

  // Current job for modal
  const selectedJob = useMemo(() => {
    return jobs.find((j) => j.id === applyingJobId) || null;
  }, [applyingJobId]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setFormData((prev) => ({ ...prev, [name]: checked }));
  };

  const handleSubmitApplication = (e: React.FormEvent) => {
    e.preventDefault();
    if (!applyingJobId || !selectedJob) return;

    setIsSubmitting(true);

    // Simulate small backend filing API delay
    setTimeout(() => {
      applyForJob({
        jobId: applyingJobId,
        jobTitle: selectedJob.title,
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        country: formData.nationality,
        experience: formData.experienceYears,
        resumeName: formData.resumeLink,
        coverLetter: formData.coverLetter,
      });

      setIsSubmitting(false);
      setSubmitSuccess(true);

      // Clear search query param after submitting
      setSearchParams({});
    }, 1200);
  };

  const resetForm = () => {
    setApplyingJobId(null);
    setSubmitSuccess(false);
    setFormData({
      fullName: "",
      email: "",
      phone: "",
      nationality: "",
      experienceYears: "0-2",
      resumeLink: "",
      coverLetter: "",
      gdprAccepted: false
    });
    setSearchParams({});
  };

  return (
    <div className="w-full pt-24 min-h-screen bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Page Header */}
        <SectionTitle
          title="Sponsor-Supported Career Pathways"
          tagline="Jobs Portal"
          subtitle="Apply directly to certified employers with active government hiring quotas and guaranteed work permit assistance."
          alignment="left"
        />

        {/* Filters Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-white border border-border p-6 mt-12 mb-8">
          
          {/* Search Box */}
          <div className="lg:col-span-5 relative">
            <span className="text-[10px] uppercase font-semibold text-muted tracking-wider block mb-2">Search title, city or skill</span>
            <div className="relative">
              <Search className="absolute left-3.5 top-3 w-4 h-4 text-muted" />
              <input 
                type="text"
                placeholder="e.g. Truck Driver, CNC, Poland..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 text-xs border border-border bg-surface text-primary focus:outline-none focus:border-secondary transition-all"
              />
            </div>
          </div>

          {/* Category Select */}
          <div className="lg:col-span-4">
            <span className="text-[10px] uppercase font-semibold text-muted tracking-wider block mb-2">Industrial Class</span>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="w-full px-3 py-2.5 text-xs border border-border bg-surface text-primary focus:outline-none focus:border-secondary capitalize transition-all"
            >
              <option value="all">Show All Sectors</option>
              {categories.filter((c) => c !== "all").map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Experience Select */}
          <div className="lg:col-span-3">
            <span className="text-[10px] uppercase font-semibold text-muted tracking-wider block mb-2">Experience Level</span>
            <select
              value={experienceFilter}
              onChange={(e) => setExperienceFilter(e.target.value)}
              className="w-full px-3 py-2.5 text-xs border border-border bg-surface text-primary focus:outline-none focus:border-secondary transition-all"
            >
              <option value="all">All Seniority</option>
              <option value="entry">Junior / Fresh (0-2 years)</option>
              <option value="mid">Mid Career (2-5 years)</option>
              <option value="senior">Senior Professional (5+ years)</option>
            </select>
          </div>

        </div>

        {/* Applied quick status indicator */}
        {applications.length > 0 && (
          <div className="flex items-center gap-3 p-4 bg-primary/5 border border-primary/20 text-primary mb-8 rounded-sm">
            <Info className="w-5 h-5 text-secondary shrink-0" />
            <span className="text-xs">
              You have submitted <strong className="font-semibold">{applications.length} active application(s)</strong>. Tracks can be monitored with our AI Visa assistant chatbot anytime.
            </span>
          </div>
        )}

        {/* Jobs List Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredJobs.map((job) => (
            <Card 
              key={job.id} 
              className="p-8 bg-white border border-border flex flex-col justify-between"
              hoverEffect={true}
            >
              <div>
                {/* Header Category Tag */}
                <div className="flex justify-between items-center mb-6">
                  <Badge variant="primary" size="sm" className="capitalize">
                    {job.category}
                  </Badge>
                  {job.visaSponsorship && (
                    <span className="text-[10px] font-semibold text-secondary bg-secondary/10 px-2 py-0.5 rounded-sm uppercase tracking-wider">
                      Sponsorship Provided
                    </span>
                  )}
                </div>

                {/* Job Title */}
                <h3 className="text-xl font-display font-bold text-primary group-hover:text-primary-hover mb-2 leading-tight">
                  {job.title}
                </h3>
                
                {/* Location */}
                <div className="flex items-center gap-1.5 text-xs text-muted mb-6">
                  <MapPin className="w-3.5 h-3.5 text-secondary shrink-0" />
                  <span className="truncate">{job.location}</span>
                </div>

                {/* Wage and Experience Grid */}
                <div className="grid grid-cols-2 gap-4 p-4 bg-surface rounded-sm border border-border/60 mb-6">
                  <div>
                    <span className="text-[10px] text-muted uppercase tracking-wider block mb-0.5">Average wage</span>
                    <span className="text-xs font-semibold text-primary font-mono">{job.salary}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-muted uppercase tracking-wider block mb-0.5">Required experience</span>
                    <span className="text-xs font-semibold text-primary truncate block">{job.experience}</span>
                  </div>
                </div>

                {/* In-demand Skills required */}
                <div className="mb-6">
                  <span className="text-[10px] text-muted uppercase tracking-wider block mb-2">Required Qualifications</span>
                  <div className="flex flex-wrap gap-1">
                    {job.requirements.slice(0, 3).map((skill, sIdx) => (
                      <span key={sIdx} className="text-[10px] px-2 py-0.5 bg-surface text-primary border border-border">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Perks Checklist */}
                <div className="mb-6 pt-4 border-t border-border/50">
                  <span className="text-[10px] text-muted uppercase tracking-wider block mb-2">Sovereign Perks</span>
                  <ul className="flex flex-col gap-2 text-xs text-muted font-light">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-secondary shrink-0" />
                      <span>Housing: <strong className="font-semibold text-primary">{job.accommodation}</strong></span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-secondary shrink-0" />
                      <span>Transit: <strong className="font-semibold text-primary">{job.transportation}</strong></span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Apply Action block */}
              <div className="pt-6 border-t border-border mt-2">
                <Button 
                  variant="primary" 
                  fullWidth={true}
                  onClick={() => setApplyingJobId(job.id)}
                >
                  Initiate Visa Application
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {/* Empty State */}
        {filteredJobs.length === 0 && (
          <div className="text-center py-20 bg-white border border-border mt-12">
            <Briefcase className="w-12 h-12 text-secondary mx-auto mb-4 animate-bounce" />
            <h3 className="text-lg font-display font-bold text-primary mb-2">No Openings Found</h3>
            <p className="text-xs text-muted max-w-sm mx-auto mb-6">
              We couldn't locate any active roles matching your filters. Try clearing inputs or resetting tags.
            </p>
            <Button 
              variant="primary" 
              onClick={() => {
                setSearchTerm("");
                setCategoryFilter("all");
                setExperienceFilter("all");
              }}
            >
              Reset Filters
            </Button>
          </div>
        )}

      </div>

      {/* Direct Application Form Modal overlay */}
      <AnimatePresence>
        {applyingJobId && selectedJob && (
          <div className="fixed inset-0 z-50 overflow-y-auto bg-primary/40 backdrop-blur-sm flex items-center justify-center p-4">
            {/* Modal Closer */}
            <div className="absolute inset-0" onClick={resetForm} />

            {/* Modal Body Container */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white border border-border shadow-2xl relative w-full max-w-xl p-8 rounded-sm z-10"
            >
              <button 
                onClick={resetForm}
                className="absolute top-6 right-6 p-1.5 rounded-sm bg-surface border border-border hover:bg-primary hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {/* SUCCESS MODAL STATE */}
              {submitSuccess ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-secondary/15 rounded-full flex items-center justify-center text-primary mx-auto mb-6">
                    <FileCheck2 className="w-8 h-8 text-secondary animate-pulse" />
                  </div>
                  <h3 className="text-2xl font-display font-bold text-primary mb-2">
                    Application Filed Securely
                  </h3>
                  <p className="text-xs text-muted max-w-md mx-auto leading-relaxed mb-8">
                    Your profile for <strong className="font-semibold text-primary">{selectedJob.title}</strong> has been logged in our master registry. Our processing officers will coordinate with the German/Polish legal desks and email you back in 48 hours.
                  </p>
                  <Button variant="primary" onClick={resetForm}>
                    Close Window
                  </Button>
                </div>
              ) : (
                /* FORM BODY */
                <form onSubmit={handleSubmitApplication}>
                  <div className="mb-6">
                    <span className="text-[10px] text-secondary font-semibold uppercase tracking-wider block mb-1">Direct Visa Filing</span>
                    <h2 className="text-2xl font-display font-bold text-primary leading-tight">
                      Applying for {selectedJob.title}
                    </h2>
                    <p className="text-xs text-muted font-light mt-1 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-secondary shrink-0" />
                      {selectedJob.location} • Sponsored Work Permit Path
                    </p>
                  </div>

                  {/* Form Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
                    <div>
                      <label className="text-[10px] uppercase font-semibold text-primary tracking-wider block mb-1.5">Full Name (per passport) *</label>
                      <input 
                        type="text" 
                        name="fullName"
                        required
                        value={formData.fullName}
                        onChange={handleInputChange}
                        placeholder="John Doe"
                        className="w-full px-3 py-2 text-xs border border-border bg-surface text-primary focus:outline-none focus:border-secondary transition-all"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase font-semibold text-primary tracking-wider block mb-1.5">Email Address *</label>
                      <input 
                        type="email" 
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="john@example.com"
                        className="w-full px-3 py-2 text-xs border border-border bg-surface text-primary focus:outline-none focus:border-secondary transition-all"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase font-semibold text-primary tracking-wider block mb-1.5">Contact Number (with country code) *</label>
                      <input 
                        type="tel" 
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="+91 98765 43210"
                        className="w-full px-3 py-2 text-xs border border-border bg-surface text-primary focus:outline-none focus:border-secondary transition-all"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase font-semibold text-primary tracking-wider block mb-1.5">Nationality (per passport) *</label>
                      <input 
                        type="text" 
                        name="nationality"
                        required
                        value={formData.nationality}
                        onChange={handleInputChange}
                        placeholder="e.g. Indian, Filipino"
                        className="w-full px-3 py-2 text-xs border border-border bg-surface text-primary focus:outline-none focus:border-secondary transition-all"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="text-[10px] uppercase font-semibold text-primary tracking-wider block mb-1.5">Link to Resume / CV Portfolio *</label>
                      <input 
                        type="url" 
                        name="resumeLink"
                        required
                        value={formData.resumeLink}
                        onChange={handleInputChange}
                        placeholder="e.g. Dropbox, Google Drive, or LinkedIn Link"
                        className="w-full px-3 py-2 text-xs border border-border bg-surface text-primary focus:outline-none focus:border-secondary transition-all"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="text-[10px] uppercase font-semibold text-primary tracking-wider block mb-1.5">Professional Summary & Visa History (Optional)</label>
                      <textarea 
                        name="coverLetter"
                        rows={3}
                        value={formData.coverLetter}
                        onChange={handleInputChange}
                        placeholder="Highlight your years in the sector, and whether you hold prior Schengen visas."
                        className="w-full px-3 py-2 text-xs border border-border bg-surface text-primary focus:outline-none focus:border-secondary resize-none transition-all"
                      />
                    </div>
                  </div>

                  {/* GDPR */}
                  <div className="flex items-start gap-2.5 mb-6">
                    <input 
                      type="checkbox" 
                      id="gdprAccepted"
                      name="gdprAccepted"
                      required
                      checked={formData.gdprAccepted}
                      onChange={handleCheckboxChange}
                      className="mt-0.5"
                    />
                    <label htmlFor="gdprAccepted" className="text-[10px] text-muted leading-relaxed">
                      I authorize Bridge Immigration officers to process my passport coordinates and share them with verified hiring companies in Europe under absolute confidentiality. *
                    </label>
                  </div>

                  {/* Submit Button */}
                  <div className="flex items-center justify-end gap-3 pt-4 border-t border-border">
                    <Button variant="outline" type="button" onClick={resetForm}>
                      Cancel
                    </Button>
                    <Button 
                      variant="primary" 
                      type="submit"
                      isLoading={isSubmitting}
                      icon={<Send className="w-4 h-4" />}
                    >
                      Submit File
                    </Button>
                  </div>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};
