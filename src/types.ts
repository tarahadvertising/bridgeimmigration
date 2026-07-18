export interface Country {
  id: string;
  name: string;
  code: string;
  flag: string;
  image: string;
  popularJobs: string[];
  avgSalary: string;
  workPermitInfo: string;
  processingTime: string;
  description: string;
  capital: string;
  language: string;
  visaType: string;
}

export interface Service {
  id: string;
  name: string;
  description: string;
  details: string[];
  icon: string;
  processTime: string;
  requirements: string[];
}

export interface Job {
  id: string;
  title: string;
  category: string;
  location: string;
  salary: string;
  experience: string;
  accommodation: string;
  transportation: string;
  insurance: string;
  visaSponsorship: boolean;
  description: string;
  benefits: string[];
  requirements: string[];
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface Testimonial {
  id: string;
  name: string;
  country: string;
  role: string;
  comment: string;
  rating: number;
  date: string;
  avatar: string;
}
