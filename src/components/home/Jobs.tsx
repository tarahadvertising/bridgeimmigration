import React from "react";
import { Link } from "react-router-dom";
import { Briefcase, ArrowRight, CheckCircle2, MapPin, DollarSign, Clock } from "lucide-react";
import { SectionTitle } from "../ui/SectionTitle";
import { Card } from "../ui/Card";
import { Button } from "../ui/Button";
import { Badge } from "../ui/Badge";
import { jobs } from "../../data/jobs";

export const Jobs: React.FC = () => {
  // Pull 3 major jobs for home page
  const featuredJobs = jobs.slice(0, 3);

  return (
    <section className="py-20 bg-surface border-t border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-16">
          <SectionTitle
            title="Premium Sponsored Job Openings in Europe"
            tagline="Active Vacancies"
            subtitle="Explore high-wage, contract-vetted positions with fully guaranteed work permit sponsorship."
            alignment="left"
            className="mb-0"
          />
          <Link to="/jobs" className="mt-4 md:mt-0">
            <Button variant="outline" icon={<ArrowRight className="w-4 h-4" />}>
              Browse Full Job Board
            </Button>
          </Link>
        </div>

        {/* Jobs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredJobs.map((job) => (
            <Card 
              key={job.id} 
              className="p-8 bg-white border border-border flex flex-col justify-between"
              hoverEffect={true}
            >
              <div>
                {/* Badge Category and Sponsorship */}
                <div className="flex justify-between items-center mb-6">
                  <Badge variant="primary" size="sm">
                    {job.category}
                  </Badge>
                  {job.visaSponsorship && (
                    <span className="text-[10px] font-semibold text-secondary uppercase bg-secondary/10 px-2 py-0.5 rounded-sm">
                      Sponsorship Included
                    </span>
                  )}
                </div>

                {/* Job Title and Location */}
                <h3 className="text-xl font-display font-bold text-primary group-hover:text-secondary mb-2 line-clamp-1">
                  {job.title}
                </h3>
                <div className="flex items-center gap-1.5 text-xs text-muted mb-6">
                  <MapPin className="w-3.5 h-3.5 text-secondary shrink-0" />
                  <span className="truncate">{job.location}</span>
                </div>

                {/* Key stats cards */}
                <div className="grid grid-cols-2 gap-3 bg-surface p-4 rounded-sm border border-border/60 mb-6">
                  <div>
                    <span className="text-[10px] text-muted uppercase tracking-wider block">Salary Range</span>
                    <span className="text-xs font-semibold text-primary font-mono">{job.salary}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-muted uppercase tracking-wider block">Experience</span>
                    <span className="text-xs font-semibold text-primary truncate block">{job.experience}</span>
                  </div>
                </div>

                {/* Core Benefits Bullets */}
                <p className="text-[10px] uppercase font-bold text-primary tracking-wider mb-3">Key Provisions:</p>
                <ul className="flex flex-col gap-2 mb-6 text-xs text-muted font-light">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-secondary shrink-0" />
                    <span>Accommodation: <strong className="font-semibold text-primary">{job.accommodation.split(" ")[0]}</strong></span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-secondary shrink-0" />
                    <span>Transit: <strong className="font-semibold text-primary">Employer Provided</strong></span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-secondary shrink-0" />
                    <span>Insurance: <strong className="font-semibold text-primary">State Covered</strong></span>
                  </li>
                </ul>
              </div>

              {/* Action Button */}
              <div className="pt-6 border-t border-border">
                <Link to={`/jobs?apply=${job.id}`}>
                  <Button variant="primary" fullWidth={true}>
                    Apply For Visa & Job
                  </Button>
                </Link>
              </div>
            </Card>
          ))}
        </div>

      </div>
    </section>
  );
};
