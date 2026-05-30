import React from 'react';
import { SectionWrapper } from '../components/SectionWrapper';
import { motion } from 'framer-motion';
import { FiBriefcase, FiGlobe, FiCode } from 'react-icons/fi';

interface ExperienceItem {
  type: 'internship' | 'freelance' | 'personal';
  role: string;
  company: string;
  duration: string;
  icon: React.ReactNode;
  responsibilities: string[];
}

export const Experience: React.FC = () => {
  const experiences: ExperienceItem[] = [
    {
      type: 'internship',
      role: 'Full Stack Engineer Intern',
      company: 'ByteScale Solutions',
      duration: 'Jan 2026 - May 2026',
      icon: <FiBriefcase className="w-5 h-5" />,
      responsibilities: [
        'Collaborated on developing and maintaining a cloud-based client dashboard with React and TypeScript, optimizing client-side rendering speed by 25%.',
        'Implemented secure RESTful API integrations and authentication mechanisms utilizing JWT and CORS settings.',
        'Wrote robust unit and integration tests using React Testing Library and Vitest to secure 85%+ code coverage across critical pages.',
        'Participated in daily standups, code reviews, and architectural planning sessions under senior developer mentorship.',
      ],
    },
    {
      type: 'freelance',
      role: 'Freelance Full Stack Developer',
      company: 'Independent Contracts',
      duration: 'Jun 2025 - Dec 2025',
      icon: <FiGlobe className="w-5 h-5" />,
      responsibilities: [
        'Designed and developed fully responsive custom e-commerce landing pages and business websites for regional retail clients.',
        'Integrated third-party APIs including Stripe payment gateway, SendGrid automated mailers, and headless CMS platforms.',
        'Optimized site assets and structure, pushing Lighthouse performance scores from 60 to 92+ average across mobile and desktop.',
        'Offered technical consultancy on domain settings, SSL installations, database backups, and SEO optimization.',
      ],
    },
    {
      type: 'personal',
      role: 'Independent Developer',
      company: 'Open Source & Personal Projects',
      duration: 'Aug 2024 - May 2025',
      icon: <FiCode className="w-5 h-5" />,
      responsibilities: [
        'Built full-stack applications such as the T-shirt customization platform and demand forecasting system using the MERN stack.',
        'Published reusable components and small utilities to GitHub, fostering clean documentation and collaborative git-flow workflows.',
        'Self-taught advanced React patterns (render props, HOCs, custom hooks) and database design paradigms (indexing, aggregation pipelines).',
      ],
    },
  ];

  return (
    <SectionWrapper id="experience" className="bg-gray-50/50 dark:bg-[#060419]/40 border-y border-gray-100 dark:border-zinc-900">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white mb-4">
          Professional Experience
        </h2>
        <div className="w-16 h-1 bg-gradient-to-r from-brand-blue to-brand-purple mx-auto rounded-full" />
        <p className="mt-4 text-gray-600 dark:text-zinc-400 text-lg">
          My professional milestones, internships, and developmental workflow history.
        </p>
      </div>

      {/* Timeline Layout */}
      <div className="relative max-w-4xl mx-auto pl-6 sm:pl-8">
        {/* Vertical Line */}
        <div className="absolute left-[21px] sm:left-[25px] top-2 bottom-2 w-0.5 bg-gray-200 dark:bg-zinc-800" />

        <div className="space-y-12">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="relative flex items-start"
            >
              {/* Timeline Icon Node */}
              <div className="absolute left-[-26px] sm:left-[-30px] flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-gray-250 dark:border-zinc-700 bg-white dark:bg-[#060419] text-brand-purple dark:text-brand-blue shadow-sm z-10 timeline-dot">
                {exp.icon}
              </div>

              {/* Card Contents */}
              <div className="flex-1 ml-6 sm:ml-8 p-6 sm:p-8 rounded-3xl border border-gray-200 dark:border-zinc-800/80 bg-white dark:bg-brand-dark-card/50 shadow-sm dark:shadow-none hover:shadow-md transition-shadow">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
                  <div>
                    <span className="inline-flex px-2.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-brand-purple/10 text-brand-purple dark:bg-brand-blue/15 dark:text-brand-blue border border-brand-purple/10 dark:border-brand-blue/10 mb-2">
                      {exp.type}
                    </span>
                    <h3 className="text-xl font-bold text-gray-800 dark:text-zinc-100">
                      {exp.role}
                    </h3>
                    <p className="text-sm font-medium text-gray-500 dark:text-zinc-400">
                      {exp.company}
                    </p>
                  </div>
                  <span className="text-xs sm:text-sm font-semibold text-gray-400 dark:text-zinc-500 whitespace-nowrap self-start sm:self-center">
                    {exp.duration}
                  </span>
                </div>

                <ul className="space-y-2.5 list-disc list-inside text-gray-600 dark:text-zinc-400 text-sm leading-relaxed">
                  {exp.responsibilities.map((resp, respIndex) => (
                    <li key={respIndex} className="indent-[-1.25rem] pl-[1.25rem]">
                      {resp}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};
