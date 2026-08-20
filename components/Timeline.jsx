const timeline = [
  {
    year: '2026 – PRESENT',
    tag: 'LOG // MCA-01',
    title: 'Master of Computer Applications (MCA) — CHRIST University',
    description: 'Advanced investigation into Full Stack Architecture, Advanced Database Systems, Cloud Computing, Big Data, and AI Applications.',
    status: 'ACTIVE LOG',
  },
  {
    year: '2023 – 2026',
    tag: 'LOG // BCA-01',
    title: 'BCA in Artificial Intelligence & Data Science — Graphic Era University',
    description: 'Graduated with Distinction: 9.08 / 10 CGPA. Core research in Machine Learning, Data Structures, Operating Systems & DBMS.',
    status: 'RECORD VERIFIED (9.08 / 10)',
  },
  {
    year: '2025 – 2026',
    tag: 'LOG // DEV-03',
    title: 'Applied Engineering Cases: SymptomAI & AgroSense',
    description: 'Engineered full-stack clinical diagnostics platform with Gemini API & REST APIs; developed computer vision crop pathology model with MobileNetV2.',
    status: 'DEPLOYED & SOLVED',
  },
  {
    year: '2024 – 2025',
    tag: 'LOG // SYS-02',
    title: 'System Problem-Solving & Cloud Architecture Credentials',
    description: 'Built OS Deadlock Detection Simulator with Wait-For Graph algorithms; completed AWS Cloud Architecture and Deloitte Forensic Data Analytics simulations.',
    status: 'CREDENTIALED',
  },
  {
    year: '2023 – 2024',
    tag: 'LOG // ML-01',
    title: 'AI, Machine Learning & Python Foundations',
    description: 'IBM Data Science & AI certification (95.12%), Politecnico di Milano Machine Learning certification (97.25%), Python algorithms.',
    status: 'FOUNDATION LOGGED',
  },
];

export default function Timeline() {
  return (
    <div className="relative mt-10">
      <div className="absolute left-4 sm:left-6 top-0 h-full w-[2px] bg-gradient-to-b from-sky-400 via-sky-500/30 to-transparent" />
      <div className="space-y-6">
        {timeline.map((item, idx) => (
          <div key={item.tag} className="relative pl-10 sm:pl-16">
            {/* Timeline Pin Indicator */}
            <div className="absolute left-2.5 sm:left-4.5 top-5 h-3.5 w-3.5 -translate-x-1/2 rounded-full border-2 border-sky-400 bg-[#06080d] shadow-[0_0_10px_rgba(56,189,248,0.8)]" />

            <div className="dossier-document has-crosshairs group hover:border-sky-400/40 transition">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3 font-mono-code text-[10px]">
                <div className="flex items-center gap-2">
                  <span className="case-label text-[9px]">{item.tag}</span>
                  <span className="text-sky-300 font-semibold">{item.year}</span>
                </div>
                <span className="verified-stamp text-[9px]">
                  {item.status}
                </span>
              </div>

              <h3 className="mt-3.5 text-lg font-semibold text-white group-hover:text-sky-200 transition">
                {item.title}
              </h3>
              <p className="mt-2 text-xs leading-6 text-slate-300">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
