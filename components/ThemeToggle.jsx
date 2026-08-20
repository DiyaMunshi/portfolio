'use client';

import { useEffect, useState } from 'react';
import { MoonStar, SunMedium } from 'lucide-react';

export default function ThemeToggle() {
  const [mounted, setMounted] = useState(false);
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    const savedTheme = window.localStorage.getItem('portfolio-theme');
    const nextTheme = savedTheme || 'dark';
    setTheme(nextTheme);
    document.documentElement.setAttribute('data-theme', nextTheme);
    document.documentElement.style.colorScheme = nextTheme;
    setMounted(true);
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    document.documentElement.setAttribute('data-theme', nextTheme);
    document.documentElement.style.colorScheme = nextTheme;
    window.localStorage.setItem('portfolio-theme', nextTheme);
  };

  if (!mounted) return <div className="h-9 w-9 rounded-full border border-white/10 bg-white/5" />;

  return (
    <button
      type="button"
      aria-label="Toggle theme"
      onClick={toggleTheme}
      className="rounded-full border border-white/10 bg-white/5 p-2 text-slate-200 transition hover:text-white"
    >
      {theme === 'dark' ? <SunMedium size={16} /> : <MoonStar size={16} />}
    </button>
  );
}
