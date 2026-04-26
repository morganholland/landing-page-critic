"use client";
import { useState } from "react";

interface AuditResult {
  clarity: { score: number; feedback: string };
  trust: { score: number; feedback: string };
  positioning: { score: number; feedback: string };
  ctaStrength: { score: number; feedback: string };
  overallScore: number;
  topSuggestions: string[];
  rewrittenCopy: string;
}

function ScoreCard({ label, data }: { label: string; data: { score: number; feedback: string } }) {
  const color = data.score >= 8 ? "text-green-400 border-green-400/30 bg-green-400/10" : data.score >= 5 ? "text-yellow-400 border-yellow-400/30 bg-yellow-400/10" : "text-red-400 border-red-400/30 bg-red-400/10";
  return (
    <div className="card">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-lg font-semibold text-cyan-100">{label}</h3>
        <span className={`text-2xl font-bold px-3 py-1 rounded-lg border ${color}`}>{data.score}/10</span>
      </div>
      <p className="text-sm text-slate-300 leading-relaxed">{data.feedback}</p>
    </div>
  );
}

export function CriticForm() {
  const [copy, setCopy] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [audience, setAudience] = useState("");
  const [productType, setProductType] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AuditResult | null>(null);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState("");

  const handleAudit = async () => {
    setLoading(true); setError(""); setResult(null);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ copy, companyName, audience, productType }),
      });
      const data = await res.json();
      if (data.error) setError(data.error); else setResult(data);
    } catch { setError("Failed to analyze."); }
    finally { setLoading(false); }
  };

  const copyText = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopied(label);
    setTimeout(() => setCopied(""), 2000);
  };

  const loadDemo = () => {
    setCopy("Welcome to our platform. We help businesses grow with AI-powered tools. Our product is easy to use and affordable. Sign up today to get started. Features include analytics, automation, and reporting. Contact us for more information.");
    setCompanyName("Acme AI");
    setAudience("Small business owners");
    setProductType("SaaS platform");
  };

  return (
    <section className="mt-24">
      <p className="eyebrow">AUDITOR</p>
      <h2 className="mt-3 text-3xl font-semibold">Paste your landing page copy</h2>
      <div className="mt-8 panel space-y-5">
        <div>
          <label className="text-sm font-medium text-slate-300 mb-2 block">Landing Page Copy *</label>
          <textarea rows={8} placeholder="Paste your homepage copy here..." value={copy} onChange={(e) => setCopy(e.target.value)} />
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          <div>
            <label className="text-sm font-medium text-slate-300 mb-2 block">Company Name</label>
            <input type="text" placeholder="Optional" value={companyName} onChange={(e) => setCompanyName(e.target.value)} />
          </div>
          <div>
            <label className="text-sm font-medium text-slate-300 mb-2 block">Target Audience</label>
            <input type="text" placeholder="Who is this for?" value={audience} onChange={(e) => setAudience(e.target.value)} />
          </div>
          <div>
            <label className="text-sm font-medium text-slate-300 mb-2 block">Product Type</label>
            <input type="text" placeholder="SaaS, service, etc." value={productType} onChange={(e) => setProductType(e.target.value)} />
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button onClick={handleAudit} disabled={loading || !copy} className="primary-button">
            {loading ? <><span className="spinner" /> Analyzing...</> : "Audit My Copy"}
          </button>
          <button onClick={loadDemo} className="secondary-button text-sm">Load Demo</button>
        </div>
      </div>

      {error && <p className="mt-4 text-red-400 text-sm">⚠️ {error}</p>}

      {result && (
        <div className="mt-8 space-y-6">
          <div className="text-center">
            <div className="inline-flex items-center gap-3 rounded-xl border border-cyan-400/30 bg-cyan-400/10 px-6 py-3">
              <span className="text-sm text-cyan-300 font-medium">Overall Score</span>
              <span className="text-4xl font-bold text-cyan-200">{result.overallScore}</span>
              <span className="text-sm text-slate-400">/ 10</span>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <ScoreCard label="Clarity" data={result.clarity} />
            <ScoreCard label="Trust" data={result.trust} />
            <ScoreCard label="Positioning" data={result.positioning} />
            <ScoreCard label="CTA Strength" data={result.ctaStrength} />
          </div>

          <div className="panel">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-cyan-100">Top 3 Rewrite Suggestions</h3>
            </div>
            <div className="space-y-3">
              {result.topSuggestions.map((s, i) => (
                <div key={i} className="flex gap-3 items-start">
                  <span className="text-cyan-400 font-mono text-sm">{i + 1}.</span>
                  <p className="text-sm text-slate-200">{s}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="panel relative">
            <div className="flex gap-2 absolute top-4 right-4">
              <button onClick={() => copyText(result.rewrittenCopy, "rewrite")} className="copy-btn">
                {copied === "rewrite" ? "✓ Copied" : "Copy Rewrite"}
              </button>
            </div>
            <h3 className="text-lg font-semibold text-cyan-100 mb-4">Suggested Rewrite</h3>
            <div className="whitespace-pre-wrap text-slate-200 text-sm leading-relaxed pr-24">
              {result.rewrittenCopy}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
