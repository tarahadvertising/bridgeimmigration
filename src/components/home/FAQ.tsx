import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDown, ChevronUp, HelpCircle, ArrowRight } from "lucide-react";
import { SectionTitle } from "../ui/SectionTitle";
import { Card } from "../ui/Card";
import { Button } from "../ui/Button";
import { faq } from "../../data/faq";

export const FAQ: React.FC = () => {
  // Take first 4 items for homepage preview
  const featuredFaq = faq.slice(0, 4);
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleAccordion = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="py-20 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-16">
          <SectionTitle
            title="Common Questions Answered by Experts"
            tagline="Frequently Asked Questions"
            subtitle="Get instant clarity on work permits, processing guidelines, and settlement details."
            alignment="left"
            className="mb-0"
          />
          <Link to="/faq" className="mt-4 md:mt-0">
            <Button variant="outline" icon={<ArrowRight className="w-4 h-4" />}>
              View Full FAQ Directory
            </Button>
          </Link>
        </div>

        {/* Accordion Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
          {featuredFaq.map((item) => {
            const isOpen = openId === item.id;
            return (
              <Card 
                key={item.id}
                className="bg-white border border-border flex flex-col cursor-pointer hover:border-primary/20"
                hoverEffect={false}
                onClick={() => toggleAccordion(item.id)}
              >
                <div className="p-6">
                  {/* Question Header */}
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3 text-primary">
                      <HelpCircle className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                      <h3 className="font-display font-semibold text-base text-primary leading-tight">
                        {item.question}
                      </h3>
                    </div>
                    <div className="shrink-0 p-1 bg-surface border border-border rounded-sm text-primary">
                      {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </div>
                  </div>

                  {/* Expandable answer */}
                  {isOpen && (
                    <div className="mt-4 pt-4 border-t border-border text-xs text-muted leading-relaxed font-light">
                      {item.answer}
                    </div>
                  )}
                </div>
              </Card>
            );
          })}
        </div>

      </div>
    </section>
  );
};
