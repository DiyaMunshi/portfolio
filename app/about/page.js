import Image from 'next/image';
import SectionHeading from '@/components/SectionHeading';
import { getEducation } from '@/lib/education';
import { Award, CheckCircle2, Cpu, Database, Eye, FileText, Layers, ShieldCheck, Terminal } from 'lucide-react';

const traits = [
  {
    tag: 'TRAIT-01',
    title: 'CURIOUS INVESTIGATOR',
    description: 'Relentlessly explores new paradigms across machine learning, system internals, distributed data, and algorithmic design.',
    icon: Eye,
  },
  {
    tag: 'TRAIT-02',
    title: 'PRAGMATIC BUILDER',
    description: 'Believes in learning through concrete systems architecture — transforming theoretical concepts into functional, deployed software.',
    icon: Terminal,
  },
  {
    tag: 'TRAIT-03',
    title: 'SYSTEMS-LEVEL THINKER',
    description: 'Analyzes problems from fundamental operating principles: algorithms, computational latency, data schemas, and resource graphs.',
    icon: Cpu,
  },
  {
    tag: 'TRAIT-04',
    title: 'USER-CENTERED ENGINEER',
    description: 'Designs intelligent tools and clinical/agricultural workflows to ensure high clarity, intuitive interaction, and real-world utility.',
    icon: Layers,
  },
];

