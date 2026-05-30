import React from 'react';
import { SectionWrapper } from '../components/SectionWrapper';
import { motion } from 'framer-motion';
import { FaReact, FaHtml5, FaCss3Alt, FaJs, FaNodeJs, FaGitAlt, FaGithub } from 'react-icons/fa';
import { SiTypescript, SiTailwindcss, SiExpress, SiMongodb, SiMysql, SiPostman } from 'react-icons/si';
import { TbBrandVscode } from 'react-icons/tb';

interface Skill {
  name: string;
  level: number;
  icon: React.ReactNode;
}

interface SkillCategory {
  title: string;
  skills: Skill[];
}

export const Skills: React.FC = () => {
  const skillCategories: SkillCategory[] = [
    {
      title: 'Frontend Development',
      skills: [
        { name: 'React.js', level: 90, icon: <FaReact className="text-[#61dafb] w-6 h-6" /> },
        { name: 'JavaScript (ES6+)', level: 90, icon: <FaJs className="text-[#f7df1e] w-6 h-6" /> },
        { name: 'TypeScript', level: 80, icon: <SiTypescript className="text-[#3178c6] w-6 h-6" /> },
        { name: 'HTML5', level: 95, icon: <FaHtml5 className="text-[#e34f26] w-6 h-6" /> },
        { name: 'CSS3', level: 85, icon: <FaCss3Alt className="text-[#1572b6] w-6 h-6" /> },
        { name: 'Tailwind CSS', level: 90, icon: <SiTailwindcss className="text-[#38bdf8] w-6 h-6" /> },
      ],
    },
    {
      title: 'Backend Development',
      skills: [
        { name: 'Node.js', level: 85, icon: <FaNodeJs className="text-[#339933] w-6 h-6" /> },
        { name: 'Express.js', level: 85, icon: <SiExpress className="text-[#000000] dark:text-[#ffffff] w-6 h-6" /> },
      ],
    },
    {
      title: 'Databases',
      skills: [
        { name: 'MongoDB', level: 80, icon: <SiMongodb className="text-[#47a248] w-6 h-6" /> },
        { name: 'MySQL', level: 80, icon: <SiMysql className="text-[#4479a1] w-6 h-6" /> },
      ],
    },
    {
      title: 'Tools & Workflows',
      skills: [
        { name: 'Git', level: 88, icon: <FaGitAlt className="text-[#f05032] w-6 h-6" /> },
        { name: 'GitHub', level: 90, icon: <FaGithub className="text-[#181717] dark:text-[#ffffff] w-6 h-6" /> },
        { name: 'Postman', level: 85, icon: <SiPostman className="text-[#ff6c37] w-6 h-6" /> },
        { name: 'VS Code', level: 90, icon: <TbBrandVscode className="text-[#007acc] w-6 h-6" /> },
      ],
    },
  ];

  return (
    <SectionWrapper id="skills" className="bg-white dark:bg-[#030014]">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white mb-4">
          Skills & Technical Expertise
        </h2>
        <div className="w-16 h-1 bg-gradient-to-r from-brand-blue to-brand-purple mx-auto rounded-full" />
        <p className="mt-4 text-gray-600 dark:text-zinc-400 text-lg">
          My development toolkit categorized by application layer.
        </p>
      </div>

      {/* Skills Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        {skillCategories.map((category, catIndex) => (
          <motion.div
            key={catIndex}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: catIndex * 0.1 }}
            className="p-6 sm:p-8 rounded-3xl border border-gray-150 dark:border-zinc-800/80 bg-gray-50/30 dark:bg-brand-dark-card/30 backdrop-blur-sm"
          >
            <h3 className="text-xl font-bold text-gray-800 dark:text-zinc-150 mb-6 border-b border-gray-200 dark:border-zinc-800 pb-3">
              {category.title}
            </h3>

            <div className="space-y-6">
              {category.skills.map((skill, skillIndex) => (
                <div key={skillIndex} className="group">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-3">
                      <div className="p-1.5 rounded-lg bg-white dark:bg-zinc-800/50 shadow-sm border border-gray-100 dark:border-zinc-700/30 transition-transform group-hover:scale-110 duration-300">
                        {skill.icon}
                      </div>
                      <span className="font-semibold text-sm sm:text-base text-gray-700 dark:text-zinc-300">
                        {skill.name}
                      </span>
                    </div>
                    <span className="text-xs sm:text-sm font-semibold text-brand-purple dark:text-brand-blue">
                      {skill.level}%
                    </span>
                  </div>

                  {/* Progress Bar Container */}
                  <div className="w-full h-2 bg-gray-200 dark:bg-zinc-800 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, ease: 'easeOut', delay: 0.1 }}
                      className="h-full bg-gradient-to-r from-brand-blue to-brand-purple rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
};
