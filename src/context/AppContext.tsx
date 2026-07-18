import React, { createContext, useContext, useState, useEffect } from "react";
import { Country, Job } from "../types";

export interface ConsultationBooking {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  preferredCountry: string;
  serviceOfInterest: string;
  message?: string;
  date: string;
  status: "Scheduled" | "Completed" | "Cancelled";
}

export interface JobApplication {
  id: string;
  jobId: string;
  jobTitle: string;
  fullName: string;
  email: string;
  phone: string;
  country: string;
  experience: string;
  resumeName: string;
  coverLetter?: string;
  date: string;
  status: "Pending" | "Reviewing" | "Interview Scheduled" | "Approved";
}

interface AppContextType {
  savedCountryIds: string[];
  toggleSaveCountry: (countryId: string) => void;
  isCountrySaved: (countryId: string) => boolean;
  
  bookings: ConsultationBooking[];
  addBooking: (booking: Omit<ConsultationBooking, "id" | "date" | "status">) => void;
  
  applications: JobApplication[];
  applyForJob: (application: Omit<JobApplication, "id" | "date" | "status">) => void;
  hasAppliedForJob: (jobId: string) => boolean;

  // AI chat logs
  chatHistory: { role: "user" | "model"; text: string }[];
  addChatMessage: (role: "user" | "model", text: string) => void;
  clearChatHistory: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Persistence using localStorage
  const [savedCountryIds, setSavedCountryIds] = useState<string[]>(() => {
    const local = localStorage.getItem("bridge_saved_countries");
    return local ? JSON.parse(local) : [];
  });

  const [bookings, setBookings] = useState<ConsultationBooking[]>(() => {
    const local = localStorage.getItem("bridge_bookings");
    return local ? JSON.parse(local) : [];
  });

  const [applications, setApplications] = useState<JobApplication[]>(() => {
    const local = localStorage.getItem("bridge_applications");
    return local ? JSON.parse(local) : [];
  });

  const [chatHistory, setChatHistory] = useState<{ role: "user" | "model"; text: string }[]>(() => {
    const local = localStorage.getItem("bridge_chat_history");
    return local ? JSON.parse(local) : [
      {
        role: "model",
        text: "Greetings! I am the Bridge Immigration AI Visa Consultant. How can I assist you with your European relocation, Schengen work permits, or residency plans today?"
      }
    ];
  });

  useEffect(() => {
    localStorage.setItem("bridge_saved_countries", JSON.stringify(savedCountryIds));
  }, [savedCountryIds]);

  useEffect(() => {
    localStorage.setItem("bridge_bookings", JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem("bridge_applications", JSON.stringify(applications));
  }, [applications]);

  useEffect(() => {
    localStorage.setItem("bridge_chat_history", JSON.stringify(chatHistory));
  }, [chatHistory]);

  const toggleSaveCountry = (countryId: string) => {
    setSavedCountryIds((prev) =>
      prev.includes(countryId)
        ? prev.filter((id) => id !== countryId)
        : [...prev, countryId]
    );
  };

  const isCountrySaved = (countryId: string) => savedCountryIds.includes(countryId);

  const addBooking = (booking: Omit<ConsultationBooking, "id" | "date" | "status">) => {
    const newBooking: ConsultationBooking = {
      ...booking,
      id: "book-" + Math.random().toString(36).substr(2, 9),
      date: new Date().toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      }),
      status: "Scheduled",
    };
    setBookings((prev) => [newBooking, ...prev]);
  };

  const applyForJob = (application: Omit<JobApplication, "id" | "date" | "status">) => {
    const newApplication: JobApplication = {
      ...application,
      id: "app-" + Math.random().toString(36).substr(2, 9),
      date: new Date().toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      }),
      status: "Pending",
    };
    setApplications((prev) => [newApplication, ...prev]);
  };

  const hasAppliedForJob = (jobId: string) => applications.some((app) => app.jobId === jobId);

  const addChatMessage = (role: "user" | "model", text: string) => {
    setChatHistory((prev) => [...prev, { role, text }]);
  };

  const clearChatHistory = () => {
    setChatHistory([
      {
        role: "model",
        text: "Greetings! I am the Bridge Immigration AI Visa Consultant. How can I assist you with your European relocation, Schengen work permits, or residency plans today?"
      }
    ]);
  };

  return (
    <AppContext.Provider
      value={{
        savedCountryIds,
        toggleSaveCountry,
        isCountrySaved,
        bookings,
        addBooking,
        applications,
        applyForJob,
        hasAppliedForJob,
        chatHistory,
        addChatMessage,
        clearChatHistory,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
};
