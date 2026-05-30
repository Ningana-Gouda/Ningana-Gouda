import React from 'react';
import { SectionWrapper } from '../components/SectionWrapper';
import { FiCode, FiAward, FiBookOpen, FiZap } from 'react-icons/fi';
import { motion } from 'framer-motion';

export const About: React.FC = () => {
  const highlights = [
    {
      icon: <FiCode className="w-6 h-6 text-brand-blue" />,
      title: 'Full Stack Engineering',
      desc: 'Expertise in React, Node.js, Express, databases, and building end-to-end applications.',
    },
    {
      icon: <FiBookOpen className="w-6 h-6 text-brand-purple" />,
      title: 'Strong CS Foundations',
      desc: 'Solid understanding of Data Structures, Algorithms, OOPs, Database Systems, and Computer Networks.',
    },
    {
      icon: <FiZap className="w-6 h-6 text-indigo-500" />,
      title: 'Agile & Quick Learner',
      desc: 'Adept at picking up new frameworks, libraries, APIs, and deploying them rapidly.',
    },
    {
      icon: <FiAward className="w-6 h-6 text-pink-500" />,
      title: 'Graduation Credentials',
      desc: 'B.Tech Graduate with high CGPA, specialized project research, and technical certifications.',
    },
  ];

  return (
    <SectionWrapper id="about" className="bg-gray-50/50 dark:bg-[#060419]/40 border-y border-gray-100 dark:border-zinc-900">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white mb-4">
          About Me
        </h2>
        <div className="w-16 h-1 bg-gradient-to-r from-brand-blue to-brand-purple mx-auto rounded-full" />
        <p className="mt-4 text-gray-600 dark:text-zinc-400 text-lg">
          My journey from engineering student to full-stack software engineer.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column: Journey text & Career objective */}
        <div className="lg:col-span-7 space-y-6">
          <div className="prose dark:prose-invert">
            <h3 className="text-xl sm:text-2xl font-bold text-gray-800 dark:text-zinc-200">
              The Journey So Far
            </h3>
            <p className="mt-3 text-gray-600 dark:text-zinc-400 leading-relaxed">
              My coding journey began during my B.Tech studies, where I discovered the power of writing code to build tangible solutions. What started as basic class projects in Python and Java quickly expanded into full-stack web development. I fell in love with the immediate feedback loop of the frontend combined with the architectural complexity of backends.
            </p>
            <p className="mt-3 text-gray-600 dark:text-zinc-400 leading-relaxed">
              Over the last four years, I have worked on building scalable RESTful APIs, modern dynamic user interfaces, and custom web tools. I dedicated my university semesters to bridging the gap between theoretical computer science and actual software development, completing structured internships and building robust freelance products.
            </p>
          </div>

          <div className="p-6 rounded-2xl border border-brand-purple/10 bg-brand-purple/5 dark:bg-brand-blue/5 dark:border-brand-blue/10">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-brand-purple dark:text-brand-blue mb-2">
              Career Objective
            </h4>
            <p className="text-gray-700 dark:text-zinc-300 text-base italic leading-relaxed">
              "To secure a challenging role as a Full Stack Developer in a dynamic organization where I can leverage my React, Node.js, and database engineering expertise. I aim to contribute to high-impact product features while continuing to grow under senior mentorship."
            </p>
          </div>
        </div>

        {/* Right Column: Highlight cards */}
        <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
          {highlights.map((card, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -4, scale: 1.02 }}
              className="p-5 rounded-2xl border border-gray-200 dark:border-zinc-800 bg-white/70 dark:bg-brand-dark-card/60 backdrop-blur-md transition-shadow hover:shadow-lg dark:hover:shadow-brand-purple/5"
            >
              <div className="flex items-start space-x-4">
                <div className="p-3 rounded-xl bg-gray-150 dark:bg-zinc-800/80">
                  {card.icon}
                </div>
                <div className="flex-1">
                  <h4 className="text-base font-bold text-gray-800 dark:text-zinc-200">
                    {card.title}
                  </h4>
                  <p className="mt-1 text-xs sm:text-sm text-gray-600 dark:text-zinc-400">
                    {card.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};
