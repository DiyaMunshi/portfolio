import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, Github, ExternalLink, ShieldCheck, CheckCircle2, Terminal, Cpu, FileCode2, Layers } from 'lucide-react';
import { notFound } from 'next/navigation';
import { getProjectBySlug, getProjects, getProjectIndex } from '@/lib/projects';

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }) {
  const project = getProjectBySlug(params.slug);

  if (!project) {
    return {
      title: 'Case File Not Found | Diya Munshi',
    };
  }

  return {
    title: `CASE #${String(project.slug === 'agrosense' ? 1 : project.slug === 'symptomai' ? 2 : project.slug === 'deadlock-detection' ? 3 : project.slug === 'pawsshelter' ? 4 : 5).padStart(3, '0')}: ${project.name} | Diya Munshi`,
    description: project.description,
  };
}

export default async function ProjectDetailPage({ params }) {
  const project = getProjectBySlug(params.slug);

  if (!project) {
    notFound();
  }

  const allProjects = await getProjects();
  const index = getProjectIndex(params.slug);
  const previousProject = index > 0 ? allProjects[index - 1] : null;
  const nextProject = index < allProjects.length - 1 ? allProjects[index + 1] : null;

  const isValidProjectLink = (value) => {
    if (typeof value !== 'string') return false;
    const normalized = value.trim().toLowerCase();
    return normalized !== '' && !['add_later', 'add_github_url_here', 'add_demo_url_here'].includes(normalized);
  };

  const hasGithub = isValidProjectLink(project.github);
  const hasDemo = isValidProjectLink(project.demo);
  const hasImage = Boolean(project.image && project.image !== 'ADD_PROJECT_IMAGE_HERE');

  const caseNumber = String(index + 1).padStart(3, '0');

  return (
    <main className="section-shell">
      <div className="container-shell">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center justify-between font-mono-code text-xs">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition"
          >
            <ArrowLeft size={14} /> Back to Case Archive
          </Link>
          <span className="text-slate-500 uppercase tracking-widest text-[10px]">
            CONFIDENTIAL CASE DOSSIER
          </span>
        </div>

        {/* Dossier Header */}
        <div className="mt-6 dossier-case-header has-crosshairs">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4 font-mono-code text-[10px]">
            <div className="flex items-center gap-2">
              <span className="case-label text-[9px]">{project.category}</span>
              <span className="text-sky-300 font-semibold tracking-widest">
                CASE FILE #{caseNumber}
              </span>
            </div>
            <span className="verified-stamp text-[9px]">
              <CheckCircle2 size={11} /> {project.status ? project.status.toUpperCase() : 'VERIFIED SYSTEM'}
            </span>
          </div>

          <div className="mt-5">
            <span className="font-mono-code text-[10px] uppercase tracking-[0.24em] text-slate-400">
              SUBJECT: {project.name.toUpperCase()}
            </span>
            <h1 className="mt-2 max-w-4xl text-3xl font-semibold tracking-[-0.04em] text-white sm:text-5xl">
              {project.title}
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-8 text-slate-200 sm:text-lg">
              {project.description}
            </p>
          </div>

          {/* Quick Technical Stack Badges */}
          <div className="mt-6 flex flex-wrap gap-2 pt-4 border-t border-white/10 font-mono-code">
            {project.technologies.map((tech) => (
              <span key={tech} className="evidence-chip text-[10px] px-2.5 py-1">
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* SECTION: OBJECTIVE & THEMATIC EVIDENCE VISUAL */}
        <div className="mt-10 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          {/* Objective / Case Summary Document */}
          <div className="dossier-document has-crosshairs flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-3 font-mono-code text-[10px]">
                <span className="case-label text-[9px]">CASE SUMMARY // OBJECTIVE</span>
                <span className="text-slate-400">REF: DOC-{caseNumber}-OBJ</span>
              </div>

              <div className="mt-6 space-y-4 text-slate-200">
                <div>
                  <h3 className="font-mono-code text-xs uppercase tracking-[0.2em] text-sky-300">
                    PROBLEM STATEMENT
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-slate-300">
                    {project.caseStudy.problem}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10">
                  <h3 className="font-mono-code text-xs uppercase tracking-[0.2em] text-sky-300">
                    ARCHITECTURAL OBJECTIVE
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-slate-300">
                    {project.caseStudy.overview}
                  </p>
                </div>
              </div>
            </div>

            {/* Case Telemetry Matrix */}
            <div className="mt-6 space-y-2 border-t border-white/10 pt-4 font-mono-code text-xs">
              <div className="evidence-row"><span>INVESTIGATION</span><strong>{project.category}</strong></div>
              <div className="evidence-row"><span>CORE STACK</span><strong className="text-sky-200">{project.technologies.slice(0, 3).join(' • ')}</strong></div>
              <div className="evidence-row"><span>SYSTEM OUTCOME</span><strong className="text-emerald-300">Verified &amp; Operational</strong></div>
            </div>
          </div>

          {/* Thematic Evidence Visual Console */}
          {hasImage && (
            <div className="dossier-board has-crosshairs flex flex-col justify-between">
              <div>
                <div className="dossier-board__header">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-sky-400" />
                    <span className="font-mono-code text-[10px] uppercase tracking-[0.22em] text-slate-300">
                      THEMATIC FORENSIC ARTIFACT // #{caseNumber}
                    </span>
                  </div>
                  <span className="verified-stamp text-[9px]">EVIDENCE RECORD</span>
                </div>

                <div className="dossier-board__image-wrap relative">
                  <div className="scanline-beam" />
                  <Image
                    src={project.image}
                    alt={`Forensic evidence visual for ${project.name}`}
                    width={1200}
                    height={675}
                    priority
                    className="w-full h-auto object-cover rounded-lg"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070a12] via-transparent to-transparent opacity-60" />
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between font-mono-code text-[10px] text-slate-400 border-t border-white/10 pt-3">
                <span className="text-sky-300">ARTIFACT: {project.name.toUpperCase()}</span>
                <span>SCHEMATIC // ACCREDITED</span>
              </div>
            </div>
          )}
        </div>

        {/* SECTION: INVESTIGATION APPROACH & IMPLEMENTATION ANALYSIS */}
        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          {/* Approach */}
          <div className="dossier-document has-crosshairs">
            <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-3 font-mono-code text-[10px]">
              <span className="case-label text-[9px]">INVESTIGATION METHODOLOGY</span>
              <span className="text-slate-400">APPROACH</span>
            </div>
            <h2 className="mt-4 text-xl font-semibold text-white">System Design &amp; Strategy</h2>
            <p className="mt-3 text-sm leading-7 text-slate-300">
              {project.caseStudy.approach}
            </p>
          </div>

          {/* Implementation Analysis */}
          <div className="dossier-document has-crosshairs">
            <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-3 font-mono-code text-[10px]">
              <span className="case-label text-[9px]">FORENSIC ANALYSIS</span>
              <span className="text-slate-400">IMPLEMENTATION</span>
            </div>
            <h2 className="mt-4 text-xl font-semibold text-white">Engineering Architecture</h2>
            <p className="mt-3 text-sm leading-7 text-slate-300">
              {project.caseStudy.implementation}
            </p>
          </div>
        </div>

        {/* SECTION: MY CONTRIBUTION & SYSTEM FINDINGS / VERDICT */}
        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          {/* Role & Contributions */}
          <div className="dossier-document has-crosshairs">
            <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-3 font-mono-code text-[10px]">
              <span className="case-label text-[9px]">ENGINEER ROLE</span>
              <span className="text-slate-400">DIYA MUNSHI</span>
            </div>
            <h2 className="mt-4 text-xl font-semibold text-white">My Specific Contribution</h2>
            <ul className="mt-4 space-y-2.5 font-mono-code text-xs text-slate-300">
              {project.contribution?.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-sky-400 font-bold">[{String(idx + 1).padStart(2, '0')}]</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Verdict & Outcomes */}
          <div className="dossier-document has-crosshairs flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-3 font-mono-code text-[10px]">
                <span className="case-label text-[9px]">FINAL VERDICT</span>
                <span className="text-slate-400">OUTCOME</span>
              </div>
              <h2 className="mt-4 text-xl font-semibold text-white">Investigation Verdict &amp; Results</h2>
              <p className="mt-3 text-sm leading-7 text-slate-300">
                {project.caseStudy.results}
              </p>

              {/* Key Features List */}
              <div className="mt-6 pt-4 border-t border-white/10">
                <p className="font-mono-code text-[10px] uppercase tracking-[0.2em] text-slate-400">
                  SYSTEM CAPABILITIES VERIFIED
                </p>
                <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2 font-mono-code text-xs text-slate-300">
                  {project.features.slice(0, 6).map((feature) => (
                    <div key={feature} className="flex items-center gap-1.5">
                      <CheckCircle2 size={12} className="text-emerald-400 shrink-0" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Action Links */}
            <div className="mt-6 flex flex-wrap items-center gap-3 pt-4 border-t border-white/10 font-mono-code">
              {hasGithub && (
                <Link
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-xs text-white hover:border-sky-400/40 hover:text-sky-100 transition"
                >
                  <Github size={14} /> Review Source Code
                </Link>
              )}
              {hasDemo && (
                <Link
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-sky-400/40 bg-sky-500/10 px-4 py-2 text-xs font-semibold text-sky-100 hover:bg-sky-500/20 transition"
                >
                  <ExternalLink size={14} /> Open Live System
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Pagination */}
        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between font-mono-code text-xs">
          {previousProject ? (
            <Link
              href={`/projects/${previousProject.slug}`}
              className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition"
            >
              <ArrowLeft size={14} /> Previous Case File ({previousProject.name})
            </Link>
          ) : (
            <span className="text-slate-600">First Case File in Archive</span>
          )}

          {nextProject ? (
            <Link
              href={`/projects/${nextProject.slug}`}
              className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition"
            >
              Next Case File ({nextProject.name}) <ArrowRight size={14} />
            </Link>
          ) : (
            <span className="text-slate-600">End of Documented Archive</span>
          )}
        </div>
      </div>
    </main>
  );
}