export default function AboutPage() {
  const education = getEducation();

  return (
    <main className="section-shell">
      <div className="container-shell">
        <SectionHeading
          eyebrow="REPORT SECTION 01"
          sectionNumber="01"
          title="Subject profile."
          description="Detailed intelligence dossier on Diya Munshi — educational history, core analytical disciplines, behavioral patterns, and ongoing academic research."
        />

        {/* Primary Dossier Grid: Biography + Forensic Analysis Infographic */}
        <div className="mt-10 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          {/* Left Column: Narrative Dossier Document */}
          <div className="dossier-document has-crosshairs flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-3 font-mono-code text-[10px]">
                <span className="case-label text-[9px]">SUBJECT PROFILE // BIOGRAPHY</span>
                <span className="text-slate-400">ID: DM-87291-BIO</span>
              </div>

              <div className="mt-6 space-y-4 text-base leading-8 text-slate-200">
                <p>
                  I’m <strong className="text-white font-semibold">Diya Munshi</strong>, an MCA student at CHRIST (Deemed to be University), Bangalore, with an established academic foundation in Artificial Intelligence &amp; Data Science (BCA, 9.08 / 10 CGPA with Distinction from Graphic Era University).
                </p>
                <p>
                  My work centers on demystifying computational complexity. Whether untangling process resource deadlocks in operating systems, classifying foliar crop pathogens through deep convolutional networks, architecting clinical healthcare triage pipelines with generative models, or formulating personalized metabolic guidance — my goal is turning theoretical abstractions into tangible, dependable software that solves practical problems.
                </p>
                <p className="text-slate-300">
                  I approach software engineering through an investigative lens: diagnosing operational friction points, selecting the right mathematical and architectural tools, and building intuitive, robust full-stack applications that remain resilient under real-world constraints.
                </p>
              </div>
            </div>

            {/* Academic Highlights Strip */}
            <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-3 border-t border-white/10 pt-4 font-mono-code">
              <div className="rounded-lg bg-white/[0.03] border border-white/10 p-3">
                <span className="block text-[9px] uppercase tracking-[0.16em] text-slate-400">BCA CGPA</span>
                <span className="mt-1 block text-lg font-bold text-emerald-300">9.08 / 10</span>
              </div>
              <div className="rounded-lg bg-white/[0.03] border border-white/10 p-3">
                <span className="block text-[9px] uppercase tracking-[0.16em] text-slate-400">PRIMARY FIELD</span>
                <span className="mt-1 block text-xs font-bold text-sky-200">AI × DATA × WEB</span>
              </div>
              <div className="col-span-2 sm:col-span-1 rounded-lg bg-white/[0.03] border border-white/10 p-3">
                <span className="block text-[9px] uppercase tracking-[0.16em] text-slate-400">STATUS</span>
                <span className="mt-1 block text-xs font-bold text-white">MCA CANDIDATE</span>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Subject Analysis Artifact */}
          <div className="dossier-board has-crosshairs flex flex-col justify-between">
            <div>
              <div className="dossier-board__header">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  <span className="font-mono-code text-[10px] uppercase tracking-[0.22em] text-slate-300">
                    SUBJECT TELEMETRY MATRIX
                  </span>
                </div>
                <span className="verified-stamp text-[9px]">CONFIDENTIAL</span>
              </div>

              <div className="dossier-board__image-wrap relative">
                <div className="scanline-beam" />
                <Image
                  src="/images/subject-profile-analysis.jpg"
                  alt="Subject Profile Analysis Telemetry Visual"
                  width={1200}
                  height={675}
                  priority
                  className="w-full h-auto object-cover rounded-lg"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070a12] via-transparent to-transparent opacity-60" />
              </div>
            </div>

            {/* Subject Data Readout */}
            <div className="mt-4 space-y-2 border-t border-white/10 pt-3 font-mono-code text-xs">
              <div className="evidence-row"><span>SUBJECT</span><strong className="text-white">Diya Munshi</strong></div>
              <div className="evidence-row"><span>CURRENT STATUS</span><strong className="text-sky-200">MCA Student</strong></div>
              <div className="evidence-row"><span>INSTITUTION</span><strong>CHRIST University, Bangalore</strong></div>
              <div className="evidence-row"><span>BACKGROUND</span><strong>BCA — AI &amp; Data Science</strong></div>
              <div className="evidence-row"><span>ACADEMIC RECORD</span><strong className="text-emerald-300 font-bold">9.08 / 10 CGPA</strong></div>
              <div className="evidence-row"><span>PRIMARY FIELD</span><strong className="text-sky-300">AI × DATA × SOFTWARE</strong></div>
            </div>
          </div>
        </div>

        {/* Behavioral Analysis / Engineering Traits */}
        <div className="mt-14">
          <SectionHeading
            eyebrow="BEHAVIORAL PROFILE"
            sectionNumber="01-B"
            title="Investigative traits & engineering approach."
            description="Core operational philosophies observed across the subject’s software design decisions."
          />

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {traits.map((trait) => {
              const Icon = trait.icon;
              return (
                <div key={trait.title} className="dossier-card has-crosshairs group hover:border-sky-400/40 transition">
                  <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3 font-mono-code text-[9px]">
                    <span className="case-label text-[8px]">{trait.tag}</span>
                    <Icon size={15} className="text-sky-300" />
                  </div>
                  <h3 className="mt-4 font-mono-code text-xs font-bold uppercase tracking-[0.16em] text-white group-hover:text-sky-200 transition">
                    {trait.title}
                  </h3>
                  <p className="mt-2.5 text-xs leading-6 text-slate-300">
                    {trait.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Education Dossier Cards */}
        <div className="mt-16">
          <SectionHeading
            eyebrow="ACADEMIC DOSSIER"
            sectionNumber="01-C"
            title="Formal academic background."
            description="Curriculum records, specialized focus areas, and institutional verification."
          />

          <div className="mt-8 space-y-6">
            {education.map((item) => (
              <div key={item.title} className="dossier-document has-crosshairs">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between border-b border-white/10 pb-4">
                  <div>
                    <div className="flex items-center gap-2 font-mono-code text-[10px]">
                      <span className="case-label text-[9px]">
                        {item.type === 'current' ? 'CURRENT ASSIGNMENT' : 'COMPLETED DEGREE'}
                      </span>
                      <span className="text-slate-400">{item.duration}</span>
                    </div>

                    <h3 className="mt-3 text-2xl font-semibold text-white">{item.title}</h3>
                    <p className="mt-1 font-mono-code text-sm text-sky-200">{item.institution}</p>
                    <p className="text-xs text-slate-400">{item.location}</p>
                  </div>

                  {item.cgpa && (
                    <div className="rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-5 py-3 text-center shrink-0 font-mono-code">
                      <span className="block text-[9px] uppercase tracking-widest text-slate-300">FINAL GRADE</span>
                      <span className="text-xl font-bold text-emerald-300">CGPA: {item.cgpa}</span>
                    </div>
                  )}
                </div>

                {item.focus && (
                  <div className="mt-6">
                    <p className="font-mono-code text-[10px] uppercase tracking-[0.2em] text-slate-400">
                      ADVANCED CURRICULAR FOCUS
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {item.focus.map((topic) => (
                        <span key={topic} className="evidence-chip text-xs">
                          {topic}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {item.coursework && (
                  <div className="mt-6">
                    <p className="font-mono-code text-[10px] uppercase tracking-[0.2em] text-slate-400">
                      CORE COURSEWORK &amp; THEORY
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {item.coursework.map((course) => (
                        <span key={course} className="evidence-chip text-xs">
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
