'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Github, Mail, Linkedin, Send, ShieldCheck, CheckCircle2, Terminal } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';

const initialState = {
  name: '',
  email: '',
  message: '',
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactPage() {
  const [form, setForm] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const nextErrors = {};

    if (!form.name.trim()) nextErrors.name = 'Subject / Client name is required.';
    if (!form.email.trim()) {
      nextErrors.email = 'Return communication channel (email) is required.';
    } else if (!emailPattern.test(form.email)) {
      nextErrors.email = 'Please provide a valid email address.';
    }
    if (!form.message.trim()) {
      nextErrors.message = 'Case description brief is required.';
    } else if (form.message.trim().length < 10) {
      nextErrors.message = 'Case description brief should be at least 10 characters long.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (validate()) {
      setSubmitted(true);
      setForm(initialState);
    }
  };

  return (
    <main className="section-shell">
      <div className="container-shell">
        <SectionHeading
          eyebrow="CASE DISPATCH"
          sectionNumber="07"
          title="Open a case."
          description="Submit a technical brief, discuss machine learning systems, or initiate a software engineering collaboration with Diya Munshi."
        />

        <div className="mt-10 grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          {/* Left Column: Direct Communication Channels */}
          <div className="flex flex-col justify-between space-y-8">
            <div className="dossier-document has-crosshairs">
              <div className="flex items-center justify-between border-b border-white/10 pb-3 font-mono-code text-[10px]">
                <span className="case-label text-[9px]">DIRECT CHANNELS</span>
                <span className="text-emerald-400">● DISPATCH OPEN</span>
              </div>

              <h2 className="mt-4 text-2xl font-semibold text-white">Have a problem worth investigating?</h2>
              <p className="mt-3 text-sm leading-7 text-slate-300">
                Whether you have an inquiry regarding AI/ML architectures, backend engineering, full-stack application development, or an academic collaboration, submit the brief below or reach out directly.
              </p>

              <div className="mt-6 space-y-3 font-mono-code text-xs">
                <a
                  href="mailto:diyamunshi18@gmail.com"
                  className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.03] p-3 text-slate-200 hover:border-sky-400/40 hover:text-sky-200 transition"
                >
                  <Mail size={16} className="text-sky-300 shrink-0" />
                  <span className="truncate">diyamunshi18@gmail.com</span>
                </a>

                <Link
                  href="https://github.com/DiyaMunshi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.03] p-3 text-slate-200 hover:border-sky-400/40 hover:text-sky-200 transition"
                >
                  <Github size={16} className="text-sky-300 shrink-0" />
                  <span>github.com/DiyaMunshi</span>
                </Link>

                <Link
                  href="https://www.linkedin.com/in/diya-munshi-9187a128a/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.03] p-3 text-slate-200 hover:border-sky-400/40 hover:text-sky-200 transition"
                >
                  <Linkedin size={16} className="text-sky-300 shrink-0" />
                  <span>linkedin.com/in/diya-munshi-9187a128a</span>
                </Link>
              </div>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4 font-mono-code text-[10px] text-slate-400">
              <div className="flex items-center justify-between">
                <span>LOCATION: BANGALORE, INDIA</span>
                <span className="text-sky-300">IST (UTC+5:30)</span>
              </div>
            </div>
          </div>

          {/* Right Column: Case Submission Brief Form */}
          <div className="dossier-document has-crosshairs">
            <div className="flex items-center justify-between border-b border-white/10 pb-3 font-mono-code text-[10px]">
              <span className="case-label text-[9px]">CASE SUBMISSION BRIEF</span>
              <span className="text-slate-400">FORM // SEC-07</span>
            </div>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              <div>
                <label htmlFor="name" className="mb-2 block font-mono-code text-xs uppercase tracking-[0.18em] text-slate-300">
                  Client / Inquirer Name
                </label>
                <input
                  id="name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  className="field-shell font-mono-code text-sm"
                  placeholder="e.g. Dr. Alex Mercer / Hiring Team"
                />
                {errors.name && <p className="mt-1.5 font-mono-code text-xs text-rose-400">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="email" className="mb-2 block font-mono-code text-xs uppercase tracking-[0.18em] text-slate-300">
                  Return Communication Channel (Email)
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  className="field-shell font-mono-code text-sm"
                  placeholder="you@domain.com"
                />
                {errors.email && <p className="mt-1.5 font-mono-code text-xs text-rose-400">{errors.email}</p>}
              </div>

              <div>
                <label htmlFor="message" className="mb-2 block font-mono-code text-xs uppercase tracking-[0.18em] text-slate-300">
                  Case Description / Technical Problem Brief
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  className="field-shell min-h-[130px] resize-y font-mono-code text-sm"
                  placeholder="Describe the system requirements, project scope, or problem to be investigated..."
                />
                {errors.message && <p className="mt-1.5 font-mono-code text-xs text-rose-400">{errors.message}</p>}
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 font-mono-code text-xs font-bold uppercase tracking-[0.14em] text-slate-950 shadow-[0_10px_25px_rgba(255,255,255,0.15)] hover:bg-sky-100 transition"
              >
                <Send size={14} /> Dispatch Case Brief
              </button>

              {submitted && (
                <div className="flex items-center gap-3 rounded-xl border border-emerald-400/40 bg-emerald-500/10 p-4 font-mono-code text-xs text-emerald-200">
                  <CheckCircle2 size={18} className="text-emerald-400 shrink-0" />
                  <span>Case brief logged successfully. Your inquiry has been queued for immediate review.</span>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}
