import React from "react";
import { motion } from "motion/react";

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  tagline?: string;
  alignment?: "left" | "center" | "right";
  className?: string;
}

export const SectionTitle: React.FC<SectionTitleProps> = ({
  title,
  subtitle,
  tagline,
  alignment = "center",
  className = "",
}) => {
  const alignStyles = {
    left: "text-left items-start",
    center: "text-center items-center mx-auto",
    right: "text-right items-end ml-auto"
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
      className={`flex flex-col max-w-3xl mb-12 ${alignStyles[alignment]} ${className}`}
    >
      {tagline && (
        <span className="text-secondary font-display font-semibold tracking-[0.25em] text-xs uppercase mb-3">
          {tagline}
        </span>
      )}
      <h2 className="text-3xl md:text-4xl font-display font-bold tracking-tight text-primary leading-tight">
        {title}
      </h2>
      {alignment === "center" && (
        <div className="w-16 h-0.5 bg-secondary mt-4 mb-2"></div>
      )}
      {subtitle && (
        <p className="text-muted text-base md:text-lg font-light mt-3 leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};
