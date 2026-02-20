export default function Hero() {
  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
      <h1 className="text-2xl font-semibold">José Eduardo — Frontend & Mobile Developer</h1>
      <p className="mt-2 text-slate-300">
        React • React Native • Node.js — foco em produtos reais, arquitetura e performance.
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <a className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-medium" href="/#contato">Contato</a>
        <a className="rounded-xl border border-slate-700 px-4 py-2 text-sm" href="/projects/erp-coopfam">Ver cases</a>
      </div>
    </section>
  );
}