import { CriticForm } from "./critic-form";

const highlights = [
  { title: "Scored audit", text: "Get clarity, trust, positioning, and CTA strength scores with specific feedback for each dimension." },
  { title: "Rewrite suggestions", text: "Receive 3 actionable suggestions plus a full rewritten version of your copy." },
  { title: "Instant feedback", text: "Paste your copy, get results in seconds. No account needed." },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#07111b] text-slate-100">
      <div className="hero-glow" />
      <div className="relative mx-auto max-w-7xl px-6 py-16 md:py-24">
        <section className="grid gap-12 lg:grid-cols-[1fr_0.92fr] lg:items-start">
          <div>
            <div className="inline-flex rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-cyan-200">
              landing page critic
            </div>
            <h1 className="mt-6 max-w-4xl text-5xl font-semibold leading-tight tracking-tight md:text-7xl">
              Audit your homepage copy in seconds.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              Paste your landing page copy and get scored on clarity, trust, positioning, and CTA strength — with specific rewrite suggestions.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#auditor" className="primary-button">Audit My Copy</a>
              <a href="#highlights" className="secondary-button">How it works</a>
            </div>
          </div>
          <div className="panel">
            <p className="eyebrow">What you get</p>
            <div className="mt-5 space-y-3">
              <div className="flex gap-3 items-start"><span className="text-cyan-400 font-mono text-sm">1.</span><span className="text-sm text-slate-200">4 scored dimensions with feedback</span></div>
              <div className="flex gap-3 items-start"><span className="text-cyan-400 font-mono text-sm">2.</span><span className="text-sm text-slate-200">Top 3 specific rewrite suggestions</span></div>
              <div className="flex gap-3 items-start"><span className="text-cyan-400 font-mono text-sm">3.</span><span className="text-sm text-slate-200">Full rewritten version of your copy</span></div>
              <div className="flex gap-3 items-start"><span className="text-cyan-400 font-mono text-sm">4.</span><span className="text-sm text-slate-200">Copy and use immediately</span></div>
            </div>
          </div>
        </section>

        <section id="highlights" className="mt-24">
          <p className="eyebrow">Why it matters</p>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {highlights.map((h) => (
              <article key={h.title} className="card">
                <h2 className="text-xl font-semibold text-cyan-100">{h.title}</h2>
                <p className="mt-3 text-sm leading-7 text-slate-300">{h.text}</p>
              </article>
            ))}
          </div>
        </section>

        <div id="auditor"><CriticForm /></div>

        <footer className="mt-24 border-t border-slate-800 pt-6 text-sm text-slate-400">
          © {new Date().getFullYear()} WatsonBuilds.ai · Built for operator-mode execution.
        </footer>
      </div>
    </main>
  );
}
