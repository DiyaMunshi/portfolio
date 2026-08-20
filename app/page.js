import Link from 'next/link';
import Image from 'next/image';
import Hero from '@/components/Hero';
import SectionHeading from '@/components/SectionHeading';
import ProjectGrid from '@/components/ProjectGrid';
import CertificationCard from '@/components/CertificationCard';
import Timeline from '@/components/Timeline';
import { getProjects } from '@/lib/projects';
import { getCertifications } from '@/lib/certifications';
import { ArrowRight, CheckCircle2, FileSearch, ShieldCheck, Sparkles, Terminal, Cpu, Database } from 'lucide-react';

export default async function HomePage() {
  const projects = await getProjects();
  const certifications = await getCertifications();

  const findings = [
    {
      id: '01',
      title: 'AI + PRACTICAL APPLICATIONS',
      description: 'The investigation reveals a distinct engineering pattern: rather than treating machine learning as an isolated academic exercise, the subject consistently deploys models to address tangible human needs — identifying foliar crop diseases early in agriculture (AgroSense), augmenting clinical symptom assessment (SymptomAI), and calculating metabolic nutritional targets (CalorieCoach).',
      evidenceRef: 'EVD-AGRO-01 / EVD-SYMP-02',
    },
    {
      id: '02',
      title: 'FULL-STACK SYSTEMS ARCHITECTURE',
      description: 'Across multiple documented cases, the subject bridges user interfaces (React, Next.js, Vite, Tailwind CSS) with robust backend services, structured RESTful API contracts, authenticated sessions (JWT), and persistent storage engines (MongoDB, SQLite, MySQL). Systems are built for end-to-end operational resilience.',
      evidenceRef: 'EVD-PAWS-04 / EVD-SYMP-02',
    },
    {
      id: '03',
      title: 'SYSTEM-LEVEL PROBLEM SOLVING',
      description: 'The portfolio demonstrates algorithmic fluency beneath the interface layer — modeling complex operating system resource allocations, executing Depth-First Search (DFS) cycle detection algorithms on Wait-For Graphs to resolve deadlocks, and orchestrating low-level asynchronous filesystem logging.',
      evidenceRef: 'EVD-DEAD-03',
    },
    {
      id: '04',
      title: 'CONTINUOUS LEARNING & FORMAL RIGOR',
      description: 'Academic records (BCA CGPA: 9.08/10 with Distinction from Graphic Era University) combined with verified simulations and certifications (AWS Cloud Architecture, Deloitte Forensic Data Analytics, IBM Applied Data Science & AI, Politecnico di Milano Machine Learning at 97.25%) prove an unwavering commitment to engineering fundamentals.',
      evidenceRef: 'CRED-AWS / CRED-IBM / CRED-POLI',
    },
  ];

  return (
    <>
      {/* SECTION 00: HERO INVESTIGATION REPORT */}
      <Hero />

      {/* SECTION 01: SUBJECT PROFILE DOSSIER */}
      <section className="section-shell">
        <div className="container-shell">
          <SectionHeading
            eyebrow="REPORT SECTION 01 // SUBJECT PROFILE"
            sectionNumber="01"
            title="The Subject in focus."
            description="An examination into the academic trajectory, core disciplines, and engineering mindset of Diya Munshi — charting the journey from foundational AI & data science into practical full-stack software development."
          />

          <div className="mt-10 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            {/* Subject Overview Document */}
            <div className="dossier-document has-crosshairs flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-3 font-mono-code text-[10px]">
                  <span className="case-label text-[9px]">DOSSIER SUMMARY // BIOGRAPHY</span>
                  <span className="text-slate-400">REF: DM-PROFILE-2026</span>
                </div>

                <div className="mt-5 space-y-4 text-base leading-8 text-slate-200">
                  <p>
                    <strong className="text-white font-semibold">Diya Munshi</strong> is an MCA student at CHRIST (Deemed to be University), Bangalore, having graduated with Distinction in Artificial Intelligence &amp; Data Science (BCA, 9.08 / 10 CGPA from Graphic Era University).
                  </p>
                  <p>
                    Her work is defined by a central question: <em>How do we take powerful computational abstractions — convolutional neural networks, distributed graph algorithms, clinical triage decision matrices — and shape them into reliable software that people can actually use?</em>
                  </p>
                  <p className="text-slate-300">
                    The evidence highlights steady, deliberate mastery across Python, JavaScript, Machine Learning (TensorFlow, Keras, CNNs, MobileNetV2), full-stack web engineering (React, Next.js, Node.js, Express.js, Flask), and backend data persistence (MongoDB, SQLite, MySQL).
                  </p>
                </div>
              </div>

              {/* Verified Metrics Strip */}
              <div className="mt-6 grid grid-cols-2 gap-3 border-t border-white/10 pt-4 sm:grid-cols-4 font-mono-code text-center">
                <div className="rounded-lg bg-white/[0.03] border border-white/10 p-2.5">
                  <span className="block text-[9px] uppercase tracking-[0.16em] text-slate-400">ACADEMIC CGPA</span>
                  <span className="mt-1 block text-base font-bold text-emerald-300">9.08 / 10</span>
                </div>
                <div className="rounded-lg bg-white/[0.03] border border-white/10 p-2.5">
                  <span className="block text-[9px] uppercase tracking-[0.16em] text-slate-400">CASES SOLVED</span>
                  <span className="mt-1 block text-base font-bold text-sky-200">05 PROJECTS</span>
                </div>
                <div className="rounded-lg bg-white/[0.03] border border-white/10 p-2.5">
                  <span className="block text-[9px] uppercase tracking-[0.16em] text-slate-400">CURRENT DEGREE</span>
                  <span className="mt-1 block text-base font-bold text-white">MCA (2026+)</span>
                </div>
                <div className="rounded-lg bg-white/[0.03] border border-white/10 p-2.5">
                  <span className="block text-[9px] uppercase tracking-[0.16em] text-slate-400">VERIFIED CRED</span>
                  <span className="mt-1 block text-base font-bold text-purple-300">04 CERTS</span>
                </div>
              </div>
            </div>

            {/* Subject Analysis Visual Telemetry Artifact */}
            <div className="dossier-board has-crosshairs flex flex-col justify-between">
              <div>
                <div className="dossier-board__header">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-sky-400" />
                    <span className="font-mono-code text-[10px] uppercase tracking-[0.22em] text-slate-300">
                      SUBJECT ANALYSIS // INFOGRAPHIC
                    </span>
                  </div>
                  <span className="verified-stamp text-[9px]">ANALYZED</span>
                </div>

                <div className="dossier-board__image-wrap relative">
                  <div className="scanline-beam" />
                  <Image
                    src="/images/subject-profile-analysis.jpg"
                    alt="Subject Profile Analysis Infographic"
                    width={1200}
                    height={675}
                    className="w-full h-auto object-cover rounded-lg"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070a12] via-transparent to-transparent opacity-60" />
                </div>
              </div>

              {/* Subject Metadata Matrix */}
              <div className="mt-4 space-y-2 border-t border-white/10 pt-3">
                <div className="evidence-row"><span>INSTITUTION</span><strong>CHRIST University, Bangalore</strong></div>
                <div className="evidence-row"><span>PREVIOUS INSTITUTION</span><strong>Graphic Era University (BCA)</strong></div>
                <div className="evidence-row"><span>PRIMARY FIELD</span><strong className="text-sky-200">AI × DATA × SOFTWARE</strong></div>
                <div className="evidence-row"><span>CURRENT STATUS</span><strong className="text-emerald-300">● ACTIVE INVESTIGATION</strong></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 02: CASE ARCHIVE */}
      <section className="section-shell">
        <div className="container-shell">
          <SectionHeading
            eyebrow="CASE ARCHIVE // FIELD INQUIRIES"
            sectionNumber="02"
            title="05 cases documented."
            description="A curated archive of technical inquiries where theoretical concepts — computer vision, clinical triage, deadlock cycle recovery, relational schema persistence, and metabolic modeling — were engineered into working systems."
          />

          <div className="mt-10">
            <ProjectGrid projects={projects.slice(0, 3)} featured />
          </div>

          <div className="mt-10 flex justify-center">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-xl border border-sky-400/40 bg-sky-500/10 px-7 py-3.5 font-mono-code text-xs font-semibold uppercase tracking-[0.16em] text-sky-100 transition hover:bg-sky-500/20 hover:border-sky-300 shadow-[0_0_20px_rgba(56,189,248,0.12)]"
            >
              View Complete Case Archive (05 Files) <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 03: EVIDENCE COLLECTED (SKILLS TOOLKIT) */}
      <section className="section-shell">
        <div className="container-shell">
          <SectionHeading
            eyebrow="EVIDENCE COLLECTED // ARSENAL"
            sectionNumber="03"
            title="Technical toolkit & competencies."
            description="The verified programming languages, neural architectures, web frameworks, and data persistence engines repeatedly deployed throughout documented casework."
          />

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {[
              {
                label: 'E-01',
                name: 'PROGRAMMING',
                items: ['Python', 'JavaScript', 'C', 'Java'],
                focus: 'Core Execution Syntax',
              },
              {
                label: 'E-02',
                name: 'AI / ML',
                items: ['TensorFlow', 'Keras', 'MobileNetV2', 'Transfer Learning', 'CNNs', 'Decision Trees'],
                focus: 'Neural & Vision Inference',
              },
              {
                label: 'E-03',
                name: 'DEVELOPMENT',
                items: ['React', 'Next.js', 'Node.js', 'Express.js', 'Flask', 'REST APIs'],
                focus: 'Full-Stack Delivery Pipelines',
              },
              {
                label: 'E-04',
                name: 'DATA',
                items: ['Pandas', 'NumPy', 'SQL', 'Data Analytics', 'Decision Support'],
                focus: 'Quantitative Analysis & Truth',
              },
              {
                label: 'E-05',
                name: 'DATABASE / TOOLS',
                items: ['MongoDB', 'SQLite', 'MySQL', 'Git', 'Docker', 'VS Code', 'Jupyter'],
                focus: 'Persistence & DevOps Bedrock',
              },
            ].map((group) => (
              <div key={group.label} className="dossier-folder flex flex-col justify-between group hover:border-sky-400/40 transition">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="dossier-folder__label">{group.label}</span>
                    <span className="font-mono-code text-[9px] text-slate-500 uppercase">{group.focus}</span>
                  </div>

                  <p className="mt-4 font-mono-code text-[11px] font-bold uppercase tracking-[0.2em] text-white">
                    {group.name}
                  </p>

                  <div className="mt-4 space-y-2 font-mono-code text-xs text-slate-300">
                    {group.items.map((item) => (
                      <div
                        key={item}
                        className="flex items-center justify-between border-b border-white/5 pb-1.5 last:border-0 last:pb-0"
                      >
                        <span>{item}</span>
                        <span className="h-1 w-1 rounded-full bg-sky-400/60" />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-5 border-t border-white/10 pt-2 font-mono-code text-[9px] text-slate-500 uppercase tracking-widest">
                  VERIFIED ASSET
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 04: INVESTIGATION LOG (TIMELINE) */}
      <section className="section-shell">
        <div className="container-shell">
          <SectionHeading
            eyebrow="INVESTIGATION LOG // CHRONOLOGY"
            sectionNumber="04"
            title="The developmental trajectory."
            description="A chronological timeline charting the progression from foundational computer science and machine learning theory into postgraduate research and deployed full-stack systems."
          />
          <Timeline />
        </div>
      </section>

      {/* SECTION 05: INVESTIGATION FINDINGS (PATTERNS EXTRACTED) */}
      <section className="section-shell">
        <div className="container-shell">
          <SectionHeading
            eyebrow="SYNTHESIS & FINDINGS"
            sectionNumber="05"
            title="Patterns extracted from the archive."
            description="Cross-case analysis reveals a deliberate methodology: identifying a complex operational friction point, selecting the appropriate algorithmic abstraction, and wrapping it in an accessible, resilient software interface."
          />

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {findings.map((finding) => (
              <div key={finding.id} className="dossier-findings has-crosshairs group hover:border-sky-400/40 transition">
                <div className="dossier-findings__index">{finding.id}</div>
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono-code text-[9px]">
                    <span className="text-slate-400 uppercase tracking-[0.2em]">PATTERN ANALYSIS</span>
                    <span className="text-sky-300">[{finding.evidenceRef}]</span>
                  </div>
                  <h3 className="mt-2.5 text-lg font-semibold text-white group-hover:text-sky-200 transition">
                    {finding.title}
                  </h3>
                  <p className="mt-3 text-xs leading-6 text-slate-300">
                    {finding.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 06: VERIFIED CREDENTIALS */}
      <section className="section-shell">
        <div className="container-shell">
          <SectionHeading
            eyebrow="VERIFIED CREDENTIALS // ACCREDITATIONS"
            sectionNumber="06"
            title="Evidence of continuous technical mastery."
            description="External validations, professional virtual simulations, and academic distinctions from AWS, Deloitte, IBM, and Politecnico di Milano that corroborate the subject's analytical rigor."
          />

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {certifications.slice(0, 3).map((cert, index) => (
              <CertificationCard key={cert.slug} certification={cert} index={index} />
            ))}
          </div>

          <div className="mt-10 flex justify-center">
            <Link
              href="/certificates"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3 font-mono-code text-xs font-semibold uppercase tracking-[0.14em] text-white hover:border-sky-400/40 hover:bg-white/10 hover:text-sky-200"
            >
              View All Verified Credentials <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 07: FINAL ASSESSMENT & CASE SUBMISSION */}
      <section className="section-shell pb-20">
        <div className="container-shell">
          <div className="final-assessment has-crosshairs">
            <div className="final-assessment__header">
              <div className="flex items-center gap-2.5">
                <span className="chip">FINAL ASSESSMENT</span>
                <span className="font-mono-code text-[10px] uppercase tracking-[0.2em] text-slate-400">
                  REF: DM-ASSESSMENT-001
                </span>
              </div>
              <span className="verified-stamp">
                <ShieldCheck size={13} /> INVESTIGATION ACTIVE
              </span>
            </div>

            <div className="mt-8 grid gap-8 lg:grid-cols-[1.2fr_0.8fr] items-center">
              <div>
                <span className="font-mono-code text-[10px] uppercase tracking-[0.28em] text-slate-400">
                  SUBJECT ASSESSMENT REPORT
                </span>
                <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl">
                  DIYA MUNSHI
                </h2>

                <div className="mt-6 space-y-3 font-mono-code text-xs text-slate-300">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-slate-500 uppercase tracking-wider">PRIMARY DOMAIN:</span>
                    <span className="text-sky-300 font-semibold">AI × DATA SCIENCE × SOFTWARE ENGINEERING</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-slate-500 uppercase tracking-wider">CURRENT STATUS:</span>
                    <span className="text-emerald-300 font-semibold">● ACTIVE RESEARCH &amp; MCA DEVELOPMENT</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-slate-500 uppercase tracking-wider">EVALUATION:</span>
                    <span className="text-slate-200">Curious builder. Problem-oriented thinker. Continuously developing.</span>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-sky-400/30 bg-sky-950/40 p-6 flex flex-col justify-between">
                <div>
                  <span className="font-mono-code text-[10px] uppercase tracking-[0.24em] text-sky-300">
                    CASE FOLLOW-UP
                  </span>
                  <p className="mt-2 text-sm font-semibold text-white">
                    Have a problem worth investigating?
                  </p>
                  <p className="mt-2 text-xs leading-6 text-slate-300">
                    Review a brief, discuss an intelligent systems problem, or explore collaboration opportunities.
                  </p>
                </div>

                <Link
                  href="/contact"
                  className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 font-mono-code text-xs font-bold uppercase tracking-[0.14em] text-slate-950 shadow-[0_10px_25px_rgba(255,255,255,0.15)] hover:bg-sky-100 transition"
                >
                  Open a Case →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
