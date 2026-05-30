import React, { useState, useEffect, useRef } from 'react';
import { SectionWrapper } from '../components/SectionWrapper';
import { motion, useInView } from 'framer-motion';
import { FiAward, FiCpu, FiCode, FiUsers } from 'react-icons/fi';

interface CounterProps {
  value: number;
  duration?: number;
  suffix?: string;
  isFloat?: boolean;
}

const AnimatedCounter: React.FC<CounterProps> = ({ value, duration = 1.5, suffix = '', isFloat = false }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = isFloat ? value * 100 : value;
    if (start === end) return;

    const totalSteps = 60;
    const stepTime = (duration * 1000) / totalSteps;
    const increment = end / totalSteps;

    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const nextVal = Math.min(Math.round(increment * currentStep), end);
      setCount(nextVal);

      if (currentStep >= totalSteps) {
        clearInterval(timer);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [isInView, value, duration, isFloat]);

  return (
    <span ref={ref} className="font-mono text-3xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-brand-blue to-brand-purple">
      {isFloat ? (count / 100).toFixed(2) : count}
      {suffix}
    </span>
  );
};

interface AchievementCard {
  icon: React.ReactNode;
  title: string;
  sub: string;
  desc: string;
}

export const Achievements: React.FC = () => {
  const stats = [
    { value: 7.14, isFloat: true, suffix: '', label: 'B.Tech CGPA' },
    { value: 15, isFloat: false, suffix: '+', label: 'Projects Completed' },
    { value: 400, isFloat: false, suffix: '+', label: 'LeetCode Solved' },
    { value: 5, isFloat: false, suffix: '+', label: 'Hackathons Joined' },
  ];

  const achievements: AchievementCard[] = [
    {
      icon: <FiAward className="w-6 h-6 text-brand-purple" />,
      title: 'Academic Honors Graduate',
      sub: 'SKSVMACET, Lakshmeshwara',
      desc: 'Achieved a strong CGPA of 7.14 in Computer Science & Engineering. Recipient of academic honors and actively engaged in technical projects.',
    },
    {
      icon: <FiCpu className="w-6 h-6 text-brand-blue" />,
      title: 'Full Stack Certifications',
      sub: 'AWS & Meta Professional Certificates',
      desc: 'Completed specialized tracks: AWS Certified Cloud Practitioner and Meta Front-End Developer Professional Certificate.',
    },
    {
      icon: <FiCode className="w-6 h-6 text-pink-500" />,
      title: 'Smart India Hackathon Finalist',
      sub: 'National Coding Competition',
      desc: 'Led a team of 6 to build a prototype for freight analytics under 36 hours. Recognized as a national level finalist.',
    },
    {
      icon: <FiUsers className="w-6 h-6 text-indigo-500" />,
      title: 'Open Source Contributor',
      sub: 'GitHub Developer Communities',
      desc: 'Active contributor to Web Development UI kits and state management tools, refining clean documentation and collaborative workflows.',
    },
  ];

  return (
    <SectionWrapper id="achievements" className="bg-gray-50/50 dark:bg-[#060419]/40 border-y border-gray-100 dark:border-zinc-900">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white mb-4">
          Achievements & Milestones
        </h2>
        <div className="w-16 h-1 bg-gradient-to-r from-brand-blue to-brand-purple mx-auto rounded-full" />
        <p className="mt-4 text-gray-600 dark:text-zinc-400 text-lg">
          Key performance statistics and professional accomplishments.
        </p>
      </div>

      {/* Counters Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto mb-16 text-center">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="p-6 rounded-2xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-brand-dark-card/40 shadow-sm"
          >
            <AnimatedCounter
              value={stat.value}
              isFloat={stat.isFloat}
              suffix={stat.suffix}
            />
            <p className="mt-2 text-xs sm:text-sm font-semibold text-gray-500 dark:text-zinc-400 uppercase tracking-wider">
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      {/* Achievements Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
        {achievements.map((ach, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="p-6 rounded-3xl border border-gray-200 dark:border-zinc-800/80 bg-white dark:bg-brand-dark-card/20 hover:border-brand-purple/25 dark:hover:border-brand-blue/20 transition-all duration-300 flex items-start space-x-5"
          >
            <div className="p-3.5 rounded-2xl bg-gray-55 dark:bg-zinc-800/50 flex-shrink-0 text-brand-purple dark:text-brand-blue">
              {ach.icon}
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-800 dark:text-zinc-150">
                {ach.title}
              </h3>
              <span className="text-xs sm:text-sm font-semibold text-brand-purple dark:text-brand-blue block mt-0.5">
                {ach.sub}
              </span>
              <p className="mt-2 text-sm text-gray-600 dark:text-zinc-400 leading-relaxed">
                {ach.desc}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
};
