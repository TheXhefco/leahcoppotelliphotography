"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, Send } from "lucide-react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { cn } from "@/lib/utils";

interface FormData {
  name: string;
  partnerName: string;
  email: string;
  eventDate: string;
  eventType: string;
  location: string;
  referral: string;
  story: string;
}

const initialForm: FormData = {
  name: "",
  partnerName: "",
  email: "",
  eventDate: "",
  eventType: "",
  location: "",
  referral: "",
  story: "",
};

function FloatingInput({
  id,
  label,
  type = "text",
  value,
  onChange,
  required = false,
  placeholder = " ",
}: {
  id: keyof FormData;
  label: string;
  type?: string;
  value: string;
  onChange: (id: keyof FormData, value: string) => void;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div className="relative group">
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(id, e.target.value)}
        placeholder={placeholder}
        required={required}
        className="peer w-full bg-transparent border-0 border-b border-line pt-6 pb-2 text-ink text-[15px] placeholder-transparent focus:outline-none focus:border-clay transition-colors duration-300"
        aria-label={label}
      />
      <label
        htmlFor={id}
        className="absolute left-0 top-2 label-caps text-[10px] text-ink-soft/60 peer-focus:text-clay peer-placeholder-shown:top-6 peer-placeholder-shown:text-sm peer-placeholder-shown:text-ink-soft/40 peer-placeholder-shown:font-normal peer-placeholder-shown:tracking-normal peer-placeholder-shown:normal-case transition-all duration-300 pointer-events-none"
      >
        {label}
        {required && (
          <span className="text-clay ml-0.5" aria-hidden="true">
            *
          </span>
        )}
      </label>
    </div>
  );
}

function FloatingSelect({
  id,
  label,
  value,
  onChange,
  options,
  required = false,
}: {
  id: keyof FormData;
  label: string;
  value: string;
  onChange: (id: keyof FormData, value: string) => void;
  options: { value: string; label: string }[];
  required?: boolean;
}) {
  return (
    <div className="relative group">
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(id, e.target.value)}
        required={required}
        className={cn(
          "peer w-full bg-transparent border-0 border-b border-line pt-6 pb-2 text-[15px] focus:outline-none focus:border-clay transition-colors duration-300 appearance-none",
          value ? "text-ink" : "text-ink-soft/40"
        )}
        aria-label={label}
      >
        <option value="" disabled>
          Select an option
        </option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      <label
        htmlFor={id}
        className="absolute left-0 top-2 label-caps text-[10px] text-ink-soft/60 peer-focus:text-clay transition-colors duration-300 pointer-events-none"
      >
        {label}
        {required && (
          <span className="text-clay ml-0.5" aria-hidden="true">
            *
          </span>
        )}
      </label>
    </div>
  );
}

export function ContactForm() {
  const [form, setForm] = useState<FormData>(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (id: keyof FormData, value: string) => {
    setForm((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1400));
    setSubmitted(true);
    setLoading(false);
  };

  const eventTypes = [
    { value: "wedding", label: "Wedding" },
    { value: "elopement", label: "Elopement / Micro-Wedding" },
    { value: "engagement", label: "Engagement Session" },
    { value: "proposal", label: "Surprise Proposal" },
    { value: "couple", label: "Couples / Anniversary Session" },
    { value: "portrait", label: "Portrait Session" },
    { value: "other", label: "Something else" },
  ];

  const referrals = [
    { value: "google", label: "Google Search" },
    { value: "instagram", label: "Instagram" },
    { value: "facebook", label: "Facebook" },
    { value: "pinterest", label: "Pinterest" },
    { value: "friend", label: "Friend or Family Referral" },
    { value: "vendor", label: "Venue or Vendor Referral" },
    { value: "catalyst", label: "Catalyst Wedding Co." },
    { value: "other", label: "Other" },
  ];

  return (
    <AnimatedSection>
      <AnimatePresence mode="wait">
        {submitted ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="py-20 text-center"
            role="status"
            aria-live="polite"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="w-16 h-16 rounded-full bg-clay/10 flex items-center justify-center mx-auto mb-6"
            >
              <CheckCircle size={32} className="text-clay" />
            </motion.div>
            <h2 className="font-display text-ink text-3xl mb-3">
              Message received!
            </h2>
            <p className="text-ink-soft text-base leading-relaxed max-w-md mx-auto mb-8">
              Thank you so much for reaching out. I&apos;ll be in touch within
              24–48 hours. I can&apos;t wait to hear more about your story.
            </p>
            <span className="font-accent text-clay text-2xl">
              — Leah
            </span>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={handleSubmit}
            className="space-y-8"
            aria-label="Contact inquiry form"
          >
            {/* Names */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <FloatingInput
                id="name"
                label="Your Name"
                value={form.name}
                onChange={handleChange}
                required
              />
              <FloatingInput
                id="partnerName"
                label="Partner's Name (if applicable)"
                value={form.partnerName}
                onChange={handleChange}
              />
            </div>

            {/* Email */}
            <FloatingInput
              id="email"
              label="Email Address"
              type="email"
              value={form.email}
              onChange={handleChange}
              required
            />

            {/* Event details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <FloatingInput
                id="eventDate"
                label="Event Date (or approximate)"
                type="text"
                placeholder=" "
                value={form.eventDate}
                onChange={handleChange}
              />
              <FloatingSelect
                id="eventType"
                label="Session Type"
                value={form.eventType}
                onChange={handleChange}
                options={eventTypes}
                required
              />
            </div>

            {/* Location */}
            <FloatingInput
              id="location"
              label="Location / Venue (if known)"
              value={form.location}
              onChange={handleChange}
            />

            {/* Referral */}
            <FloatingSelect
              id="referral"
              label="How did you hear about me?"
              value={form.referral}
              onChange={handleChange}
              options={referrals}
            />

            {/* Story textarea */}
            <div className="relative group">
              <textarea
                id="story"
                value={form.story}
                onChange={(e) => handleChange("story", e.target.value)}
                rows={5}
                placeholder=" "
                required
                className="peer w-full bg-transparent border-0 border-b border-line pt-6 pb-2 text-ink text-[15px] placeholder-transparent focus:outline-none focus:border-clay transition-colors duration-300 resize-none"
                aria-label="Tell me your story"
              />
              <label
                htmlFor="story"
                className="absolute left-0 top-2 label-caps text-[10px] text-ink-soft/60 peer-focus:text-clay peer-placeholder-shown:top-6 peer-placeholder-shown:text-sm peer-placeholder-shown:text-ink-soft/40 peer-placeholder-shown:font-normal peer-placeholder-shown:tracking-normal peer-placeholder-shown:normal-case transition-all duration-300 pointer-events-none"
              >
                Tell me your story
                <span className="text-clay ml-0.5" aria-hidden="true">
                  *
                </span>
              </label>
            </div>

            {/* Submit */}
            <div className="pt-4">
              <button
                type="submit"
                disabled={loading}
                className="flex items-center gap-3 label-caps px-8 py-4 bg-clay text-canvas rounded-[var(--radius-btn)] hover:bg-clay-dark hover:-translate-y-px hover:shadow-lg transition-all duration-300 disabled:opacity-70 disabled:pointer-events-none"
              >
                {loading ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="w-4 h-4 border-2 border-canvas/30 border-t-canvas rounded-full"
                    />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send size={14} />
                    Send Inquiry
                  </>
                )}
              </button>
              <p className="text-ink-soft/50 text-xs mt-4">
                I respond to all inquiries within 24–48 hours.
              </p>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </AnimatedSection>
  );
}
