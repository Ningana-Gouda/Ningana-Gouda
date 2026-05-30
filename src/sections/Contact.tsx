import React, { useState } from 'react';
import { SectionWrapper } from '../components/SectionWrapper';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMail, FiPhone, FiMapPin, FiGithub, FiLinkedin, FiSend, FiCheckCircle } from 'react-icons/fi';

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validateField = (name: string, value: string): string => {
    switch (name) {
      case 'name':
        if (!value.trim()) return 'Name is required';
        if (value.trim().length < 2) return 'Name must be at least 2 characters';
        return '';
      case 'email':
        if (!value.trim()) return 'Email is required';
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) return 'Please enter a valid email address';
        return '';
      case 'subject':
        if (!value.trim()) return 'Subject is required';
        if (value.trim().length < 3) return 'Subject must be at least 3 characters';
        return '';
      case 'message':
        if (!value.trim()) return 'Message is required';
        if (value.trim().length < 10) return 'Message must be at least 10 characters';
        return '';
      default:
        return '';
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Clear errors as user types
    const fieldError = validateField(name, value);
    setErrors((prev) => ({ ...prev, [name]: fieldError }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validate all fields
    const newErrors: FormErrors = {};
    Object.keys(formData).forEach((key) => {
      const error = validateField(key, formData[key as keyof FormData]);
      if (error) {
        newErrors[key as keyof FormErrors] = error;
      }
    });

    setErrors(newErrors);

    // If no errors, proceed
    if (Object.keys(newErrors).every((key) => !newErrors[key as keyof FormErrors])) {
      setIsSubmitting(true);

      // Simulate API submission
      setTimeout(() => {
        setIsSubmitting(false);
        setIsSubmitted(true);
        setFormData({ name: '', email: '', subject: '', message: '' });
      }, 1500);
    }
  };

  return (
    <SectionWrapper id="contact" className="bg-white dark:bg-[#030014]">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white mb-4">
          Contact Me
        </h2>
        <div className="w-16 h-1 bg-gradient-to-r from-brand-blue to-brand-purple mx-auto rounded-full" />
        <p className="mt-4 text-gray-600 dark:text-zinc-400 text-lg">
          Let's connect! Feel free to drop a message or reach out on socials.
        </p>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
        {/* Left Column: Contact details & Socials */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-8 p-6 sm:p-8 rounded-3xl border border-gray-200 dark:border-zinc-800/80 bg-gray-50/20 dark:bg-brand-dark-card/25 backdrop-blur-sm">
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-gray-800 dark:text-zinc-150">
              Get in Touch
            </h3>
            <p className="text-sm text-gray-650 dark:text-zinc-400 leading-relaxed">
              I am open to discuss internship opportunities, full-time engineering roles, freelance contracts, or technical collaboration. Drop a line and I will reply as soon as possible.
            </p>

            <div className="space-y-4 pt-4">
              <div className="flex items-center space-x-4 group">
                <div className="p-3.5 rounded-xl bg-white dark:bg-zinc-850 shadow-sm border border-gray-150 dark:border-zinc-750 text-brand-purple dark:text-brand-blue group-hover:scale-105 transition-transform duration-250">
                  <FiMail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs text-gray-400 dark:text-zinc-500 uppercase font-semibold">Email</span>
                  <a href="mailto:ninganagoudafbharamagoudar@gmail.com" className="block text-sm sm:text-base font-semibold text-gray-700 dark:text-zinc-300 hover:text-brand-purple dark:hover:text-brand-blue transition-colors">
                    ninganagoudafbharamagoudar@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center space-x-4 group">
                <div className="p-3.5 rounded-xl bg-white dark:bg-zinc-850 shadow-sm border border-gray-150 dark:border-zinc-750 text-brand-purple dark:text-brand-blue group-hover:scale-105 transition-transform duration-250">
                  <FiPhone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs text-gray-400 dark:text-zinc-500 uppercase font-semibold">Phone</span>
                  <a href="tel:+916366150525" className="block text-sm sm:text-base font-semibold text-gray-700 dark:text-zinc-300 hover:text-brand-purple dark:hover:text-brand-blue transition-colors">
                    +91 63661 50525
                  </a>
                </div>
              </div>

              <div className="flex items-center space-x-4 group">
                <div className="p-3.5 rounded-xl bg-white dark:bg-zinc-850 shadow-sm border border-gray-150 dark:border-zinc-750 text-brand-purple dark:text-brand-blue group-hover:scale-105 transition-transform duration-250">
                  <FiMapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs text-gray-400 dark:text-zinc-500 uppercase font-semibold">Location</span>
                  <span className="block text-sm sm:text-base font-semibold text-gray-700 dark:text-zinc-300">
                    Arekurahatti, Navalgund, Dharwad, India
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div className="border-t border-gray-200/60 dark:border-zinc-800/80 pt-6">
            <h4 className="text-sm font-bold text-gray-750 dark:text-zinc-400 mb-4">Connect on Social Media</h4>
            <div className="flex items-center space-x-4">
              <a
                href="https://github.com/Ningana-Gouda"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 rounded-xl border border-gray-250 dark:border-zinc-800 text-gray-600 dark:text-zinc-450 hover:text-brand-purple dark:hover:text-brand-blue hover:border-brand-purple/40 dark:hover:border-brand-blue/40 bg-white dark:bg-zinc-900/60 hover:-translate-y-1 transition-all duration-300 shadow-sm"
                aria-label="GitHub"
              >
                <FiGithub className="w-5 h-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/ninganagouda-f-bharamagoudar-67229325a/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 rounded-xl border border-gray-250 dark:border-zinc-800 text-gray-600 dark:text-zinc-450 hover:text-brand-purple dark:hover:text-brand-blue hover:border-brand-purple/40 dark:hover:border-brand-blue/40 bg-white dark:bg-zinc-900/60 hover:-translate-y-1 transition-all duration-300 shadow-sm"
                aria-label="LinkedIn"
              >
                <FiLinkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Contact form / Success animation */}
        <div className="lg:col-span-7 flex flex-col justify-center p-6 sm:p-8 rounded-3xl border border-gray-200 dark:border-zinc-800/80 bg-white dark:bg-brand-dark-card/10 shadow-sm">
          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              <motion.form
                key="contact-form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="space-y-5"
                noValidate
              >
                <h3 className="text-xl font-bold text-gray-800 dark:text-zinc-150 mb-2">
                  Send a Message
                </h3>

                {/* Name */}
                <div>
                  <label htmlFor="name" className="block text-xs sm:text-sm font-semibold text-gray-600 dark:text-zinc-400 mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl border bg-gray-50/50 dark:bg-zinc-900/40 text-gray-800 dark:text-zinc-100 placeholder-gray-400 focus:outline-none focus:ring-2 transition-all ${errors.name
                        ? 'border-red-500/80 focus:ring-red-500/20'
                        : 'border-gray-250 dark:border-zinc-750 focus:border-brand-purple/80 dark:focus:border-brand-blue/80 focus:ring-brand-purple/10 dark:focus:ring-brand-blue/10'
                      }`}
                    placeholder="John Doe"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs font-semibold text-red-500">{errors.name}</p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-xs sm:text-sm font-semibold text-gray-600 dark:text-zinc-400 mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl border bg-gray-50/50 dark:bg-zinc-900/40 text-gray-800 dark:text-zinc-100 placeholder-gray-400 focus:outline-none focus:ring-2 transition-all ${errors.email
                        ? 'border-red-500/80 focus:ring-red-500/20'
                        : 'border-gray-250 dark:border-zinc-750 focus:border-brand-purple/80 dark:focus:border-brand-blue/80 focus:ring-brand-purple/10 dark:focus:ring-brand-blue/10'
                      }`}
                    placeholder="john@example.com"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs font-semibold text-red-500">{errors.email}</p>
                  )}
                </div>

                {/* Subject */}
                <div>
                  <label htmlFor="subject" className="block text-xs sm:text-sm font-semibold text-gray-600 dark:text-zinc-400 mb-1.5">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl border bg-gray-50/50 dark:bg-zinc-900/40 text-gray-800 dark:text-zinc-100 placeholder-gray-400 focus:outline-none focus:ring-2 transition-all ${errors.subject
                        ? 'border-red-500/80 focus:ring-red-500/20'
                        : 'border-gray-250 dark:border-zinc-750 focus:border-brand-purple/80 dark:focus:border-brand-blue/80 focus:ring-brand-purple/10 dark:focus:ring-brand-blue/10'
                      }`}
                    placeholder="Project Inquiry"
                  />
                  {errors.subject && (
                    <p className="mt-1.5 text-xs font-semibold text-red-500">{errors.subject}</p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-xs sm:text-sm font-semibold text-gray-600 dark:text-zinc-400 mb-1.5">
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl border bg-gray-50/50 dark:bg-zinc-900/40 text-gray-800 dark:text-zinc-100 placeholder-gray-400 focus:outline-none focus:ring-2 transition-all resize-none ${errors.message
                        ? 'border-red-500/80 focus:ring-red-500/20'
                        : 'border-gray-250 dark:border-zinc-750 focus:border-brand-purple/80 dark:focus:border-brand-blue/80 focus:ring-brand-purple/10 dark:focus:ring-brand-blue/10'
                      }`}
                    placeholder="Let's build something great together..."
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs font-semibold text-red-500">{errors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-brand-blue to-brand-purple shadow-md shadow-brand-blue/15 hover:shadow-lg hover:shadow-brand-purple/20 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none"
                >
                  {isSubmitting ? (
                    <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                  ) : (
                    <>
                      <FiSend className="w-4 h-4" />
                      Send Message
                    </>
                  )}
                </button>
              </motion.form>
            ) : (
              <motion.div
                key="success-message"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: 'spring', stiffness: 200, damping: 25 }}
                className="text-center py-12 space-y-5"
              >
                <div className="flex justify-center text-green-500">
                  <FiCheckCircle className="w-16 h-16 animate-bounce" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800 dark:text-zinc-150">
                  Message Sent Successfully!
                </h3>
                <p className="text-sm sm:text-base text-gray-650 dark:text-zinc-400 max-w-sm mx-auto leading-relaxed">
                  Thank you! Your message has been received. Ningana will review it and get back to you within 24 hours.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="px-6 py-2.5 rounded-xl border border-gray-250 dark:border-zinc-750 text-gray-700 dark:text-zinc-300 hover:bg-gray-50 dark:hover:bg-zinc-900 transition-colors"
                >
                  Send another message
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </SectionWrapper>
  );
};
