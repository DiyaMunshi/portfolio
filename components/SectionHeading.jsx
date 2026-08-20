export default function SectionHeading({ eyebrow, title, description, sectionNumber }) {
  return (
    <div className="max-w-3xl">
      <div className="flex items-center gap-3">
        <p className="chip">{eyebrow}</p>
        {sectionNumber && (
          <span className="font-mono-code text-[10px] uppercase tracking-[0.22em] text-slate-400">
            [SEC-{sectionNumber}]
          </span>
        )}
      </div>
      <h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl lg:text-5xl">{title}</h2>
      {description && <p className="mt-4 text-base leading-7 text-slate-300 sm:text-lg">{description}</p>}
    </div>
  );
}
