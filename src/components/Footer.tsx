export function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <span className="font-display text-lg font-bold text-slate-900">AllergoMed</span>
          <p className="mt-1 text-xs text-slate-500 max-w-md">
            Allergologiya va klinik immunologiya markazi. O‘tkir nafas qisishi yoki
            anafilaksiya holatida darhol 103 tez yordam xizmatiga murojaat qiling.
          </p>
        </div>

        <nav className="flex flex-wrap items-center gap-6 text-xs font-medium text-slate-600">
          <a href="#bosh-sahifa" className="hover:text-teal-700 transition-colors">
            Bosh sahifa
          </a>
          <a href="#qidiruv" className="hover:text-teal-700 transition-colors">
            Qidiruv
          </a>
          <a href="#diagnostika" className="hover:text-teal-700 transition-colors">
            Diagnostika
          </a>
          <a href="#mavsum" className="hover:text-teal-700 transition-colors">
            Mavsum kalendari
          </a>
          <a href="#shifokorlar" className="hover:text-teal-700 transition-colors">
            Shifokorlar
          </a>
        </nav>

        <p className="text-xs text-slate-500 font-mono">
          © {new Date().getFullYear()} AllergoMed
        </p>
      </div>
    </footer>
  );
}
