import React from 'react';
import { Sparkles, Layout, Presentation, Sun, Moon, Github, Linkedin, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../data';
import { ThemeType } from '../types';

interface HeaderProps {
  theme: ThemeType;
  toggleTheme: () => void;
  isKeynoteMode: boolean;
  setIsKeynoteMode: (val: boolean) => void;
}

export default function Header({
  theme,
  toggleTheme,
  isKeynoteMode,
  setIsKeynoteMode,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b backdrop-blur-md transition-colors duration-300 border-zinc-100 bg-white/80 dark:border-zinc-900 dark:bg-zinc-950/80">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Logo / Title */}
        <div className="flex items-center space-x-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-900 text-white transition-transform duration-300 hover:scale-105 dark:bg-white dark:text-black">
            <span className="font-display font-bold text-base"></span>
          </div>
          <div className="flex flex-col">
            <span className="font-display text-sm font-semibold tracking-tighter uppercase text-zinc-900 dark:text-white">
              Pijush
            </span>
            <span className="font-sans text-[9px] font-bold tracking-widest text-zinc-400 dark:text-zinc-500 uppercase">
              Web & Data Craft
            </span>
          </div>
        </div>

        {/* Navigation Actions */}
        <div className="flex items-center space-x-3">
          
          {/* Mode Switcher */}
          <div className="flex items-center rounded-full bg-zinc-100 p-1 dark:bg-zinc-900">
            <button
              id="toggle-bento-mode"
              onClick={() => setIsKeynoteMode(false)}
              className={`flex items-center space-x-1.5 rounded-full px-3 py-1 text-xs font-medium transition-all duration-300 ${
                !isKeynoteMode
                  ? 'bg-white text-zinc-950 shadow-xs dark:bg-zinc-950 dark:text-white'
                  : 'text-zinc-400 hover:text-zinc-900 dark:text-zinc-500 dark:hover:text-white'
              }`}
              title="Switch to Developer Bento View"
            >
              <Layout className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Bento Grid</span>
            </button>
            <button
              id="toggle-keynote-mode"
              onClick={() => setIsKeynoteMode(true)}
              className={`flex items-center space-x-1.5 rounded-full px-3 py-1 text-xs font-medium transition-all duration-300 ${
                isKeynoteMode
                  ? 'bg-white text-zinc-950 shadow-xs dark:bg-zinc-950 dark:text-white'
                  : 'text-zinc-400 hover:text-zinc-900 dark:text-zinc-500 dark:hover:text-white'
              }`}
              title="Switch to Steve Jobs Keynote Presentation"
            >
              <Presentation className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Keynote Presentation</span>
            </button>
          </div>

          {/* Theme Toggle */}
          <button
            id="toggle-theme"
            onClick={toggleTheme}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-100 text-zinc-700 transition-colors hover:bg-zinc-200 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
            aria-label="Toggle Theme"
          >
            {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          </button>

          {/* Contact Shortcuts */}
          <div className="hidden items-center space-x-1 border-l pl-3 border-zinc-200 dark:border-zinc-800 md:flex">
            <a
              href={`https://${PERSONAL_INFO.github}`}
              target="_blank"
              referrerPolicy="no-referrer"
              rel="noopener noreferrer"
              className="flex h-8 w-8 items-center justify-center rounded-full text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-500 dark:hover:bg-zinc-900 dark:hover:text-white"
              title="GitHub Profile"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={`https://${PERSONAL_INFO.linkedin}`}
              target="_blank"
              referrerPolicy="no-referrer"
              rel="noopener noreferrer"
              className="flex h-8 w-8 items-center justify-center rounded-full text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-500 dark:hover:bg-zinc-900 dark:hover:text-white"
              title="LinkedIn Profile"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="flex h-8 w-8 items-center justify-center rounded-full text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-500 dark:hover:bg-zinc-900 dark:hover:text-white"
              title="Send Email"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>

        </div>
      </div>
    </header>
  );
}
