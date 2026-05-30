import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { ScrollToTop } from './components/ScrollToTop';
import { CustomCursor } from './components/CustomCursor';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Skills } from './sections/Skills';
import { Experience } from './sections/Experience';
import { Education } from './sections/Education';
import { Projects } from './sections/Projects';
import { Achievements } from './sections/Achievements';
import { Contact } from './sections/Contact';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';

function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      return savedTheme === 'dark';
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  const [loading, setLoading] = useState(true);
  const [activeSection, setActiveSection] = useState('home');

  // Theme Toggler
  const toggleTheme = () => {
    setDarkMode(!darkMode);
  };

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  // Loading Screen Timer
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  // Intersection Observer for Active Section Highlighting
  useEffect(() => {
    if (loading) return;

    const sections = ['home', 'about', 'skills', 'experience', 'education', 'projects', 'achievements', 'contact'];
    
    // Custom offsets for triggering active sections on scroll
    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -60% 0px',
      threshold: 0,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sections.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => {
      sections.forEach((id) => {
        const element = document.getElementById(id);
        if (element) observer.unobserve(element);
      });
    };
  }, [loading]);

  return (
    <div className="bg-white dark:bg-[#030014] text-gray-900 dark:text-zinc-100 min-h-screen transition-colors duration-300">
      <AnimatePresence mode="wait">
        {loading ? (
          /* Loading Animation Overlay */
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#030014] text-white"
          >
            <div className="relative flex items-center justify-center mb-6">
              {/* Outer pulsing glow */}
              <div className="absolute w-24 h-24 rounded-full bg-brand-purple/20 blur-md animate-ping" />
              {/* Spinning gradient ring */}
              <div className="w-16 h-16 rounded-full border-4 border-brand-purple/20 border-t-brand-purple border-r-brand-blue animate-spin" />
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col items-center space-y-2 text-center"
            >
              <h1 className="text-xl sm:text-2xl font-bold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-brand-blue via-indigo-400 to-brand-purple font-mono uppercase">
                &lt;Dev.Port /&gt;
              </h1>
              <p className="text-xs text-zinc-550 font-mono tracking-wider">
                Loading professional workspace...
              </p>
            </motion.div>
          </motion.div>
        ) : (
          /* Core Portfolio App */
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col min-h-screen"
          >
            {/* Header & Sticky Navbar */}
            <Navbar
              activeSection={activeSection}
              darkMode={darkMode}
              toggleTheme={toggleTheme}
            />

            {/* Main Sections Content */}
            <main className="flex-grow">
              <Hero />
              <About />
              <Skills />
              <Experience />
              <Education />
              <Projects />
              <Achievements />
              <Contact />
            </main>

            {/* Footer */}
            <footer className="bg-gray-50 dark:bg-[#02000c] border-t border-gray-150 dark:border-zinc-900 py-12 px-4 sm:px-6 lg:px-8">
              <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
                
                {/* Footer Brand */}
                <div className="text-center md:text-left">
                  <span className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-brand-blue to-brand-purple">
                    &lt;Ningana.Codes /&gt;
                  </span>
                  <p className="mt-1.5 text-xs sm:text-sm text-gray-500 dark:text-zinc-500">
                    B.Tech Graduate in Computer Science & Engineering
                  </p>
                </div>

                {/* Copyright info */}
                <div className="text-center text-xs sm:text-sm text-gray-400 dark:text-zinc-650">
                  &copy; {new Date().getFullYear()} Ningana Gouda F B. All rights reserved. Built with React, Vite & Tailwind CSS.
                </div>

                {/* Footer Socials */}
                <div className="flex items-center space-x-4">
                  <a
                    href="https://github.com/Ningana-Gouda"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg text-gray-400 dark:text-zinc-600 hover:text-brand-purple dark:hover:text-brand-blue hover:bg-gray-100 dark:hover:bg-zinc-900/50 transition-colors"
                    aria-label="GitHub"
                  >
                    <FaGithub className="w-5 h-5" />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/ninganagouda-f-bharamagoudar-67229325a/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg text-gray-400 dark:text-zinc-600 hover:text-brand-purple dark:hover:text-brand-blue hover:bg-gray-100 dark:hover:bg-zinc-900/50 transition-colors"
                    aria-label="LinkedIn"
                  >
                    <FaLinkedin className="w-5 h-5" />
                  </a>
                  <a
                    href="mailto:ninganagoudafbharamagoudar@gmail.com"
                    className="p-2 rounded-lg text-gray-400 dark:text-zinc-600 hover:text-brand-purple dark:hover:text-brand-blue hover:bg-gray-100 dark:hover:bg-zinc-900/50 transition-colors"
                    aria-label="Email"
                  >
                    <FaEnvelope className="w-5 h-5" />
                  </a>
                </div>

              </div>
            </footer>

            {/* Scroll To Top Button */}
            <ScrollToTop />

            {/* Custom Interactive Cursor */}
            <CustomCursor />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
