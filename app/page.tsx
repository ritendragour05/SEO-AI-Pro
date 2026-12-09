"use client";

const metrics = [
  { label: "Organic traffic", value: "—", change: "Connect Google Search Console" },
  { label: "Keywords tracked", value: "0", change: "Add your first project" },
  { label: "Site health", value: "—", change: "Run your first audit" },
  { label: "Backlinks", value: "—", change: "Data not connected" },
];

const modules = [
  { icon: "⌕", title: "Keyword Research", text: "Discover search opportunities, intent, and keyword clusters.", tag: "Research" },
  { icon: "◈", title: "Website Audit", text: "Find technical SEO issues and prioritize fixes that matter.", tag: "Technical SEO" },
  { icon: "↗", title: "Rank Tracking", text: "Monitor keyword positions and visibility over time.", tag: "Monitoring" },
  { icon: "✳", title: "AI Content Assistant", text: "Create briefs, optimize pages, and build topical authority.", tag: "AI tools" },
  { icon: "◎", title: "Backlink Analysis", text: "Review referring domains and understand link profiles.", tag: "Off-page" },
  { icon: "▤", title: "SEO Reports", text: "Bring project performance into clear, shareable reports.", tag: "Reporting" },
];

export default function Home() {
  return <main className="shell">
    <aside className="sidebar">
      <a className="brand" href="#"><span className="brand-mark">S</span><span>SEO AI <b>PRO</b></span></a>
      <div className="workspace"><span className="workspace-dot"/> Workspace <span className="chevron">⌄</span></div>
      <p className="nav-label">WORKSPACE</p>
      <nav><a className="nav-item active" href="#"><span>▦</span> Overview</a><a className="nav-item" href="#tools"><span>⌕</span> SEO Tools</a><a className="nav-item" href="#projects"><span>▣</span> Projects</a><a className="nav-item" href="#reports"><span>▤</span> Reports</a></nav>
      <p className="nav-label second">TOOLS</p>
      <nav><a className="nav-item" href="#tools"><span>✳</span> AI Assistant</a><a className="nav-item" href="#tools"><span>◈</span> Site Audit</a><a className="nav-item" href="#tools"><span>↗</span> Rank Tracker</a></nav>
      <div className="sidebar-bottom"><div className="help-card"><div className="help-icon">?</div><strong>Need a hand?</strong><p>Explore guides to get more from your SEO workspace.</p><a href="mailto:support@seo-ai-pro.com">Visit help center ↗</a></div><div className="profile"><div className="avatar">RG</div><div><strong>Ritendra Gour</strong><small>Workspace owner</small></div><span className="more">•••</span></div></div>
    </aside>
    <section className="main-area">
      <header className="topbar"><div className="crumb">Workspace <span>/</span> Overview</div><div className="top-actions"><span className="status"><i/> All systems ready</span><button className="icon-btn" aria-label="Notifications">♧</button><div className="avatar small">RG</div></div></header>
      <div className="content">
        <div className="welcome-row"><div><p className="eyebrow">WEDNESDAY, DECEMBER 9, 2026</p><h1>Your SEO command center.</h1><p className="subheading">Everything you need to grow search visibility, in one workspace.</p></div><button className="primary-btn" onClick={() => document.getElementById("projects")?.scrollIntoView({behavior:"smooth"})}>＋ Add a project</button></div>
        <div className="connect-banner"><div className="connect-symbol">✳</div><div className="connect-copy"><strong>Connect your data to unlock insights</strong><p>Link Google Search Console and Analytics to see your real SEO performance here.</p></div><a href="https://console.cloud.google.com/" target="_blank" rel="noreferrer">Set up Google Cloud <span>↗</span></a></div>
        <div className="section-heading"><div><h2>Performance overview</h2><p>Your key SEO metrics at a glance</p></div><button className="range-btn">Last 28 days⌄</button></div>
        <div className="metrics">{metrics.map((m)=><article className="metric-card" key={m.label}><div className="metric-top"><span>{m.label}</span><span className="metric-dot">•••</span></div><div className="metric-value">{m.value}</div><div className="metric-note">{m.change}</div><div className="sparkline"><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/></div></article>)}</div>
        <div className="section-heading tools-heading" id="tools"><div><h2>Explore your SEO toolkit</h2><p>Powerful tools to plan, optimize, and measure your growth.</p></div><a className="text-link" href="#tools">View all tools ↗</a></div>
        <div className="tool-grid">{modules.map((m)=><article className="tool-card" key={m.title}><div className="tool-card-top"><span className="tool-icon">{m.icon}</span><span className="tool-tag">{m.tag}</span></div><h3>{m.title}</h3><p>{m.text}</p><a href="mailto:support@seo-ai-pro.com?subject=Enable%20SEO%20AI%20Pro%20module">Explore module <span>→</span></a></article>)}</div>
        <div className="bottom-grid" id="projects"><article className="empty-panel"><div className="panel-head"><div><h2>Your projects</h2><p>Manage the websites you want to grow.</p></div><button className="outline-btn">＋ New project</button></div><div className="empty-state"><div className="empty-icon">▣</div><strong>No projects yet</strong><p>Add a website to start auditing pages and tracking keywords.</p><button className="primary-btn compact">＋ Add your first project</button></div></article><article className="empty-panel" id="reports"><div className="panel-head"><div><h2>Recent activity</h2><p>Your latest workspace updates.</p></div></div><div className="activity"><span className="activity-icon">✳</span><div><strong>Welcome to SEO AI Pro</strong><p>Your workspace is ready for its first project.</p><small>Just now</small></div></div><div className="activity"><span className="activity-icon muted">⌁</span><div><strong>Connect your data sources</strong><p>Google integrations will appear here once configured.</p><small>Getting started</small></div></div></article></div>
        <footer>© 2026 SEO AI Pro <span>Built for smarter organic growth.</span></footer>
      </div>
    </section>
  </main>;
}
