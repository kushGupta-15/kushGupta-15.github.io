import React, { useState } from 'react';
import { ArrowRight, Download, Check, Copy, ExternalLink, MapPin } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { useLiveStats } from '../context/StatsContext';

export default function Hero() {
  const { profile } = PORTFOLIO_DATA;
  const { stats, isLive } = useLiveStats();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const dynamicBio = profile.bio
    .replace('1971', stats.leetcode.rating)
    .replace('800+', `${stats.leetcode.totalSolved}+`);

  return (
    <section id="hero" className="py-20 md:py-28 border-b border-slate-200 dark:border-slate-800/80 transition-colors">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Availability Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span>{profile.status}</span>
        </div>

        {/* Main Header / Title */}
        <div className="space-y-4">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.1]">
            Kush Gupta
          </h1>
          <p className="text-xl sm:text-2xl font-medium text-slate-700 dark:text-slate-300">
            {profile.role}
          </p>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
            {dynamicBio}
          </p>
        </div>

        {/* Dual CTA Actions */}
        <div className="flex flex-wrap items-center gap-3 pt-2">
          {/* Primary View Projects */}
          <a
            href="#projects"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-indigo-600 dark:hover:bg-indigo-500 dark:hover:text-white transition-all shadow-xs"
          >
            <span>View Projects</span>
            <ArrowRight className="w-4 h-4" />
          </a>

          {/* Secondary View / Download Resume */}
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:border-slate-400 dark:hover:border-slate-600 transition-colors shadow-xs"
            title="View / Download latest Resume PDF from Google Drive"
          >
            <Download className="w-4 h-4 text-slate-500 dark:text-slate-400" />
            <span>Resume (PDF)</span>
          </a>

          {/* Quick Copy Email Pill */}
          <button
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-800 bg-slate-100/80 dark:bg-slate-900/80 text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-700 transition-colors"
            title="Click to copy email address"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-500" />
                <span className="text-emerald-600 dark:text-emerald-400 font-semibold">Email Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-slate-400" />
                <span>{profile.email}</span>
              </>
            )}
          </button>
        </div>

        {/* Key Metrics / Credibility Indicators */}
        <div className="pt-8 border-t border-slate-200 dark:border-slate-800/80 grid grid-cols-2 sm:grid-cols-4 gap-6">
          {profile.metrics.map((metric, idx) => {
            let displayVal = metric.value;
            let displayDetail = metric.detail;
            let isMetricLive = false;

            if (metric.liveKey === 'rating') {
              displayVal = stats.leetcode.rating;
              displayDetail = `${stats.leetcode.badge || 'Knight'} Tier (Top ${stats.leetcode.topPercentage} Global)`;
              isMetricLive = isLive;
            } else if (metric.liveKey === 'solved') {
              displayVal = `${stats.leetcode.totalSolved}+`;
              displayDetail = `LeetCode (${stats.leetcode.easySolved}E • ${stats.leetcode.mediumSolved}M • ${stats.leetcode.hardSolved}H)`;
              isMetricLive = isLive;
            }

            return (
              <div key={idx} className="space-y-1">
                <div className="flex items-center gap-1.5">
                  <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                    {displayVal}
                  </span>
                  {isMetricLive && (
                    <span
                      className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20"
                      title="Live synced from LeetCode"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      Live
                    </span>
                  )}
                </div>
                <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {metric.label}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  {displayDetail}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
