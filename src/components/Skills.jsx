import React from 'react';
import { Terminal, Layout, Server, Sparkles } from 'lucide-react';
import { Reveal } from './Motion';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export default function Skills() {
  const { skills } = PORTFOLIO_DATA;

  const categories = [
    {
      title: "Languages",
      icon: Terminal,
      items: skills.languages,
      description: "Day-to-day languages, plus C++ for competitive programming.",
    },
    {
      title: "Frontend",
      icon: Layout,
      items: skills.frontend,
      description: "Component-driven UIs, server rendering and client state.",
    },
    {
      title: "Backend & Data",
      icon: Server,
      items: skills.backend,
      description: "APIs, WebSocket servers, and SQL and document databases.",
    },
    {
      title: "AI, Real-Time & Cloud",
      icon: Sparkles,
      items: skills.aiCloud,
      description: "Gemini integrations, peer-to-peer media, CRDT sync, payments and CI/CD.",
    },
  ];

  return (
    <section id="skills" className="py-20 border-b border-slate-200 dark:border-slate-800/80 transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="space-y-2">
          <h2 className="font-mono text-xs font-semibold tracking-widest text-accent-600 dark:text-accent-400 uppercase">
            Technical Stack
          </h2>
          <p className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
            Skills & Competencies
          </p>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-xl">
            The tools I've actually used in shipped projects.
          </p>
        </div>

        {/* Structured Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {categories.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <Reveal key={idx} delay={(idx % 2) * 80} className="flex">
              <div
                className="w-full p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs hover:border-slate-300 dark:hover:border-slate-700 transition-colors flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-2.5 text-slate-900 dark:text-white font-semibold text-sm">
                    <div className="w-7 h-7 rounded-md bg-slate-100 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 flex items-center justify-center text-slate-700 dark:text-slate-300">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span>{cat.title}</span>
                  </div>

                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    {cat.description}
                  </p>
                </div>

                {/* Structured Tags */}
                <div className="flex flex-wrap gap-1.5 pt-4 mt-3 border-t border-slate-100 dark:border-slate-800">
                  {cat.items.map((item, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 rounded-md text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-500 transition-colors"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
              </Reveal>
            );
          })}
        </div>

      </div>
    </section>
  );
}
