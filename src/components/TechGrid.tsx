import React, { useState } from 'react';
import { SKILL_CATEGORIES } from '../data';
import { Search, Code2, Binary, Cpu, BookOpen, Star } from 'lucide-react';

export default function TechGrid() {
  const [searchQuery, setSearchQuery] = useState('');

  const getIcon = (name: string) => {
    switch (name) {
      case 'Code2': return <Code2 className="h-5 w-5 text-zinc-900 dark:text-white" />;
      case 'Binary': return <Binary className="h-5 w-5 text-zinc-900 dark:text-white" />;
      case 'Cpu': return <Cpu className="h-5 w-5 text-zinc-900 dark:text-white" />;
      case 'BookOpen': return <BookOpen className="h-5 w-5 text-zinc-900 dark:text-white" />;
      default: return <Code2 className="h-5 w-5 text-zinc-400 dark:text-zinc-500" />;
    }
  };

  // List of high-impact skills that power core projects to highlight with a small star
  const HIGHLIGHTED_SKILLS = ["Python", "TensorFlow", "SQL", "Power BI", "Node.js", "MySQL", "DAX", "Librosa"];

  return (
    <div className="space-y-6 font-sans">
      
      {/* Header and Filter */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <span className="font-mono text-xs font-semibold text-zinc-400 dark:text-zinc-500 uppercase">
            Technical Matrix
          </span>
          <h2 className="font-display text-2xl font-bold tracking-tight text-zinc-900 dark:text-white">
            Engineered Capabilities
          </h2>
        </div>

        {/* Search bar */}
        <div className="relative w-full sm:w-72">
          <Search className="absolute top-2.5 left-3 h-4 w-4 text-zinc-400" />
          <input
            id="search-skills"
            type="text"
            placeholder="Search languages, tools, models..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-full border border-zinc-200 bg-white py-2 pl-9 pr-4 text-xs text-zinc-800 placeholder-zinc-400 focus:border-zinc-900 focus:outline-none focus:ring-1 focus:ring-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:focus:border-white dark:focus:ring-white"
          />
        </div>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {SKILL_CATEGORIES.map((cat) => {
          const filteredSkills = cat.skills.filter(s =>
            s.toLowerCase().includes(searchQuery.toLowerCase())
          );

          if (filteredSkills.length === 0) return null;

          return (
            <div
              key={cat.title}
              className="group rounded-2xl border bg-white p-6 shadow-xs transition-all duration-300 border-zinc-100 hover:shadow-xs hover:border-zinc-300/80 dark:bg-zinc-950 dark:border-zinc-900 dark:hover:border-zinc-800"
            >
              <div className="flex items-center space-x-3 border-b border-zinc-100 pb-4 dark:border-zinc-900">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-50 dark:bg-zinc-900">
                  {getIcon(cat.iconName)}
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-zinc-900 dark:text-white">
                    {cat.title}
                  </h3>
                  <span className="font-mono text-[9px] font-medium text-zinc-400 dark:text-zinc-500 uppercase tracking-wide">
                    {filteredSkills.length} Technical Units
                  </span>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {filteredSkills.map((skill) => {
                  const isStarred = HIGHLIGHTED_SKILLS.includes(skill);
                  return (
                    <div
                      key={skill}
                      className={`flex items-center space-x-1 rounded-lg px-3 py-1.5 font-mono text-xs font-medium transition-all ${
                        isStarred
                          ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-950 font-semibold border border-zinc-800 dark:border-zinc-200'
                          : 'bg-zinc-50 text-zinc-600 hover:bg-zinc-100 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800/80'
                      }`}
                    >
                      {isStarred && <Star className="h-3 w-3 fill-current text-white dark:text-zinc-950" />}
                      <span>{skill}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      <div className="rounded-xl border border-dashed border-zinc-200 bg-zinc-50/50 p-4 text-center dark:border-zinc-800/60 dark:bg-zinc-950/30">
        <p className="font-sans text-xs text-zinc-500 dark:text-zinc-400 leading-normal">
          Highlighted items with a <Star className="inline h-3 w-3 fill-current text-zinc-400 dark:text-zinc-500 mx-0.5" /> represent key architecture blocks utilized extensively across active neural net classifiers and enterprise full-stack deployments.
        </p>
      </div>

    </div>
  );
}
