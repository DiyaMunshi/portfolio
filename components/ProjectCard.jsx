import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, Github, ExternalLink, ShieldCheck } from 'lucide-react';

export default function ProjectCard({ project }) {
  const isValidProjectLink = (value) => {
    if (typeof value !== 'string') return false;
    const normalized = value.trim().toLowerCase();
    return normalized !== '' && !['add_later', 'add_github_url_here', 'add_demo_url_here'].includes(normalized);
  };

  const hasGithub = isValidProjectLink(project.github);
  const hasDemo = isValidProjectLink(project.demo);
  const hasImage = Boolean(project.image && project.image !== 'ADD_PROJECT_IMAGE_HERE');

  const caseNumberMap = {
    agrosense: '001',
    symptomai: '002',
    'deadlock-detection': '003',
    pawsshelter: '004',
    caloriecoach: '005',
  };

  const caseNum = caseNumberMap[project.slug] || '001';

  return (
    <article className="case-sheet group flex flex-col justify-between">
      <div>
        {/* Header Metadata Strip */}
        <div className="case-sheet__meta">
          <div className="flex items-center justify-between gap-3">
            <span className="case-label text-[9px]">{project.category}</span>
            <span className="status-pill text-[9px] border-emerald-400/20 bg-emerald-500/10 text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              {project.status ? project.status.split('/')[0].trim().toUpperCase() : 'VERIFIED CASE'}
            </span>
          </div>

          <div className="mt-3 flex items-center justify-between gap-3 font-mono-code text-[10px] uppercase tracking-[0.24em] text-slate-400">
            <span className="text-sky-300 font-semibold">CASE #{caseNum}</span>
            <span className="text-slate-300">{project.name}</span>
          </div>
        </div>

        {/* Thematic Evidence Visual Preview */}
        {hasImage && (
          <div className="case-sheet__preview relative">
            <div className="scanline-beam opacity-40" />
            <Image
              src={project.image}
              alt={`Forensic evidence visual for ${project.name}`}
              width={600}
              height={338}
              className="w-full h-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090d16] via-transparent to-transparent opacity-70" />
            <div className="absolute bottom-2 left-3 right-3 flex items-center justify-between font-mono-code text-[8px] text-slate-400">
              <span className="bg-black/70 px-1.5 py-0.5 rounded border border-white/10 text-sky-200">
                EVD-REF #{caseNum}
              </span>
              <span className="bg-black/70 px-1.5 py-0.5 rounded border border-white/10 text-slate-300">
                VERIFIED
              </span>
            </div>
          </div>
        )}

        {/* Body Description & Evidence Stack */}
        <div className="case-sheet__body">
          <h3 className="text-xl font-semibold tracking-[-0.03em] text-white group-hover:text-sky-200 transition">
            {project.title}
          </h3>
          <p className="mt-2.5 text-xs leading-6 text-slate-300 line-clamp-3">
            {project.description}
          </p>

          <div className="mt-4 border-t border-white/10 pt-3">
            <p className="font-mono-code text-[9px] uppercase tracking-[0.24em] text-slate-400">EVIDENCE STACK</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {project.technologies.slice(0, 4).map((tech) => (
                <span key={tech} className="evidence-chip text-[9px] px-2 py-0.5">
                  {tech}
                </span>
              ))}
              {project.technologies.length > 4 && (
                <span className="font-mono-code text-[9px] text-slate-500 self-center pl-1">
                  +{project.technologies.length - 4} more
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Action Footer */}
      <div className="p-4 pt-0">
        <div className="flex flex-wrap items-center gap-2 border-t border-white/10 pt-3.5">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 rounded-lg border border-sky-400/30 bg-sky-500/10 px-3 py-1.5 font-mono-code text-[10px] font-semibold uppercase tracking-[0.14em] text-sky-100 hover:bg-sky-500/20"
          >
            Open Dossier <ArrowUpRight size={13} />
          </Link>

          {hasGithub && (
            <Link
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 font-mono-code text-[10px] text-slate-200 hover:border-white/20 hover:text-white"
            >
              <Github size={13} /> Source
            </Link>
          )}

          {hasDemo && (
            <Link
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 font-mono-code text-[10px] text-slate-200 hover:border-white/20 hover:text-white"
            >
              <ExternalLink size={13} /> Live Case
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
