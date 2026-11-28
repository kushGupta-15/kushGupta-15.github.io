import React from 'react';
import { Briefcase, GraduationCap, Award, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { useLiveStats } from '../context/StatsContext';

export default function Experience() {
  const { experience = [], education, achievements } = PORTFOLIO_DATA;
  const { stats, isLive } = useLiveStats();

  return (
    <section id="experience" className="py-20 border-b border-slate-200 dark:border-slate-800/80 transition-colors">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Section Header */}
        <div className="space-y-2">
          <h2 className="font-mono text-xs font-semibold tracking-widest text-accent-600 dark:text-accent-400 uppercase">
            Trajectory
          </h2>
          <p className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
            Experience, Education & Milestones
          </p>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-xl">
            Industry engineering experience, academic background at IIIT Una, and competitive algorithmic milestones.
          </p>
        </div>

        {/* 1. Work Experience Timeline */}
        {experience.length > 0 && (
          <div className="space-y-6">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-accent-600 dark:text-accent-400" />
              <span>Work Experience</span>
            </h3>

            <div className="relative pl-6 sm:pl-8 border-l border-slate-200 dark:border-slate-800 space-y-8">
              {experience.map((exp, idx) => (
                <div key={idx} className="relative group">
                  {/* Timeline Node */}
                  <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-3.5 h-3.5 rounded-full border-2 border-white dark:border-slate-950 bg-accent-600 dark:bg-accent-400" />

                  <div className="p-5 sm:p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs">
                      <span className="font-semibold text-accent-600 dark:text-accent-400 text-xs sm:text-sm">
                        {exp.role}
                      </span>
                      <span className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400 font-mono text-[11px]">
                        <Calendar className="w-3.5 h-3.5" />
                        {exp.period}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-700 dark:text-slate-300">
                      <span className="font-semibold text-slate-900 dark:text-white">{exp.company}</span>
                      {exp.location && (
                        <>
                          <span>•</span>
                          <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
                            <MapPin className="w-3 h-3" />
                            {exp.location}
                          </span>
                        </>
                      )}
                      {exp.type && (
                        <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 font-medium border border-emerald-500/20">
                          {exp.type}
                        </span>
                      )}
                    </div>

                    <ul className="space-y-1.5 pt-2 border-t border-slate-100 dark:border-slate-800/80">
                      {exp.highlights.map((h, i) => (
                        <li key={i} className="text-sm text-slate-600 dark:text-slate-400 flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>

                    {exp.tech && exp.tech.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {exp.tech.map((t, i) => (
                          <span
                            key={i}
                            className="px-2 py-0.5 rounded text-[11px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 2. Education Timeline */}
        <div className="space-y-6">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-2">
            <GraduationCap className="w-4 h-4 text-accent-600 dark:text-accent-400" />
            <span>Academic Background</span>
          </h3>

          <div className="relative pl-6 sm:pl-8 border-l border-slate-200 dark:border-slate-800 space-y-8">
            {education.map((edu, idx) => (
              <div key={idx} className="relative group">
                {/* Timeline Node */}
                <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-3.5 h-3.5 rounded-full border-2 border-white dark:border-slate-950 bg-accent-600 dark:bg-accent-400" />

                <div className="p-5 sm:p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs space-y-2.5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs">
                    <span className="font-semibold text-accent-600 dark:text-accent-400 text-xs sm:text-sm">
                      {edu.degree}
                    </span>
                    <span className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400 font-mono text-[11px]">
                      <Calendar className="w-3.5 h-3.5" />
                      {edu.period}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-700 dark:text-slate-300">
                    <span className="font-semibold text-slate-900 dark:text-white">{edu.institution}</span>
                    <span>•</span>
                    <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 font-medium text-slate-700 dark:text-slate-300">
                      Score: {edu.score}
                    </span>
                  </div>

                  <ul className="space-y-1.5 pt-2 border-t border-slate-100 dark:border-slate-800/80">
                    {edu.highlights.map((h, i) => (
                      <li key={i} className="text-sm text-slate-600 dark:text-slate-400 flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 2. Technical Milestones & Honors */}
        <div className="space-y-6">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-2">
            <Award className="w-4 h-4 text-accent-600 dark:text-accent-400" />
            <span>Competitive Milestones & Leadership</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {achievements.map((item, idx) => {
              let title = item.title;
              let metric = item.metric;
              let description = item.description;
              let badge = item.badge;
              let isAchievementLive = false;

              if (item.liveKey === 'leetcode') {
                const badgeName = stats.leetcode.badge || 'Knight';
                title = `${stats.leetcode.totalSolved}+ DSA Problems Solved & ${badgeName} on LeetCode`;
                metric = `Rating: ${stats.leetcode.rating} • Top ${stats.leetcode.topPercentage}`;
                description = `Solved over ${stats.leetcode.totalSolved} algorithmic challenges across LeetCode (${stats.leetcode.easySolved} Easy, ${stats.leetcode.mediumSolved} Medium, ${stats.leetcode.hardSolved} Hard). Reached ${badgeName} rank on LeetCode in the top ${stats.leetcode.topPercentage} of global contest participants.`;
                badge = `${badgeName} (${stats.leetcode.rating})`;
                isAchievementLive = isLive;
              }

              return (
                <div
                  key={idx}
                  className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs space-y-3 flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="flex items-center gap-1.5">
                      <div className="inline-flex px-2 py-0.5 rounded text-[11px] font-semibold bg-accent-50 dark:bg-accent-950/60 text-accent-700 dark:text-accent-400 border border-accent-200/50 dark:border-accent-800/50">
                        {badge}
                      </div>
                      {isAchievementLive && (
                        <span
                          className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20"
                          title="Live synced from LeetCode"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                          Live
                        </span>
                      )}
                    </div>
                    <h4 className="font-bold text-sm text-slate-900 dark:text-white leading-snug">
                      {title}
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      {description}
                    </p>
                  </div>

                  <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800">
                    {metric}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
