import ProjectFilter from '@/components/ProjectFilter';
import SectionHeading from '@/components/SectionHeading';
import { fetchProjectsFromApi } from '@/lib/projects';
import { FolderGit2, ShieldCheck, Cpu, Database, Server } from 'lucide-react';

export const metadata = {
  title: 'Case Archive // 05 Cases Documented | Diya Munshi',
  description:
    'Complete digital investigation case archive of artificial intelligence models, systems simulations, and full-stack software built by Diya Munshi.',
};

export default async function ProjectsPage() {
  const projects = await fetchProjectsFromApi();

  return (
    <main className="section-shell">
      <div className="container-shell">
        {/* Archive Heading */}
        <SectionHeading
          eyebrow="CASE ARCHIVE"
          sectionNumber="02"
          title="05 cases documented."
          description="The subject’s work across AI/ML models, system-level problem solving, healthcare technology, smart agriculture, and full-stack web platforms organized as an investigation dossier."
        />

        {/* Forensic Archive Statistics Banner */}
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 font-mono-code">
          <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4 has-crosshairs">
            <span className="block text-[9px] uppercase tracking-widest text-slate-400">TOTAL CASES</span>
            <span className="mt-1 block text-2xl font-bold text-white">05 ACTIVE</span>
          </div>
          <div className="rounded-xl border border-sky-400/30 bg-sky-500/5 p-4 has-crosshairs">
            <span className="block text-[9px] uppercase tracking-widest text-sky-300">AI / ML MODELS</span>
            <span className="mt-1 block text-2xl font-bold text-sky-200">03 CASES</span>
          </div>
          <div className="rounded-xl border border-purple-400/30 bg-purple-500/5 p-4 has-crosshairs">
            <span className="block text-[9px] uppercase tracking-widest text-purple-300">FULL-STACK SYSTEMS</span>
            <span className="mt-1 block text-2xl font-bold text-purple-200">04 CASES</span>
          </div>
          <div className="rounded-xl border border-emerald-400/30 bg-emerald-500/5 p-4 has-crosshairs">
            <span className="block text-[9px] uppercase tracking-widest text-emerald-300">DEPLOYED LIVE</span>
            <span className="mt-1 block text-2xl font-bold text-emerald-200">04 LIVE</span>
          </div>
        </div>

        {/* Filter & Project Archive Grid */}
        <div className="mt-10">
          <ProjectFilter projects={projects} />
        </div>
      </div>
    </main>
  );
}
