"use client";

import { FormEvent, useState } from "react";

type AuditResult = {
  url: string; checkedAt: string; score: number; status: number;
  metrics: { titleLength: number; descriptionLength: number; h1: number; h2: number; images: number; imagesMissingAlt: number; internalAndExternalLinks: number; visibleWords: number; robotsFound: boolean; sitemapFound: boolean; canonicalFound: boolean };
  page: { title: string; description: string; canonical: string };
  issues: { title: string; severity: "High" | "Medium" | "Low"; detail: string; fix: string }[];
  note: string;
};

const modules = [
  { icon: "⌕", title: "Keyword Research", text: "Discover search opportunities, intent, and keyword clusters.", tag: "Coming next" },
  { icon: "◈", title: "Website Audit", text: "Check titles, headings, metadata, images, canonical tags, robots and sitemap.", tag: "Available now" },
  { icon: "↗", title: "Rank Tracking", text: "Connect Search Console to monitor search queries and visibility.", tag: "Google connection" },
  { icon: "✳", title: "AI Content Assistant", text: "Create briefs, improve page content, and build topical authority.", tag: "Coming next" },
  { icon: "◎", title: "Backlink Analysis", text: "Connect supported data sources to review referring domains.", tag: "Coming next" },
  { icon: "▤", title: "SEO Reports", text: "Turn audit and performance data into clear reports.", tag: "Coming next" },
];

