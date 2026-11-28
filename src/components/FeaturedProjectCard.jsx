import React from 'react';
import { ExternalLink, ArrowRight, CheckCircle2 } from 'lucide-react';
import { GithubIcon } from './Icons';

// Large, side-by-side card for the flagship projects. `reverse` flips image/text sides.
export default function FeaturedProjectCard({ project, onSelect, reverse = false }) {
  return (
    <article className="group grid grid-cols-1 lg:grid-cols-5 overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs hover:border-slate-300 dark:hover:border-slate-700 hover:shadow-card-hover transition-all duration-200">
      {/* Screenshot */}
      <button
        type="button"
        onClick={() => onSelect(project)}
        className={`relative lg:col-span-3 aspect-[16/10] lg:aspect-auto lg:min-h-[340px] overflow-hidden bg-slate-100 dark:bg-slate-800 border-b lg:border-b-0 border-slate-200 dark:border-slate-800 cursor-pointer ${
          reverse ? 'lg:order-2 lg:border-l' : 'lg:border-r'
        }`}
        aria-label={`Open ${project.title} details`}
      >
        <img
          src={project.image}
          alt={`${project.title} screenshot`}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </button>

      {/* Content */}
      <div className="lg:col-span-2 flex flex-col justify-between gap-6 p-6 sm:p-8">
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
            <span className="font-mono text-[11px] uppercase tracking-wider text-accent-600 dark:text-accent-400 font-semibold">
              Featured · {project.category}
            </span>
            <span>{project.date}</span>
          </div>

          <div className="space-y-1.5">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
              {project.title}
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300">{project.tagline}</p>
          </div>

          <ul className="space-y-2">
            {project.highlights.slice(0, 3).map((point, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                <CheckCircle2 className="w-4 h-4 text-accent-600 dark:text-accent-400 shrink-0 mt-0.5" />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-1.5">
            {project.tech.slice(0, 6).map((t) => (
              <span
                key={t}
                className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200/60 dark:border-slate-700/60"
              >
                {t}
              </span>
            ))}
            {project.tech.length > 6 && (
              <span className="px-1.5 py-0.5 text-[11px] font-medium text-slate-400">+{project.tech.length - 6}</span>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-sm font-semibold">
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-accent-600 text-white hover:bg-accent-700 dark:bg-accent-500 dark:text-slate-950 dark:hover:bg-accent-400 transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Live Demo</span>
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-slate-400 dark:hover:border-slate-500 transition-colors"
            >
              <GithubIcon className="w-4 h-4" />
              <span>Code</span>
            </a>
          )}
          <button
            onClick={() => onSelect(project)}
            className="ml-auto inline-flex items-center gap-1 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
          >
            <span>Details</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </article>
  );
}
