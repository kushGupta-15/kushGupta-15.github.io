import React, { useState } from 'react';
import ProjectCard from './ProjectCard';
import FeaturedProjectCard from './FeaturedProjectCard';
import { Reveal } from './Motion';
import ProjectModal from './ProjectModal';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeModalProject, setActiveModalProject] = useState(null);

  const categories = ['All', ...new Set(PORTFOLIO_DATA.projects.map((p) => p.category))];

  const showAll = selectedCategory === 'All';
  const filteredProjects = showAll
    ? PORTFOLIO_DATA.projects
    : PORTFOLIO_DATA.projects.filter((p) => p.category === selectedCategory);

  // On the "All" view, flagship projects get large cards; the rest go in the grid.
  const featuredProjects = showAll ? filteredProjects.filter((p) => p.featured && p.image) : [];
  const gridProjects = filteredProjects.filter((p) => !featuredProjects.includes(p));

  return (
    <section id="projects" className="py-20 border-b border-slate-200 dark:border-slate-800/80 transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">

        {/* Section Header & Filters */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <h2 className="font-mono text-xs font-semibold tracking-widest text-accent-600 dark:text-accent-400 uppercase">
              Portfolio
            </h2>
            <p className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
              Featured Engineering Projects
            </p>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-xl">
              Production web applications, algorithmic game engines, distributed microservices, and applied AI systems.
            </p>
          </div>

          {/* Minimalist Segmented Filter Buttons */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-200/60 dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 text-xs">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-md font-medium transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white'
                }`}
              >
                {cat}
                {cat === 'All' && ` (${PORTFOLIO_DATA.projects.length})`}
              </button>
            ))}
          </div>
        </div>

        {/* Featured (large) cards */}
        {featuredProjects.length > 0 && (
          <div className="space-y-8">
            {featuredProjects.map((project, idx) => (
              <Reveal key={project.id}>
                <FeaturedProjectCard
                  project={project}
                  onSelect={setActiveModalProject}
                  reverse={idx % 2 === 1}
                />
              </Reveal>
            ))}
          </div>
        )}

        {featuredProjects.length > 0 && gridProjects.length > 0 && (
          <h3 className="pt-6 text-xl font-bold text-slate-900 dark:text-white tracking-tight">
            More projects
          </h3>
        )}

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {gridProjects.map((project, idx) => (
            <Reveal key={project.id} delay={(idx % 3) * 80} className="flex">
              <ProjectCard
                project={project}
                onSelect={setActiveModalProject}
              />
            </Reveal>
          ))}
        </div>

      </div>

      {/* Detail Modal */}
      {activeModalProject && (
        <ProjectModal
          project={activeModalProject}
          onClose={() => setActiveModalProject(null)}
        />
      )}
    </section>
  );
}
