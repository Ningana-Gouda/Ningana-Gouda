import React from 'react';
import { SectionWrapper } from '../components/SectionWrapper';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

interface Project {
  title: string;
  desc: string;
  tech: string[];
  github: string;
  live: string;
  image: string;
}

export const Projects: React.FC = () => {
  const projectList: Project[] = [
    {
      title: 'Freight Demand Forecasting System',
      desc: 'An AI-powered dashboard predicting logistics requirements and route optimizations. Built with regression intelligence and a MERN stack layout for real-time visualization.',
      tech: ['React.js', 'Node.js', 'Express', 'MongoDB', 'Python', 'Chart.js'],
      github: 'https://github.com/Ningana-Gouda',
      live: 'https://github.com/Ningana-Gouda',
      image: '/project_freight.png',
    },
    {
      title: 'E-commerce Storefront (Techify)',
      desc: 'A full-featured modern storefront incorporating persistent shopping cart states, advanced product filter sidebars, rating systems, and integrated payment pathways.',
      tech: ['React.js', 'Redux Toolkit', 'Tailwind CSS', 'Node.js', 'MongoDB', 'Stripe'],
      github: 'https://github.com/Ningana-Gouda',
      live: 'https://github.com/Ningana-Gouda',
      image: '/project_ecommerce.png',
    },
    {
      title: 'Custom T-Shirt Printing Platform',
      desc: 'An interactive canvas-based customization tool supporting 3D shirt rotation views, custom text additions, paint drawing tools, and vector file uploads.',
      tech: ['React.js', 'Three.js', 'Framer Motion', 'Tailwind CSS', 'MySQL', 'Express'],
      github: 'https://github.com/Ningana-Gouda',
      live: 'https://github.com/Ningana-Gouda',
      image: '/project_tshirt.png',
    },
    {
      title: 'Developer Portfolio Website',
      desc: 'A high-performance portfolio featuring theme swapping, custom hook typing effect, scroll-spied sticky header active highlights, and custom form validation.',
      tech: ['React.js', 'TypeScript', 'Vite', 'Tailwind CSS v4', 'Framer Motion'],
      github: 'https://github.com/Ningana-Gouda',
      live: 'https://github.com/Ningana-Gouda',
      image: '/project_portfolio.png',
    },
  ];

  return (
    <SectionWrapper id="projects" className="bg-white dark:bg-[#030014]">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white mb-4">
          Featured Projects
        </h2>
        <div className="w-16 h-1 bg-gradient-to-r from-brand-blue to-brand-purple mx-auto rounded-full" />
        <p className="mt-4 text-gray-600 dark:text-zinc-400 text-lg">
          A showcase of full-stack systems and technical products I have engineered.
        </p>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
        {projectList.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
            whileHover={{ y: -8 }}
            className="flex flex-col rounded-3xl overflow-hidden border border-gray-200 dark:border-zinc-800/80 bg-gray-50/20 dark:bg-brand-dark-card/30 backdrop-blur-sm group shadow-sm hover:shadow-xl dark:hover:shadow-brand-purple/5 transition-all duration-300"
          >
            {/* Project Image */}
            <div className="relative aspect-video overflow-hidden border-b border-gray-150 dark:border-zinc-800/85">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>

            {/* Project Info */}
            <div className="flex-1 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold text-gray-800 dark:text-zinc-100 group-hover:text-brand-purple dark:group-hover:text-brand-blue transition-colors duration-200">
                  {project.title}
                </h3>
                <p className="mt-3 text-sm text-gray-650 dark:text-zinc-400 leading-relaxed">
                  {project.desc}
                </p>
              </div>

              <div className="mt-6 space-y-6">
                {/* Tech Badges */}
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((techName, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 rounded-xl text-xs font-semibold bg-gray-100 dark:bg-zinc-800/50 text-gray-600 dark:text-zinc-300 border border-gray-200/50 dark:border-zinc-700/20"
                    >
                      {techName}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-4 border-t border-gray-150 dark:border-zinc-850 pt-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border border-gray-250 dark:border-zinc-750 text-gray-700 dark:text-zinc-300 bg-white dark:bg-zinc-900/50 hover:bg-gray-100 dark:hover:bg-zinc-850 hover:border-brand-purple/40 dark:hover:border-brand-blue/40 transition-colors"
                  >
                    <FaGithub className="w-4 h-4" />
                    Code
                  </a>
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-brand-blue to-brand-purple shadow-sm hover:shadow-md hover:from-brand-blue/95 hover:to-brand-purple/95 transition-all"
                  >
                    <FaExternalLinkAlt className="w-3.5 h-3.5" />
                    Live Demo
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
};
