import Link from 'next/link';
import { ShieldCheck } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#06080d]/90 font-mono-code">
      <div className="container-shell flex flex-col gap-8 py-10 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            <p className="text-[10px] uppercase tracking-[0.3em] text-sky-300">
              FINAL INVESTIGATION REPORT // DM-2026
            </p>
          </div>
          <p className="mt-2 text-lg font-bold tracking-[0.12em] text-white">DIYA MUNSHI</p>
          <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-slate-400">
            AI × DATA SCIENCE × SOFTWARE SYSTEMS
          </p>
        </div>

        <div className="text-xs text-slate-400 max-w-sm">
          <p>Documented digital case files, algorithmic evidence &amp; verified engineering credentials.</p>
          <p className="mt-1 text-[10px] text-slate-500">CHRIST University • Graphic Era University</p>
        </div>

        <div className="flex flex-wrap gap-4 text-[10px] uppercase tracking-[0.2em] text-slate-300">
          <Link href="https://github.com/DiyaMunshi" target="_blank" rel="noopener noreferrer" className="hover:text-sky-300 transition">
            GitHub ↗
          </Link>
          <Link href="https://www.linkedin.com/in/diya-munshi-9187a128a/" target="_blank" rel="noopener noreferrer" className="hover:text-sky-300 transition">
            LinkedIn ↗
          </Link>
          <a href="mailto:diyamunshi18@gmail.com" className="hover:text-sky-300 transition">
            Email ↗
          </a>
          <a href="/resume/Diya-Munshi-Resume.pdf" target="_blank" rel="noopener noreferrer" className="hover:text-sky-300 transition">
            Resume ↗
          </a>
        </div>
      </div>

      <div className="container-shell pb-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-[10px] text-slate-500 border-t border-white/5 pt-4">
        <span>© 2026 DIYA MUNSHI • ALL RIGHTS RESERVED</span>
        <span className="flex items-center gap-1.5 text-emerald-400/80">
          <ShieldCheck size={12} /> DOSSIER VERIFIED &amp; COMPILED
        </span>
      </div>
    </footer>
  );
}
