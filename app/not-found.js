import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="section-shell">
      <div className="container-shell flex min-h-[60vh] items-center justify-center">
        <div className="glass-panel max-w-xl rounded-[2rem] p-10 text-center">
          <p className="chip">404</p>
          <h1 className="mt-6 text-4xl font-semibold text-white">Page not found</h1>
          <p className="mt-4 text-slate-300">The page you are looking for doesn&apos;t exist, or the project data is still being updated.</p>
          <Link href="/" className="mt-8 inline-flex rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 hover:bg-sky-100">
            Return home
          </Link>
        </div>
      </div>
    </main>
  );
}
