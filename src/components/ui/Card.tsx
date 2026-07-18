import React from "react";
import { motion } from "motion/react";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  hoverEffect?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = "",
  onClick,
  hoverEffect = true,
}) => {
  const baseStyles = "bg-white border border-border rounded-sm overflow-hidden transition-all duration-300";
  const hoverStyles = hoverEffect && onClick 
    ? "cursor-pointer hover:shadow-lg hover:border-primary/20 hover:-translate-y-1" 
    : hoverEffect 
      ? "hover:shadow-md hover:border-primary/10" 
      : "";

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5 }}
      onClick={onClick}
      className={`${baseStyles} ${hoverStyles} ${className}`}
    >
      {children}
    </motion.div>
  );
};
