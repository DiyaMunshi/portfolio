import Link from 'next/link';
import SectionHeading from '@/components/SectionHeading';
import CertificationCard from '@/components/CertificationCard';
import { getCertifications } from '@/lib/certifications';
import { Award, CheckCircle2, FileCheck2, GraduationCap, ShieldCheck } from 'lucide-react';

export const metadata = {
  title: 'Verified Credentials // Certifications & Academic Records | Diya Munshi',
  description:
    'Verified digital evidence records of certifications from AWS, Deloitte, IBM, Politecnico di Milano, and academic distinction with 9.08/10 CGPA.',
};

export default function CertificatesPage() {
  const certifications = getCertifications();

  return (
    <main className="section-shell">
      <div className="container-shell">
        <SectionHeading
          eyebrow="VERIFIED CREDENTIALS"
          sectionNumber="06"
          title="Evidence of technical learning & professional growth."
          description="Selected certifications, industry simulations, and validated academic achievements that support the subject’s ongoing software and AI expertise."
        />

        {/* Credentials Grid */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-2">
          {certifications.map((cert, index) => (
            <CertificationCard key={cert.slug} certification={cert} index={index} />
          ))}
        </div>

        {/* Academic Achievement Dossier Banner */}
        <div className="mt-14 dossier-document has-crosshairs">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between border-b border-white/10 pb-6">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-500/10 text-emerald-300">
                <GraduationCap size={24} />
              </div>
              <div>
                <div className="flex items-center gap-2 font-mono-code text-[10px]">
                  <span className="case-label text-[9px]">ACADEMIC HONORS</span>
                  <span className="text-slate-400">RECORD ID: BCA-DISTINCTION-2026</span>
                </div>
                <h3 className="mt-2 text-2xl font-bold text-white">
                  Bachelor of Computer Applications (BCA)
                </h3>
                <p className="font-mono-code text-sm text-sky-200">
                  Graphic Era (Deemed to be University) — AI &amp; Data Science Specialization
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Completed with Distinction • Comprehensive coursework in Machine Learning, DBMS, OS, Data Structures
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-6 py-4 text-center shrink-0 font-mono-code">
              <span className="block text-[9px] uppercase tracking-widest text-slate-300">CUMULATIVE GPA</span>
              <span className="text-3xl font-extrabold text-emerald-300">9.08 / 10</span>
              <span className="mt-1 block text-[10px] text-emerald-400 font-semibold uppercase tracking-wider">
                ● VERIFIED RECORD
              </span>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 font-mono-code text-[10px] text-slate-400">
            <span>ISSUING BODY: GRAPHIC ERA UNIVERSITY</span>
            <span className="text-sky-300">STATUS: ACCREDITED ACADEMIC DOSSIER</span>
          </div>
        </div>
      </div>
    </main>
  );
}
