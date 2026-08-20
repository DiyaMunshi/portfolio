import Link from 'next/link';
import { ExternalLink, ShieldCheck, CheckCircle2 } from 'lucide-react';

export default function CertificationCard({ certification, index }) {
  const hasUrl = Boolean(certification.url && certification.url.trim() && certification.url !== 'ADD_CERTIFICATE_URL_HERE');
  const hasProvider = Boolean(certification.provider && certification.provider.trim());
  const hasDate = Boolean(certification.date && certification.date.trim());
  const hasDescription = Boolean(certification.description && certification.description.trim());
  const hasSkills = Array.isArray(certification.skills) && certification.skills.length > 0;
  const hasGrade = Boolean(certification.grade && certification.grade.trim());

  const credId = `CRED-${String((index !== undefined ? index : 0) + 1).padStart(3, '0')}`;

  return (
    <div className="dossier-card dossier-card--certificate flex flex-col justify-between">
      <div>
        {/* Header Metadata */}
        <div className="flex items-start justify-between gap-3 border-b border-white/10 pb-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="case-label text-[9px]">{hasProvider ? certification.provider : 'CERTIFICATE'}</span>
              <span className="font-mono-code text-[9px] text-slate-400">[{credId}]</span>
            </div>
            <h3 className="mt-3 text-lg font-semibold text-white leading-tight">{certification.name}</h3>
          </div>
          <span className="font-mono-code text-[9px] uppercase tracking-[0.16em] text-slate-400 shrink-0 bg-white/5 border border-white/10 px-2 py-1 rounded">
            {hasDate ? certification.date : 'VERIFIED'}
          </span>
        </div>

        {/* Verification Status Stamp */}
        <div className="mt-3.5 flex items-center justify-between gap-2">
          <span className="verified-stamp text-[9px]">
            <CheckCircle2 size={11} /> VERIFIED EVIDENCE
          </span>
          {hasGrade && (
            <span className="font-mono-code text-[10px] font-semibold text-sky-200 bg-sky-950/70 border border-sky-400/30 px-2 py-0.5 rounded">
              GRADE: {certification.grade}
            </span>
          )}
        </div>

        {/* Description */}
        {hasDescription && (
          <p className="mt-3.5 text-xs leading-6 text-slate-300">
            {certification.description}
          </p>
        )}

        {/* Verified Skills */}
        {hasSkills && (
          <div className="mt-4 pt-3 border-t border-white/10">
            <p className="font-mono-code text-[9px] uppercase tracking-[0.2em] text-slate-400">COMPETENCIES VERIFIED</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {certification.skills.map((skill) => (
                <span key={skill} className="evidence-chip text-[9px] px-2 py-0.5">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Verification Link */}
      {hasUrl && (
        <div className="mt-6 pt-3 border-t border-white/10">
          <Link
            href={certification.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-sky-400/30 bg-sky-500/10 px-3.5 py-2 font-mono-code text-[10px] font-semibold uppercase tracking-[0.14em] text-sky-100 hover:bg-sky-500/20 hover:border-sky-300 w-full justify-center"
          >
            <ShieldCheck size={13} /> Verify Authentic Credential <ExternalLink size={12} />
          </Link>
        </div>
      )}
    </div>
  );
}
