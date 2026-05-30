import React from 'react';
import { SectionWrapper } from '../components/SectionWrapper';
import { motion } from 'framer-motion';
import { FiBook, FiAward, FiCalendar } from 'react-icons/fi';

interface EducationItem {
  degree: string;
  institution: string;
  duration: string;
  grade: string;
  highlights: string[];
}

export const Education: React.FC = () => {
  const educationList: EducationItem[] = [
    {
      degree: 'Bachelor of Technology (B.Tech) in Computer Science & Engineering',
      institution: 'SKSVMACET, Lakshmeshwara',
      duration: 'December 2022 - Present',
      grade: 'CGPA: 7.14 / 10.0',
      highlights: [
        'Relevant Coursework: Data Structures & Algorithms, Object-Oriented Programming, Database Management Systems (DBMS), Operating Systems, Software Engineering, Web Technologies.',
        'Completed Capstone Project: Freight Demand Forecasting System.',
        'Active student coordinator in department technical seminars and coding workshops.',
      ],
    },
    {
      degree: 'Senior Secondary Education (Class XII - PUC Science Stream)',
      institution: 'Vishwachetana PU College, Davangere (DVG)',
      duration: 'June 2021 - May 2022',
      grade: 'Karnataka State Board | Score: 86.5%',
      highlights: [
        'Specialization: Physics, Chemistry, Mathematics, Computer Science.',
        'Excelled in laboratory practicals and foundational C++ programming coursework.',
        'Maintained high grade standings in state board pre-university exams.',
      ],
    },
    {
      degree: 'Secondary Education (Class X)',
      institution: 'Vishwachetana Vidyaniketana Res. High School',
      duration: 'June 2019 - May 2020',
      grade: 'KSEEB Board | Score: 86.24%',
      highlights: [
        'Completed general secondary curriculum with high distinctions.',
        'Participated in school level mathematical quizzes, debates, and athletics.',
        'Developed early problem-solving skills and coding curiosity.',
      ],
    },
  ];

  return (
    <SectionWrapper id="education" className="bg-white dark:bg-[#030014]">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white mb-4">
          Education & Qualifications
        </h2>
        <div className="w-16 h-1 bg-gradient-to-r from-brand-blue to-brand-purple mx-auto rounded-full" />
        <p className="mt-4 text-gray-600 dark:text-zinc-400 text-lg">
          My academic journey, key coursework, and educational foundations.
        </p>
      </div>

      {/* Cards Layout */}
      <div className="max-w-4xl mx-auto grid grid-cols-1 gap-8">
        {educationList.map((edu, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
            className="p-6 sm:p-8 rounded-3xl border border-gray-200 dark:border-zinc-800/80 bg-gray-50/20 dark:bg-brand-dark-card/30 backdrop-blur-sm shadow-sm dark:shadow-none hover:border-brand-purple/20 dark:hover:border-brand-blue/20 hover:shadow-md transition-all duration-300"
          >
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
              <div className="flex items-start space-x-4">
                <div className="p-3.5 rounded-2xl bg-brand-purple/10 text-brand-purple dark:bg-brand-blue/10 dark:text-brand-blue flex-shrink-0">
                  <FiBook className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-gray-800 dark:text-zinc-150">
                    {edu.degree}
                  </h3>
                  <p className="text-sm sm:text-base font-semibold text-gray-600 dark:text-zinc-400 mt-1">
                    {edu.institution}
                  </p>
                </div>
              </div>

              <div className="flex flex-row md:flex-col md:items-end justify-between items-center gap-2 border-t md:border-t-0 border-gray-100 dark:border-zinc-800 pt-3 md:pt-0">
                <span className="inline-flex items-center text-xs sm:text-sm font-semibold text-gray-400 dark:text-zinc-500">
                  <FiCalendar className="mr-1.5 w-4 h-4" />
                  {edu.duration}
                </span>
                <span className="inline-flex items-center px-3 py-1 rounded-xl text-xs sm:text-sm font-bold bg-brand-blue/10 text-brand-blue dark:bg-brand-purple/15 dark:text-brand-purple border border-brand-blue/10 dark:border-brand-purple/10">
                  <FiAward className="mr-1.5 w-4 h-4" />
                  {edu.grade}
                </span>
              </div>
            </div>

            <div className="pl-0 md:pl-16">
              <h4 className="text-sm font-bold text-gray-700 dark:text-zinc-300 mb-2.5">
                Key Highlights & Accomplishments:
              </h4>
              <ul className="space-y-2 list-disc list-inside text-gray-600 dark:text-zinc-400 text-sm leading-relaxed">
                {edu.highlights.map((highlight, hIndex) => (
                  <li key={hIndex} className="indent-[-1.25rem] pl-[1.25rem]">
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
};
