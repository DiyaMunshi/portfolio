'use client';

import { useState } from 'react';
import ProjectCard from '@/components/ProjectCard';

const categories = ['All Cases', 'AI / ML', 'Full Stack', 'Systems', 'Data'];

export default function ProjectFilter({ projects }) {
  const [activeFilter, setActiveFilter] = useState('All Cases');

  const filteredProjects =
    activeFilter === 'All Cases'
      ? projects
      : projects.filter((project) => {
          if (activeFilter === 'Full Stack') {
            return project.category.includes('Full Stack') || project.category === 'AI / Full Stack' || project.category === 'ML / Full Stack';
          }
          if (activeFilter === 'AI / ML') {
            return project.category.includes('AI') || project.category.includes('ML');
          }
          if (activeFilter === 'Data') {
            return project.category.includes('Data') || project.technologies.some((t) => ['Pandas', 'NumPy', 'SQL', 'SQLite'].includes(t));
          }
          return project.category === activeFilter;
        });

  return (
    <div>
      {/* Classification Drawer Tabs */}
      <div className="mb-8 flex flex-wrap items-center gap-2.5 font-mono-code">
        <span className="text-[10px] uppercase tracking-[0.22em] text-slate-500 mr-2">
          FILTER ARCHIVE:
        </span>
        {categories.map((category) => {
          const isActive = activeFilter === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setActiveFilter(category)}
              className={`rounded-lg border px-3.5 py-1.5 text-xs uppercase tracking-[0.14em] transition ${
                isActive
                  ? 'border-sky-400 bg-sky-500/15 text-sky-200 font-semibold shadow-[0_0_15px_rgba(56,189,248,0.15)]'
                  : 'border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/20 hover:text-white'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Case Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredProjects.length > 0 ? (
          filteredProjects.map((project) => <ProjectCard key={project.slug} project={project} />)
        ) : (
          <div className="col-span-full rounded-2xl border border-dashed border-white/10 bg-white/[0.02] p-10 text-center font-mono-code text-slate-400">
            [NO CASE FILES MATCH THIS CRITERIA IN ARCHIVE]
          </div>
        )}
      </div>
    </div>
  );
}
