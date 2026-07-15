import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, Code2, Database, Award, Mail, Phone, MapPin, ExternalLink, 
  Download, Printer, FileText, CheckCircle2, Clock, Globe, ArrowDown, Laptop
} from 'lucide-react';
import { PERSONAL_INFO, PROJECTS, JOBS_QUOTES } from './data';
import { ThemeType } from './types';
import Header from './components/Header';
import KeynoteIntro from './components/KeynoteIntro';
import ProjectShowcase from './components/ProjectShowcase';
import TechGrid from './components/TechGrid';
import EducationCertifications from './components/EducationCertifications';
import ContactCard from './components/ContactCard';

export default function App() {
  const [theme, setTheme] = useState<ThemeType>('light');
  const [isKeynoteMode, setIsKeynoteMode] = useState<boolean>(true);
  const [quoteIndex, setQuoteIndex] = useState<number>(0);
  const [showDatasheet, setShowDatasheet] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<string>('');

  // 1. Initialize Theme from local storage or default to light
  useEffect(() => {
    const savedTheme = localStorage.getItem('pijush_portfolio_theme') as ThemeType;
    if (savedTheme) {
      setTheme(savedTheme);
      applyThemeClass(savedTheme);
    } else {
      applyThemeClass('light');
    }
  }, []);

  const applyThemeClass = (newTheme: ThemeType) => {
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const toggleTheme = () => {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
    applyThemeClass(nextTheme);
    localStorage.setItem('pijush_portfolio_theme', nextTheme);
  };

  // 2. Rotate Steve Jobs Quotes
  useEffect(() => {
    const interval = setInterval(() => {
      setQuoteIndex((prev) => (prev + 1) % JOBS_QUOTES.length);
    }, 7000);
    return () => clearInterval(interval);
  }, []);

  // 3. Live Indian Standard Time (IST) Clock
  useEffect(() => {
    const updateIST = () => {
      const options = {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit' as const,
        minute: '2-digit' as const,
        second: '2-digit' as const,
        hour12: true,
      };
      const formatter = new Intl.DateTimeFormat('en-US', options);
      setCurrentTime(formatter.format(new Date()));
    };
    
    updateIST();
    const interval = setInterval(updateIST, 1000);
    return () => clearInterval(interval);
  }, []);

  // Action to scroll cleanly into the sandbox simulator area
  const handleScrollToSimulations = () => {
    setIsKeynoteMode(false);
    setTimeout(() => {
      const el = document.getElementById('sandbox-simulation-anchor');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 150);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen transition-colors duration-300 bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50 font-sans">
      
      {/* 1. Global Navigation Header */}
      <Header
        theme={theme}
        toggleTheme={toggleTheme}
        isKeynoteMode={isKeynoteMode}
        setIsKeynoteMode={setIsKeynoteMode}
      />

      {/* 2. Main Content Controller */}
      <AnimatePresence mode="wait">
        {isKeynoteMode ? (
          
          /* VIEW A: Steve Jobs Cinematic Keynote Intro Presentation */
          <motion.div
            key="keynote-mode"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <KeynoteIntro
              onExplore={() => setIsKeynoteMode(false)}
              onExploreSimulations={handleScrollToSimulations}
            />
          </motion.div>

        ) : (
          
          /* VIEW B: Fully Functional Modern Bento Grid Specification View */
          <motion.div
            key="bento-mode"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-12"
          >
            
            {/* HERO SEGMENT: Apple Product Design Showcase */}
            <section className="relative overflow-hidden rounded-3xl border border-zinc-200 bg-white p-6 sm:p-10 dark:border-zinc-900 dark:bg-zinc-950 shadow-xs">
              <div className="absolute top-0 right-0 p-4 flex items-center space-x-2 text-zinc-400 dark:text-zinc-500 font-mono text-[10px]">
                <Globe className="h-3.5 w-3.5 animate-spin" style={{ animationDuration: '8s' }} />
                <span>KOLKATA MATRIX (IST): {currentTime || "09:10 PM"}</span>
              </div>

              <div className="max-w-3xl">
                {/* Small Pill Flag */}
                <div className="inline-flex items-center space-x-1.5 rounded-full bg-zinc-900 px-3 py-1 text-[10px] font-semibold text-white dark:bg-white dark:text-black">
                  <span className="h-1.5 w-1.5 rounded-full bg-zinc-400 animate-ping" />
                  <span>Available for Engineering Commissions</span>
                </div>

                {/* Big Display Head */}
                <h1 className="mt-6 font-display text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-5xl md:text-6xl">
                  {PERSONAL_INFO.name}
                </h1>
                
                <p className="mt-3 font-mono text-xs font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
                  {PERSONAL_INFO.role}
                </p>

                <p className="mt-5 font-sans text-base leading-relaxed text-zinc-500 dark:text-zinc-400">
                  Designing highly accurate machine learning models and engineering performant full-stack web architectures. Inspired by simplicity, focused on pristine mathematical functionality.
                </p>

                {/* Steve Jobs Typewriter Quote Section */}
                <div className="mt-8 border-l-2 border-zinc-200 pl-4 py-1 dark:border-zinc-800">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={quoteIndex}
                      initial={{ opacity: 0, x: -5 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 5 }}
                      transition={{ duration: 0.5 }}
                      className="font-sans text-xs italic text-zinc-500 dark:text-zinc-400"
                    >
                      “ {JOBS_QUOTES[quoteIndex].text} ”
                      <span className="block mt-1 font-mono text-[9px] font-bold not-italic tracking-wider uppercase text-zinc-400">
                        — {JOBS_QUOTES[quoteIndex].source}
                      </span>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Action Buttons */}
                <div className="mt-8 flex flex-wrap gap-3">
                  <button
                    id="hero-launch-simulator"
                    onClick={handleScrollToSimulations}
                    className="flex items-center space-x-2 rounded-xl bg-zinc-900 px-5 py-3 text-xs font-bold text-white transition-all hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-100"
                  >
                    <Laptop className="h-3.5 w-3.5" />
                    <span>Launch Project Simulators</span>
                  </button>
                  
                  <button
                    id="hero-view-datasheet"
                    onClick={() => setShowDatasheet(true)}
                    className="flex items-center space-x-2 rounded-xl border border-zinc-200 bg-zinc-50 px-5 py-3 text-xs font-semibold text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
                  >
                    <FileText className="h-3.5 w-3.5 text-zinc-900 dark:text-white" />
                    <span>Print System Datasheet (CV)</span>
                  </button>

                  <button
                    id="hero-intro-view"
                    onClick={() => setIsKeynoteMode(true)}
                    className="flex items-center space-x-1 font-mono text-xs text-zinc-500 hover:text-zinc-900 dark:hover:text-white px-3 py-3"
                  >
                    <span>Play Slide Introduction</span>
                    <ArrowDown className="h-3 w-3 animate-bounce ml-1" />
                  </button>
                </div>

              </div>
            </section>

            {/* SECTION 1: Product Showcase Area (Projects list + interactive simulators) */}
            <section id="sandbox-simulation-anchor" className="scroll-mt-18">
              <ProjectShowcase />
            </section>

            {/* SECTION 2: Technical Capabilities Bento Grid */}
            <section className="border-t border-zinc-200 pt-12 dark:border-zinc-800">
              <TechGrid />
            </section>

            {/* SECTION 3: Educational Credentials & Verified Certification */}
            <section className="border-t border-zinc-200 pt-12 dark:border-zinc-800">
              <EducationCertifications />
            </section>

            {/* SECTION 4: Inquiries & Instant Dispatch Console */}
            <section className="border-t border-zinc-200 pt-12 dark:border-zinc-800 pb-12">
              <ContactCard />
            </section>

          </motion.div>
        )}
      </AnimatePresence>

      {/* 3. System Datasheet Full Modal (Printable Resume / CV Layout) */}
      <AnimatePresence>
        {showDatasheet && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm print:static print:bg-transparent print:p-0"
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="relative flex h-[90vh] w-full max-w-4xl flex-col rounded-2xl border border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-950 print:static print:h-auto print:w-auto print:border-none print:shadow-none"
            >
              
              {/* Modal Control Header (Hidden on print) */}
              <div className="flex items-center justify-between border-b border-zinc-100 px-6 py-4 dark:border-zinc-800 print:hidden">
                <div className="flex items-center space-x-2">
                  <FileText className="h-4.5 w-4.5 text-zinc-900 dark:text-white" />
                  <span className="font-display text-sm font-bold tracking-tight">System Specification CV Datasheet</span>
                </div>
                <div className="flex items-center space-x-3">
                  <button
                    id="datasheet-print-btn"
                    onClick={handlePrint}
                    className="flex items-center space-x-1.5 rounded-lg bg-zinc-900 text-white px-3 py-1.5 text-xs font-semibold hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-100"
                  >
                    <Printer className="h-3.5 w-3.5" />
                    <span>Print Specification</span>
                  </button>
                  <button
                    id="datasheet-close-btn"
                    onClick={() => setShowDatasheet(false)}
                    className="rounded-lg border border-zinc-200 px-3 py-1.5 text-xs font-semibold text-zinc-500 hover:text-zinc-800 dark:border-zinc-800 dark:hover:text-white"
                  >
                    Close Console
                  </button>
                </div>
              </div>

              {/* Scrollable Printable Document Container */}
              <div className="flex-1 overflow-y-auto p-8 font-sans text-zinc-800 dark:text-zinc-200 bg-white dark:bg-zinc-950 print:overflow-visible print:p-0">
                <div className="mx-auto max-w-3xl space-y-6 print:text-black">
                  
                  {/* CV Header */}
                  <div className="text-center space-y-1.5 border-b pb-6 border-zinc-200 dark:border-zinc-800">
                    <h1 className="font-display text-3xl font-bold tracking-tight text-zinc-950 dark:text-white print:text-black">
                      {PERSONAL_INFO.name}
                    </h1>
                    <p className="font-sans text-sm font-medium text-zinc-500 dark:text-zinc-400">
                      Kolkata, West Bengal • {PERSONAL_INFO.phone} • {PERSONAL_INFO.email}
                    </p>
                    <p className="font-mono text-xs text-zinc-400">
                      {PERSONAL_INFO.linkedin} • {PERSONAL_INFO.github}
                    </p>
                  </div>

                  {/* CV Education */}
                  <div className="space-y-3">
                    <h3 className="font-display text-sm font-bold tracking-wider text-zinc-900 border-b pb-1 border-zinc-200 dark:text-white dark:border-zinc-800 uppercase">
                      Education
                    </h3>
                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between text-xs font-bold text-zinc-950 dark:text-white">
                          <span>Sikkim Manipal Institute of Technology</span>
                          <span>Aug 2021 – May 2024</span>
                        </div>
                        <div className="flex justify-between text-xs text-zinc-500">
                          <span>Bachelor of Computer Applications (BCA) — CGPA: 7.0</span>
                          <span>Majitar, East Sikkim</span>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-xs font-bold text-zinc-950 dark:text-white">
                          <span>St Paul’s KG and Day School</span>
                          <span>July 2019 – May 2021</span>
                        </div>
                        <div className="flex justify-between text-xs text-neutral-500">
                          <span>ISC – Commerce — Percentage: 79%</span>
                          <span>Kolkata, West Bengal</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* CV Skills */}
                  <div className="space-y-3">
                    <h3 className="font-display text-sm font-bold tracking-wider text-zinc-900 border-b pb-1 border-zinc-200 dark:text-white dark:border-zinc-800 uppercase">
                      Technical Skills
                    </h3>
                    <div className="text-xs space-y-2 leading-relaxed">
                      <p><strong>Languages:</strong> Python, Java, C, C++, SQL, NoSQL, HTML, CSS, JavaScript</p>
                      <p><strong>Libraries & Frameworks:</strong> TensorFlow, scikit-learn, Pandas, NumPy, Matplotlib, Seaborn, Librosa, Streamlit</p>
                      <p><strong>Tools & Platforms:</strong> Power BI, MySQL, Google BigQuery, Excel, VBA, Power Query, DAX, Jupyter Notebook, VS Code, Google Colab, Git</p>
                      <p><strong>Coursework:</strong> Database Management Systems (DBMS), Object-Oriented Programming (OOP), Big Data, Predictive Modeling, Statistics</p>
                    </div>
                  </div>

                  {/* CV Projects */}
                  <div className="space-y-4">
                    <h3 className="font-display text-sm font-bold tracking-wider text-zinc-900 border-b pb-1 border-zinc-200 dark:text-white dark:border-zinc-800 uppercase">
                      Projects
                    </h3>
                    <div className="space-y-4 text-xs">
                      {PROJECTS.map((p, i) => (
                        <div key={i} className="space-y-1.5">
                          <div className="font-bold text-zinc-950 dark:text-white">
                            {p.title} | <span className="font-mono text-[11px] font-normal text-zinc-500">{p.technologies.join(", ")}</span>
                          </div>
                          <ul className="list-disc pl-4 space-y-1 text-zinc-600 dark:text-zinc-400">
                            {p.description.map((d, di) => (
                              <li key={di}>{d}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* CV Certifications */}
                  <div className="space-y-3">
                    <h3 className="font-display text-sm font-bold tracking-wider text-zinc-900 border-b pb-1 border-zinc-200 dark:text-white dark:border-zinc-800 uppercase">
                      Certifications
                    </h3>
                    <ul className="list-disc pl-4 text-xs space-y-1.5 text-zinc-700 dark:text-zinc-400">
                      <li><strong>PDPM Indian Institute of Information Technology</strong> – Internet of Things and Applications</li>
                      <li><strong>Ivy Professional School</strong> – Data Analytics Certification (Python, Excel, SQL, Power BI, VBA, Generative AI)</li>
                      <li><strong>IBM</strong> – Exploratory Data Analysis for Machine Learning</li>
                      <li><strong>SmartED Innovations</strong> – Full Stack Web Development</li>
                    </ul>
                  </div>

                </div>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 4. Elegant Minimal Footer */}
      <footer className="border-t border-zinc-200 bg-zinc-50 py-8 dark:border-zinc-900 dark:bg-zinc-950">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <p className="font-mono text-[10px] tracking-wider text-zinc-400 uppercase">
            Built by Pijush Das © 2026. Inspired by the visual and structural clarity of Steve Jobs.
          </p>
          <p className="mt-2 font-sans text-xs text-zinc-500 dark:text-zinc-400 max-w-md mx-auto leading-relaxed">
            "We're here to put a dent in the universe. Otherwise, why else even be here?"
          </p>
        </div>
      </footer>

    </div>
  );
}
