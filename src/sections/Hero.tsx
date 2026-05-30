import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaArrowRight } from 'react-icons/fa';
import avatarImg from '../assets/nfb dp.jpg';

export const Hero: React.FC = () => {
  const words = ['React Developer', 'Full Stack Developer', 'Node.js Developer', 'Problem Solver'];
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const word = words[currentWordIndex];
    let timer: any;

    const handleTyping = () => {
      if (!isDeleting) {
        // Typing
        setCurrentText(word.substring(0, currentText.length + 1));
        if (currentText === word) {
          // Pause at full word
          timer = setTimeout(() => setIsDeleting(true), 2000);
        } else {
          // Type speed
          timer = setTimeout(handleTyping, 100);
        }
      } else {
        // Deleting
        setCurrentText(word.substring(0, currentText.length - 1));
        if (currentText === '') {
          setIsDeleting(false);
          setCurrentWordIndex((prev) => (prev + 1) % words.length);
        } else {
          // Delete speed
          timer = setTimeout(handleTyping, 50);
        }
      }
    };

    timer = setTimeout(handleTyping, isDeleting ? 50 : 150);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentWordIndex]);

  const handleContactClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = contactSection.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  // Fade-in animation definitions
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  return (
    <section
      id="home"
      className="relative min-h-[90vh] flex items-center justify-center pt-24 pb-16 overflow-hidden bg-white dark:bg-[#030014] px-4 sm:px-6 lg:px-8"
    >
      {/* Background Orbs / Gradients */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-brand-blue/10 dark:bg-brand-blue/5 blur-[120px]" />
        <div className="absolute bottom-[20%] -right-[10%] w-[45%] h-[45%] rounded-full bg-brand-purple/10 dark:bg-brand-purple/5 blur-[120px]" />

        {/* Subtle grid pattern overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:24px_24px]" />
      </div>

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        {/* Left Column: Intro text */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7 flex flex-col justify-center text-center lg:text-left space-y-6"
        >
          <motion.div variants={itemVariants} className="inline-flex self-center lg:self-start px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider text-brand-purple bg-brand-purple/10 dark:text-brand-blue dark:bg-brand-blue/15 border border-brand-purple/20 dark:border-brand-blue/20">
            Available for Opportunities
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-gray-900 dark:text-white leading-[1.1]!"
          >
            Hi, I'm{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue via-indigo-500 to-brand-purple">
              Ninganagouda F B
            </span>
          </motion.h1>

          <motion.h2
            variants={itemVariants}
            className="text-2xl sm:text-3xl font-semibold text-gray-800 dark:text-zinc-200 h-[40px] flex items-center justify-center lg:justify-start"
          >
            <span className="text-gray-700 dark:text-zinc-300">I am a&nbsp;</span>
            <span className="text-brand-purple dark:text-brand-blue font-bold typing-cursor">
              {currentText}
            </span>
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="max-w-xl mx-auto lg:mx-0 text-base sm:text-lg text-gray-600 dark:text-zinc-400"
          >
            I am a passionate Full Stack Developer specializing in building high-performance, responsive web applications. As a recent B.Tech graduate, I combine strong computer science fundamentals with hands-on expertise in React, Node.js, and modern databases to turn ideas into robust production code.
          </motion.p>

          {/* Call to Actions */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2"
          >
            <a
              href="#contact"
              onClick={handleContactClick}
              className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-brand-blue to-brand-purple shadow-md shadow-brand-blue/20 hover:shadow-lg hover:shadow-brand-purple/30 transition-all duration-300 hover:-translate-y-0.5 group"
            >
              Contact Me
              <FaArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>

            <a
              href="/resume.pdf"
              download
              className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 rounded-xl text-sm font-semibold border border-gray-250 dark:border-zinc-700 text-gray-700 dark:text-zinc-300 bg-white/50 dark:bg-white/5 hover:bg-gray-100 dark:hover:bg-zinc-800/80 transition-all duration-300 hover:-translate-y-0.5"
            >
              Download Resume
            </a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            variants={itemVariants}
            className="flex items-center justify-center lg:justify-start space-x-4 pt-4"
          >
            <a
              href="https://github.com/Ningana-Gouda"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl border border-gray-200 dark:border-zinc-800 text-gray-600 dark:text-zinc-400 hover:text-brand-purple dark:hover:text-brand-blue hover:border-brand-purple/40 dark:hover:border-brand-blue/40 bg-white/50 dark:bg-[#060419]/50 hover:-translate-y-1 transition-all duration-300"
              aria-label="GitHub"
            >
              <FaGithub className="w-5 h-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/ninganagouda-f-bharamagoudar-67229325a/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl border border-gray-200 dark:border-zinc-800 text-gray-600 dark:text-zinc-400 hover:text-brand-purple dark:hover:text-brand-blue hover:border-brand-purple/40 dark:hover:border-brand-blue/40 bg-white/50 dark:bg-[#060419]/50 hover:-translate-y-1 transition-all duration-300"
              aria-label="LinkedIn"
            >
              <FaLinkedin className="w-5 h-5" />
            </a>
            <a
              href="mailto:ninganagoudafbharamagoudar@gmail.com"
              className="p-3 rounded-xl border border-gray-200 dark:border-zinc-800 text-gray-600 dark:text-zinc-400 hover:text-brand-purple dark:hover:text-brand-blue hover:border-brand-purple/40 dark:hover:border-brand-blue/40 bg-white/50 dark:bg-[#060419]/50 hover:-translate-y-1 transition-all duration-300"
              aria-label="Email"
            >
              <FaEnvelope className="w-5 h-5" />
            </a>
          </motion.div>
        </motion.div>

        {/* Right Column: Avatar Portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 flex justify-center items-center relative"
        >
          {/* Glowing backdrop circle behind avatar */}
          <div className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-gradient-to-tr from-brand-blue/30 to-brand-purple/30 dark:from-brand-blue/20 dark:to-brand-purple/20 blur-[60px] animate-pulse" />

          {/* Floating Avatar Outer Ring */}
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-3xl p-1.5 bg-gradient-to-tr from-brand-blue via-indigo-500 to-brand-purple shadow-2xl overflow-hidden"
          >
            <div className="w-full h-full rounded-2xl overflow-hidden bg-[#0d0a21]">
              <img
                src={avatarImg}
                alt="Ningana Gouda F Bharamagoudar - Full Stack Developer"
                className="w-full h-full object-cover object-center scale-105"
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};