export default function Home() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<AuditResult | null>(null);

  async function runAudit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true); setError(""); setResult(null);
    try {
      const res = await fetch("/api/audit", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ url }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Audit failed.");
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not complete the audit.");
    } finally { setLoading(false); }
  }

  return <main className="shell">
    <aside className="sidebar">
      <a className="brand" href="#"><span className="brand-mark">S</span><span>SEO AI <b>PRO</b></span></a>
      <div className="workspace"><span className="workspace-dot"/> Workspace <span className="chevron">⌄</span></div>
      <p className="nav-label">WORKSPACE</p>
      <nav><a className="nav-item active" href="#"> <span>▦</span> Overview</a><a className="nav-item" href="#tools"><span>⌕</span> SEO Tools</a><a className="nav-item" href="#audit"><span>◈</span> Site Audit</a><a className="nav-item" href="#reports"><span>▤</span> Reports</a></nav>
      <p className="nav-label second">TOOLS</p>
      <nav><a className="nav-item" href="#tools"><span>✳</span> AI Assistant</a><a className="nav-item" href="#audit"><span>◈</span> Website Audit</a><a className="nav-item" href="#tools"><span>↗</span> Rank Tracker</a></nav>
      <div className="sidebar-bottom"><div className="help-card"><div className="help-icon">?</div><strong>Getting started</strong><p>Run your first website audit and review technical SEO opportunities.</p><a href="#audit">Start an audit ↗</a></div><div className="profile"><div className="avatar">RG</div><div><strong>Workspace owner</strong><small>SEO AI Pro</small></div><span className="more">•••</span></div></div>
    </aside>
    <section className="main-area">
      <header className="topbar"><div className="crumb">Workspace <span>/</span> Overview</div><div className="top-actions"><span className="status"><i/> Audit engine ready</span><div className="avatar small">SEO</div></div></header>
      <div className="content">
        <div className="welcome-row"><div><p className="eyebrow">SEO WORKSPACE</p><h1>Your SEO command center.</h1><p className="subheading">Audit your website and identify practical improvements to search visibility.</p></div><a className="primary-btn" href="#audit" style={{textDecoration:"none"}}>Run website audit ↗</a></div>
        <div className="connect-banner"><div className="connect-symbol">✳</div><div className="connect-copy"><strong>Start with a technical SEO check</strong><p>Enter a public website URL below. No Google connection is needed for this first-page audit.</p></div><a href="#audit">Run first audit <span>↗</span></a></div>

        <section className="audit-panel" id="audit">
          <div className="section-heading"><div><h2>Website SEO audit</h2><p>Check on-page basics, technical signals and crawl files.</p></div><span className="tool-tag">Live checker</span></div>
          <form className="audit-form" onSubmit={runAudit}>
            <input aria-label="Website URL" type="text" placeholder="https://example.com" value={url} onChange={e=>setUrl(e.target.value)} required />
            <button className="primary-btn" type="submit" disabled={loading}>{loading ? "Checking website…" : "Analyze website →"}</button>
          </form>
          <p className="audit-hint">Only public HTTP/HTTPS websites are supported. Audit checks the submitted page and the standard /robots.txt and /sitemap.xml paths.</p>
          {error && <p className="audit-error" role="alert">{error}</p>}
          {loading && <div className="loading-line">Fetching page HTML and checking SEO elements…</div>}
          {result && <div className="results">
            <div className="result-top"><div><span className="eyebrow">AUDIT COMPLETE</span><h3>{new URL(result.url).hostname}</h3><p>{result.page.title || "No page title found"}</p></div><div className="score"><strong>{result.score}</strong><small>SEO check score</small></div></div>
            <div className="audit-metrics">
              <div><strong>{result.metrics.titleLength}</strong><span>Title chars</span></div><div><strong>{result.metrics.h1}</strong><span>H1 headings</span></div><div><strong>{result.metrics.imagesMissingAlt}</strong><span>Images missing alt</span></div><div><strong>{result.metrics.visibleWords}</strong><span>Visible words</span></div>
              <div><strong>{result.metrics.canonicalFound ? "Yes" : "No"}</strong><span>Canonical</span></div><div><strong>{result.metrics.robotsFound ? "Found" : "Missing"}</strong><span>Robots.txt</span></div><div><strong>{result.metrics.sitemapFound ? "Found" : "Missing"}</strong><span>Sitemap.xml</span></div><div><strong>{result.metrics.internalAndExternalLinks}</strong><span>Page links</span></div>
            </div>
            <div className="issues-head"><h3>Recommendations ({result.issues.length})</h3><span>Prioritized findings</span></div>
            {result.issues.length === 0 ? <p className="no-issues">No checks flagged an issue on this page. Review Search Console and Core Web Vitals for deeper insights.</p> : <div className="issue-list">{result.issues.map((issue,i)=><article className="issue" key={issue.title}><div className="issue-title"><strong>{issue.title}</strong><span className={"severity "+issue.severity.toLowerCase()}>{issue.severity}</span></div><p>{issue.detail}</p><small><b>Recommended fix:</b> {issue.fix}</small></article>)}</div>}
            <p className="audit-hint">{result.note}</p>
          </div>}
        </section>

        <div className="section-heading tools-heading" id="tools"><div><h2>Explore your SEO toolkit</h2><p>Additional modules will be enabled as integrations are configured.</p></div></div>
        <div className="tool-grid">{modules.map(m=><article className="tool-card" key={m.title}><div className="tool-card-top"><span className="tool-icon">{m.icon}</span><span className="tool-tag">{m.tag}</span></div><h3>{m.title}</h3><p>{m.text}</p><a href={m.title==="Website Audit"?"#audit":"mailto:support@seo-ai-pro.com?subject=SEO%20AI%20Pro%20module"}>{m.title==="Website Audit"?"Open audit":"Module details"} <span>→</span></a></article>)}</div>
        <div className="bottom-grid" id="reports"><article className="empty-panel"><div className="panel-head"><div><h2>Google integrations</h2><p>Connect verified accounts to unlock real performance data.</p></div></div><div className="activity"><span className="activity-icon">G</span><div><strong>Google Search Console</strong><p>OAuth setup and Search Console API connection are pending.</p><small>Setup required</small></div></div><div className="activity"><span className="activity-icon muted">◎</span><div><strong>Google Business Profile</strong><p>API access approval and account authorization are pending.</p><small>Setup required</small></div></div></article><article className="empty-panel"><div className="panel-head"><div><h2>Audit history</h2><p>Your latest audit appears in this session.</p></div></div><div className="empty-state"><div className="empty-icon">▤</div><strong>{result ? "Latest audit completed" : "No saved reports yet"}</strong><p>{result ? result.url : "Persistent projects and report history need database setup."}</p></div></article></div>
        <footer>© 2026 SEO AI Pro <span>Technical audit MVP · More integrations in progress.</span></footer>
      </div>
    </section>
  </main>;
}
