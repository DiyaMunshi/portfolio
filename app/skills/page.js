import SectionHeading from '@/components/SectionHeading';
import { getSkills } from '@/lib/skills';
import { CheckCircle2, Cpu, Database, FileCode2, Layers, ShieldCheck, Terminal, Wrench } from 'lucide-react';

export const metadata = {
  title: 'Evidence Collected // Technical Toolkit | Diya Munshi',
  description:
    'Documented technical evidence sheets covering programming languages, AI/ML models, full-stack frameworks, database systems, and developer tools.',
};

export default function SkillsPage() {
  const skills = getSkills();

  const evidenceIcons = {
    PROGRAMMING: Terminal,
    'WEB DEVELOPMENT': Layers,
    'AI / MACHINE LEARNING': Cpu,
    DATA: Database,
    'DATABASE / BACKEND': Database,
    TOOLS: Wrench,
  };

  const evidenceMeta = {
    PROGRAMMING: { id: 'E-01', note: 'Compiled & Interpreted Languages' },
    'AI / MACHINE LEARNING': { id: 'E-02', note: 'Neural Networks & Computer Vision' },
    'WEB DEVELOPMENT': { id: 'E-03', note: 'Full-Stack Frameworks & APIs' },
    DATA: { id: 'E-04', note: 'Analytical Data Engines & Math' },
    'DATABASE / BACKEND': { id: 'E-05', note: 'Persistent Stores & REST Architectures' },
    TOOLS: { id: 'E-06', note: 'DevOps, Containers & Environments' },
  };

  return (
    <main className="section-shell">
      <div className="container-shell">
        <SectionHeading
          eyebrow="EVIDENCE COLLECTED"
          sectionNumber="03"
          title="Technical toolkit."
          description="Verified evidence sheets cataloging programming languages, neural network architectures, web frameworks, and persistence systems utilized across the subject’s case investigations."
        />

        {/* Evidence Sheets Grid */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skills.map((group, index) => {
            const meta = evidenceMeta[group.category] || {
              id: `E-${String(index + 1).padStart(2, '0')}`,
              note: 'Verified Technical Asset',
            };
            const Icon = evidenceIcons[group.category] || FileCode2;

            return (
              <div
                key={group.category}
                className="dossier-folder has-crosshairs flex flex-col justify-between group hover:border-sky-400/40 transition"
              >
                <div>
                  {/* Folder Tab Header */}
                  <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3">
                    <div className="flex items-center gap-2">
                      <span className="dossier-folder__label">{meta.id}</span>
                      <span className="font-mono-code text-[10px] uppercase tracking-wider text-slate-400">
                        {group.items.length} ITEMS
                      </span>
                    </div>
                    <Icon size={16} className="text-sky-300" />
                  </div>

                  {/* Category Title */}
                  <div className="mt-4">
                    <p className="font-mono-code text-[9px] uppercase tracking-[0.22em] text-slate-400">
                      {meta.note}
                    </p>
                    <h3 className="mt-1 text-base font-bold uppercase tracking-[0.14em] text-white group-hover:text-sky-200 transition">
                      {group.category}
                    </h3>
                  </div>

                  {/* Evidence Items List */}
                  <div className="mt-5 space-y-2">
                    {group.items.map((skill, sIdx) => (
                      <div
                        key={skill}
                        className="flex items-center justify-between rounded-lg border border-white/5 bg-white/[0.02] px-3 py-2 font-mono-code text-xs text-slate-200 group-hover:border-white/10 transition"
                      >
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] text-sky-400/80">#{String(sIdx + 1).padStart(2, '0')}</span>
                          <span>{skill}</span>
                        </div>
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer Stamp */}
                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-3 font-mono-code text-[9px] text-slate-500">
                  <span>STATUS: VERIFIED</span>
                  <span className="text-emerald-400 font-semibold">● ACTIVE USE</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
}
