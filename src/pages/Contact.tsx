import React, { useState, useEffect, useRef } from "react";
import { useSearchParams } from "react-router-dom";
import {
  Send,
  Sparkles,
  Compass,
  MapPin,
  Mail,
  Phone,
  Clock,
  CheckCircle,
  AlertCircle,
  Calendar,
  User,
  Info,
  ChevronRight,
  MessageSquare,
} from "lucide-react";
import { SectionTitle } from "../components/ui/SectionTitle";
import { Card } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { useApp } from "../context/AppContext";

export const Contact: React.FC = () => {
  const [searchParams] = useSearchParams();
  const { addBooking, bookings } = useApp();

  // Consultation query parameters
  const initialCountry = searchParams.get("country") || "";
  const initialService = searchParams.get("service") || "";

  // Booking Consultation Form State
  const [bookingForm, setBookingForm] = useState({
    name: "",
    email: "",
    phone: "",
    program: initialService || "Schengen Work Permit",
    targetCountry: initialCountry || "Germany",
    date: "",
    timeSlot: "10:00 AM - 10:30 AM",
    description: "",
  });
  const [isBookingSubmitting, setIsBookingSubmitting] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);

  // AI Chat Assistant States
  const [chatMessages, setChatMessages] = useState<
    Array<{ role: "user" | "model"; text: string }>
  >([
    {
      role: "model",
      text: "Greetings! I am the Bridge Immigration AI Visa Counselor. I am fully programmed on the official Schengen Code, Golden Visa capital guidelines, regional in-demand skills indices, and single work-permit workflows.\n\nAsk me anything regarding processing speeds, required documents, or job sponsorship availability in Poland, Germany, Austria, and more.",
    },
  ]);
  const [userQuery, setUserQuery] = useState("");
  const [isAiResponding, setIsAiResponding] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);

  const chatEndRef = useRef<HTMLDivElement>(null);

  // Scroll chat to bottom when new messages arrive
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages, isAiResponding]);

  // Sync form with query parameters if they change
  useEffect(() => {
    const country = searchParams.get("country");
    const service = searchParams.get("service");
    if (country)
      setBookingForm((prev) => ({ ...prev, targetCountry: country }));
    if (service) setBookingForm((prev) => ({ ...prev, program: service }));
  }, [searchParams]);

  // Handle Consultation form submissions
  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsBookingSubmitting(true);

    // Simulate database filing delay
    setTimeout(() => {
      addBooking({
        fullName: bookingForm.name,
        email: bookingForm.email,
        phone: bookingForm.phone,
        preferredCountry: bookingForm.targetCountry,
        serviceOfInterest: bookingForm.program,
        message: bookingForm.description,
      });

      setIsBookingSubmitting(false);
      setBookingSuccess(true);
    }, 1200);
  };

  const resetBookingForm = () => {
    setBookingSuccess(false);
    setBookingForm({
      name: "",
      email: "",
      phone: "",
      program: "Schengen Work Permit",
      targetCountry: "Germany",
      date: "",
      timeSlot: "10:00 AM - 10:30 AM",
      description: "",
    });
  };

  // Handle AI Chat submission (sends message to Express server API proxy)
  const handleSendChat = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userQuery.trim() || isAiResponding) return;

    const messageToSend = userQuery;
    setUserQuery("");
    setAiError(null);

    // Append user message immediately
    const updatedMessages = [
      ...chatMessages,
      { role: "user" as const, text: messageToSend },
    ];
    setChatMessages(updatedMessages);
    setIsAiResponding(true);

    try {
      // Map existing chat logs to history format for context, excluding the first model intro message
      const historyToSend = chatMessages.slice(1).map((msg) => ({
        role: msg.role,
        text: msg.text,
      }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: messageToSend,
          history: historyToSend,
        }),
      });

      if (!res.ok) {
        throw new Error(
          "We had an issue parsing your file credentials. Please retry.",
        );
      }

      const data = await res.json();
      setChatMessages((prev) => [...prev, { role: "model", text: data.text }]);
    } catch (err: any) {
      console.error(err);
      setAiError(
        "We encountered a latency issue connecting to our central AI model. Please try again or book a call.",
      );
    } finally {
      setIsAiResponding(false);
    }
  };

  return (
    <div className="w-full pt-24 min-h-screen bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Page Title */}
        <SectionTitle
          title="Direct Representation & Consultations"
          tagline="Contact Us"
          subtitle="File eligibility dossiers, schedule formal consultations with senior officers, or converse with our AI Visa Counselor 24/7."
          alignment="left"
        />

        {/* Contact Coordinates & Booking Form Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-12">
          {/* Left Column: Booking System Consultation Form */}
          <div className="lg:col-span-6 bg-white border border-border p-8 rounded-sm shadow-sm">
            {bookingSuccess ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-secondary/15 rounded-full flex items-center justify-center text-primary mx-auto mb-6">
                  <CheckCircle className="w-8 h-8 text-secondary animate-pulse" />
                </div>
                <h3 className="text-2xl font-display font-bold text-primary mb-2">
                  Consultation Confirmed
                </h3>
                <p className="text-xs text-muted max-w-md mx-auto leading-relaxed mb-8">
                  Your strategic consultation for{" "}
                  <strong className="font-semibold text-primary">
                    {bookingForm.program}
                  </strong>{" "}
                  ({bookingForm.targetCountry}) is scheduled on{" "}
                  <strong className="font-semibold">{bookingForm.date}</strong>{" "}
                  at{" "}
                  <strong className="font-semibold">
                    {bookingForm.timeSlot}
                  </strong>
                  . Check your inbox for video coordinates.
                </p>
                <Button variant="primary" onClick={resetBookingForm}>
                  Schedule Another Consultation
                </Button>
              </div>
            ) : (
              <form
                onSubmit={handleBookingSubmit}
                className="flex flex-col gap-6"
              >
                <div>
                  <span className="text-[10px] text-secondary font-semibold uppercase tracking-wider block mb-1">
                    Direct Calendar Booking
                  </span>
                  <h3 className="text-xl font-display font-bold text-primary">
                    Book Your Strategic Relocation Audit
                  </h3>
                  <p className="text-xs text-muted font-light mt-1">
                    Free 15-minute eligibility points-tally with our senior
                    European filings desks.
                  </p>
                </div>

                {/* Form fields */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="text-[10px] uppercase font-semibold text-primary tracking-wider block mb-1.5">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Jane Doe"
                      value={bookingForm.name}
                      onChange={(e) =>
                        setBookingForm({ ...bookingForm, name: e.target.value })
                      }
                      className="w-full px-3 py-2 text-xs border border-border bg-surface text-primary focus:outline-none focus:border-secondary transition-all"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] uppercase font-semibold text-primary tracking-wider block mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="jane@example.com"
                      value={bookingForm.email}
                      onChange={(e) =>
                        setBookingForm({
                          ...bookingForm,
                          email: e.target.value,
                        })
                      }
                      className="w-full px-3 py-2 text-xs border border-border bg-surface text-primary focus:outline-none focus:border-secondary transition-all"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] uppercase font-semibold text-primary tracking-wider block mb-1.5">
                      Contact Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      value={bookingForm.phone}
                      onChange={(e) =>
                        setBookingForm({
                          ...bookingForm,
                          phone: e.target.value,
                        })
                      }
                      className="w-full px-3 py-2 text-xs border border-border bg-surface text-primary focus:outline-none focus:border-secondary transition-all"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] uppercase font-semibold text-primary tracking-wider block mb-1.5">
                      Target Schengen Country
                    </label>
                    <select
                      value={bookingForm.targetCountry}
                      onChange={(e) =>
                        setBookingForm({
                          ...bookingForm,
                          targetCountry: e.target.value,
                        })
                      }
                      className="w-full px-3 py-2 text-xs border border-border bg-surface text-primary focus:outline-none focus:border-secondary transition-all"
                    >
                      <option value="Germany">Germany</option>
                      <option value="Poland">Poland</option>
                      <option value="Netherlands">Netherlands</option>
                      <option value="Austria">Austria</option>
                      <option value="Croatia">Croatia</option>
                      <option value="France">France</option>
                      <option value="Spain">Spain</option>
                    </select>
                  </div>
                  <div className="md:col-span-2">
                    <label className="text-[10px] uppercase font-semibold text-primary tracking-wider block mb-1.5">
                      Relocation Pathway / Program
                    </label>
                    <select
                      value={bookingForm.program}
                      onChange={(e) =>
                        setBookingForm({
                          ...bookingForm,
                          program: e.target.value,
                        })
                      }
                      className="w-full px-3 py-2 text-xs border border-border bg-surface text-primary focus:outline-none focus:border-secondary transition-all"
                    >
                      <option value="Schengen Work Permit">
                        Schengen Work Permit / Single Permit
                      </option>
                      <option value="Residency Relocation">
                        Residency & Housing Relocation
                      </option>
                      <option value="Business Relocation">
                        Business Incorporation & Executive Visa
                      </option>
                      <option value="Student Visa admission">
                        Student Visa Placements
                      </option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[10px] uppercase font-semibold text-primary tracking-wider block mb-1.5">
                      Preferred Date *
                    </label>
                    <input
                      type="date"
                      required
                      value={bookingForm.date}
                      onChange={(e) =>
                        setBookingForm({ ...bookingForm, date: e.target.value })
                      }
                      className="w-full px-3 py-2 text-xs border border-border bg-surface text-primary focus:outline-none focus:border-secondary transition-all"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] uppercase font-semibold text-primary tracking-wider block mb-1.5">
                      Preferred Time Slot *
                    </label>
                    <select
                      value={bookingForm.timeSlot}
                      onChange={(e) =>
                        setBookingForm({
                          ...bookingForm,
                          timeSlot: e.target.value,
                        })
                      }
                      className="w-full px-3 py-2 text-xs border border-border bg-surface text-primary focus:outline-none focus:border-secondary transition-all"
                    >
                      <option value="10:00 AM - 10:30 AM">
                        10:00 AM - 10:30 AM CET
                      </option>
                      <option value="11:30 AM - 12:00 PM">
                        11:30 AM - 12:00 PM CET
                      </option>
                      <option value="02:00 PM - 02:30 PM">
                        02:00 PM - 02:30 PM CET
                      </option>
                      <option value="04:30 PM - 05:00 PM">
                        04:30 PM - 05:00 PM CET
                      </option>
                    </select>
                  </div>
                  <div className="md:col-span-2">
                    <label className="text-[10px] uppercase font-semibold text-primary tracking-wider block mb-1.5">
                      Describe your profile & qualifications
                    </label>
                    <textarea
                      rows={3}
                      placeholder="e.g. 5 Years Senior Heavy Truck Driver, holding European Class CE license."
                      value={bookingForm.description}
                      onChange={(e) =>
                        setBookingForm({
                          ...bookingForm,
                          description: e.target.value,
                        })
                      }
                      className="w-full px-3 py-2 text-xs border border-border bg-surface text-primary focus:outline-none focus:border-secondary resize-none transition-all"
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-border flex justify-end">
                  <Button
                    variant="primary"
                    type="submit"
                    isLoading={isBookingSubmitting}
                    icon={<Calendar className="w-4 h-4" />}
                  >
                    Confirm Strategic Audit
                  </Button>
                </div>
              </form>
            )}
          </div>

          {/* Right Column: Contact Details & Gemini AI Counselor Chatbot */}
          <div className="lg:col-span-6 flex flex-col gap-8">
            {/* Quick Contacts Panel */}
            <div className="bg-white border border-border p-6 rounded-sm grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-sm bg-primary/5 flex items-center justify-center shrink-0 border border-primary/10">
                  <MapPin className="w-5 h-5 text-secondary" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-primary text-sm">
                    German Desk
                  </h4>
                  <p className="text-[11px] text-muted font-light mt-1">
                    Kurfürstendamm 194, 10707 Berlin, Germany
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-sm bg-primary/5 flex items-center justify-center shrink-0 border border-primary/10">
                  <MapPin className="w-5 h-5 text-secondary" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-primary text-sm">
                    Polish Head Office
                  </h4>
                  <p className="text-[11px] text-muted font-light mt-1">
                    Aleje Jerozolimskie 56C, 00-803 Warsaw, Poland
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-sm bg-primary/5 flex items-center justify-center shrink-0 border border-primary/10">
                  <Mail className="w-5 h-5 text-secondary" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-primary text-sm">
                    Official Inquiries
                  </h4>
                  <p className="text-[11px] text-muted font-light mt-1">
                    filings@bridgeimmigration.com
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-sm bg-primary/5 flex items-center justify-center shrink-0 border border-primary/10">
                  <Phone className="w-5 h-5 text-secondary" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-primary text-sm">
                    24/7 Telephone Desk
                  </h4>
                  <p className="text-[11px] text-muted font-light mt-1">
                    +48 22 590 1200 • Warsaw
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
