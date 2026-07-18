import React from "react";
import { Star, Quote, ShieldCheck } from "lucide-react";
import { SectionTitle } from "../ui/SectionTitle";
import { Card } from "../ui/Card";
import { testimonials } from "../../data/testimonials";

export const Testimonials: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionTitle
          title="What Our Resettled Clients Say"
          tagline="Global Testimonials"
          subtitle="Discover real relocation stories from professionals who successfully built their careers and lives in Europe."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
          {testimonials.map((testimonial) => (
            <Card 
              key={testimonial.id}
              className="p-8 bg-surface border border-border/80 flex flex-col justify-between relative"
              hoverEffect={true}
            >
              {/* Giant decorative quotation mark */}
              <Quote className="absolute top-6 right-8 w-12 h-12 text-primary/5 pointer-events-none" />

              <div>
                {/* Rating Stars */}
                <div className="flex items-center gap-1 mb-5">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-secondary text-secondary" />
                  ))}
                </div>

                <p className="text-xs text-muted font-light leading-relaxed italic mb-6">
                  "{testimonial.comment}"
                </p>
              </div>

              {/* Author Coordinates */}
              <div className="flex items-center gap-4 pt-5 border-t border-border">
                <img 
                  src={testimonial.avatar} 
                  alt={testimonial.name} 
                  className="w-10 h-10 rounded-full object-cover shrink-0 bg-primary/15 border border-secondary"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-display font-bold text-primary text-sm leading-tight">
                    {testimonial.name}
                  </h4>
                  <p className="text-[10px] text-muted font-medium mt-0.5 uppercase tracking-wider flex items-center gap-1">
                    <span>Relocated to {testimonial.country}</span>
                    <ShieldCheck className="w-3.5 h-3.5 text-secondary" />
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>

      </div>
    </section>
  );
};
