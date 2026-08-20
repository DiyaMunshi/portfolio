'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, FileText, Github, Linkedin, ShieldCheck, Terminal } from 'lucide-react';

export default function Hero() {
  return (
    <section className="section-shell relative overflow-hidden pt-8 sm:pt-12 lg:pt-14">
      {/* Subtle background radar gradient */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-full bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.12),transparent_38%)]" />

      <div className="container-shell relative grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          {/* Classification Header Banner */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="case-label">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-sky-400 animate-pulse" />
              CONFIDENTIAL // INVESTIGATION REPORT
            </span>
            <span className="report-meta-block">CASE ID: DM-2026-001</span>
          </div>

          {/* Main Statement */}
          <h1 className="mt-6 text-4xl font-semibold leading-[0.96] tracking-[-0.05em] text-white sm:text-5xl lg:text-6xl">
            I build intelligent software for real-world problems.
          </h1>

          {/* Subject Investigation Dossier Card */}
          <div className="mt-7 grid gap-2.5 text-xs uppercase tracking-[0.18em] text-slate-300">
            <div className="report-meta-inline">
              <span className="text-slate-400 font-mono-code">SUBJECT:</span>
              <span className="font-semibold text-white tracking-[0.2em]">DIYA MUNSHI</span>
            </div>
            <div className="report-meta-inline">
              <span className="text-slate-400 font-mono-code">CLASSIFICATION:</span>
              <span className="text-sky-200">AI &amp; DATA SCIENCE DEVELOPER</span>
            </div>
            <div className="report-meta-inline">
              <span className="text-slate-400 font-mono-code">STATUS:</span>
              <span className="flex items-center gap-2 text-emerald-300 font-semibold">
                <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(74,222,128,0.8)]" />
                INVESTIGATION ACTIVE
              </span>
            </div>
          </div>

          {/* Dossier Narrative Summary */}
          <p className="mt-7 text-base leading-7 text-slate-300 sm:text-lg">
            You are reviewing a compiled investigation report on the casework, system architectures, and technical findings of Diya Munshi — an MCA student and AI &amp; Data Science developer specializing in practical machine learning models, backend pipelines, and resilient full-stack systems.
          </p>

          {/* Action CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/projects"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-slate-950 shadow-[0_10px_25px_rgba(255,255,255,0.15)] hover:-translate-y-0.5 hover:bg-sky-100"
            >
              Open Case Archive <ArrowRight size={15} />
            </Link>
            <a
              href="/resume/Diya-Munshi-Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:border-sky-400/40 hover:bg-white/10 hover:text-sky-200"
            >
              <FileText size={15} /> View Resume (PDF)
            </a>
          </div>

          {/* Social Channels & Security Stamp */}
          <div className="mt-7 flex flex-wrap items-center gap-3 text-xs text-slate-300">
            <Link
              href="https://github.com/DiyaMunshi"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 hover:border-sky-400/30 hover:text-sky-200"
            >
              <Github size={14} /> GitHub ↗
            </Link>
            <Link
              href="https://www.linkedin.com/in/diya-munshi-9187a128a/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 hover:border-sky-400/30 hover:text-sky-200"
            >
              <Linkedin size={14} /> LinkedIn ↗
            </Link>
            <span className="verified-stamp text-[9px]">
              <ShieldCheck size={12} /> AUTHENTICATED DOSSIER
            </span>
          </div>
        </motion.div>

        {/* Hero Forensic Evidence Board Artifact */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
        >
          <div className="dossier-board has-crosshairs">
            {/* Header Telemetry */}
            <div className="dossier-board__header">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-500/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
                <span className="ml-2 font-mono-code text-[10px] uppercase tracking-[0.22em] text-slate-400">
                  ARTIFACT // EVD-001
                </span>
              </div>
              <span className="case-label text-[9px]">FORENSIC TELEMETRY</span>
            </div>

            {/* Generated Thematic Artifact Visual */}
            <div className="dossier-board__image-wrap group relative">
              <div className="scanline-beam" />
              <Image
                src="/images/hero-investigation-board.jpg"
                alt="Digital Forensic Investigation Evidence Board"
                width={1200}
                height={675}
                priority
                className="w-full h-auto object-cover rounded-lg"
              />

              {/* HUD Overlays */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070a12] via-transparent to-transparent opacity-60" />

              {/* Monospace Evidence Annotations */}
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 font-mono-code text-[9px] text-slate-300">
                <span className="rounded bg-black/60 px-2 py-0.5 border border-white/10 backdrop-blur-md">
                  SYS.REF: 9.08/10 CGPA
                </span>
                <span className="rounded bg-sky-950/70 px-2 py-0.5 border border-sky-400/30 text-sky-200 backdrop-blur-md">
                  AI × DATA × SOFTWARE
                </span>
                <span className="hidden sm:inline-block rounded bg-black/60 px-2 py-0.5 border border-white/10 backdrop-blur-md">
                  NODE: 2026.ACTIVE
                </span>
              </div>
            </div>

            {/* Evidence Tags Strip */}
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3 text-[10px] uppercase tracking-[0.18em] text-slate-400">
              <div className="flex items-center gap-3">
                <span className="font-mono-code text-sky-300">[E-01] PYTHON / ML</span>
                <span className="font-mono-code text-purple-300">[E-02] FULL STACK</span>
              </div>
              <span className="font-mono-code text-[9px] text-slate-500">
                LOC: BANGALORE, IN
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

