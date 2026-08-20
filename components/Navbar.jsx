'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Github, Linkedin, Menu, X } from 'lucide-react';
import ThemeToggle from '@/components/ThemeToggle';

const navItems = [
  { href: '/', label: 'Report Home' },
  { href: '/about', label: 'Subject Profile' },
  { href: '/projects', label: 'Case Archive' },
  { href: '/skills', label: 'Evidence' },
  { href: '/certificates', label: 'Credentials' },
  { href: '/contact', label: 'Open Case' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-50 transition-all ${scrolled ? 'bg-[#06080d]/85 shadow-[0_10px_30px_rgba(2,6,23,0.35)] backdrop-blur-xl border-b border-white/10' : 'bg-transparent border-b border-transparent'}`}>
      <nav className="container-shell flex items-center justify-between py-3.5">
        <Link href="/" className="flex items-center gap-2.5 font-mono-code text-[11px] font-semibold uppercase tracking-[0.28em] text-white">
          <span className="inline-flex h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(74,222,128,0.9)] animate-pulse" />
          <span className="flex items-center gap-1.5">
            <span className="text-slate-400">DOSSIER</span>
            <span className="text-sky-200 font-bold">DM-2026</span>
          </span>
        </Link>

        <div className="hidden items-center gap-6 lg:flex font-mono-code">
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative text-[10px] uppercase tracking-[0.2em] transition ${active ? 'text-sky-300 font-semibold' : 'text-slate-400 hover:text-white'}`}
              >
                {item.label}
                {active && <span className="absolute -bottom-2 left-0 h-[2px] w-full bg-sky-400 rounded-full" />}
              </Link>
            );
          })}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <span className="mr-1 inline-flex items-center gap-1.5 font-mono-code text-[9px] uppercase tracking-[0.2em] text-emerald-400 bg-emerald-500/10 border border-emerald-400/20 px-2 py-0.5 rounded">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> ACTIVE
          </span>
          <ThemeToggle />
          <Link href="https://github.com/DiyaMunshi" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="rounded-lg border border-white/10 bg-white/5 p-2 text-slate-300 hover:text-white hover:border-sky-400/30">
            <Github size={15} />
          </Link>
          <Link href="https://www.linkedin.com/in/diya-munshi-9187a128a/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="rounded-lg border border-white/10 bg-white/5 p-2 text-slate-300 hover:text-white hover:border-sky-400/30">
            <Linkedin size={15} />
          </Link>
          <a href="/resume/Diya-Munshi-Resume.pdf" target="_blank" rel="noopener noreferrer" className="rounded-lg border border-sky-400/40 bg-sky-500/10 px-3.5 py-1.5 font-mono-code text-[9px] font-semibold uppercase tracking-[0.16em] text-sky-100 hover:bg-sky-500/20">
            Resume
          </a>
        </div>

        <button
          aria-label="Open menu"
          className="rounded-full border border-white/10 bg-white/5 p-2 text-white lg:hidden"
          onClick={() => setIsOpen((prev) => !prev)}
        >
          {isOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      {isOpen && (
        <div className="border-t border-white/10 bg-[#080a0f]/95 backdrop-blur-xl lg:hidden">
          <div className="container-shell flex flex-col gap-4 py-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={`text-[10px] uppercase tracking-[0.2em] ${pathname === item.href ? 'text-sky-200' : 'text-slate-300'}`}
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-2 flex items-center gap-3">
              <ThemeToggle />
              <Link href="https://github.com/DiyaMunshi" target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/10 bg-white/5 p-2 text-slate-200">
                <Github size={16} />
              </Link>
              <Link href="https://www.linkedin.com/in/diya-munshi-9187a128a/" target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/10 bg-white/5 p-2 text-slate-200">
                <Linkedin size={16} />
              </Link>
              <a href="/resume/Diya-Munshi-Resume.pdf" className="rounded-full border border-sky-400/40 bg-sky-500/10 px-4 py-2 text-[9px] uppercase tracking-[0.16em] text-sky-100">
                Resume
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
