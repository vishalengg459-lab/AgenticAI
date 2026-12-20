const fs = require('fs');
const path = require('path');

class BeautifulReporter {
  constructor() {
    this.tests = [];
    this.startTime = new Date();
  }

  onBegin(_config, suite) {
    this.startTime = new Date();
  }

  onTestEnd(test, result) {
    const attachment = result.attachments.find((item) => item.name === 'screenshot' || item.contentType?.startsWith('image/'));
    this.tests.push({
      title: test.title,
      status: result.status,
      duration: result.duration,
      project: test.parent?.project()?.name || 'chromium',
      error: result.error?.message || '',
      screenshot: attachment?.path ? path.relative(process.cwd(), attachment.path).replace(/\\/g, '/') : ''
    });
  }

  onEnd(result) {
    const endTime = new Date();
    const passed = this.tests.filter((test) => test.status === 'passed').length;
    const failed = this.tests.filter((test) => test.status === 'failed').length;
    const skipped = this.tests.filter((test) => test.status === 'skipped').length;
    const duration = Math.round((endTime - this.startTime) / 1000);

    const cards = this.tests.map((test, index) => {
      const icon = test.status === 'passed' ? '✓' : test.status === 'failed' ? '!' : '–';
      const screenshot = test.screenshot
        ? `<a class="evidence" href="../${test.screenshot}" target="_blank">View screenshot</a>`
        : '';
      return `
        <article class="test-card ${test.status}">
          <div class="test-number">${String(index + 1).padStart(2, '0')}</div>
          <div class="status-icon">${icon}</div>
          <div class="test-info">
            <div class="test-title">${escapeHtml(test.title)}</div>
            <div class="test-meta"><span>${escapeHtml(test.project)}</span><span>${test.duration} ms</span>${screenshot}</div>
            ${test.error ? `<pre class="error">${escapeHtml(test.error)}</pre>` : ''}
          </div>
          <span class="badge">${test.status}</span>
        </article>`;
    }).join('');

    const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>SauceDemo E2E Test Report</title>
  <style>
    :root { --ink:#172033; --muted:#667085; --green:#16a34a; --green-bg:#ecfdf3; --red:#dc2626; --red-bg:#fef2f2; --amber:#d97706; --line:#e8edf4; --blue:#2563eb; }
    * { box-sizing:border-box; }
    body { margin:0; font-family:Inter,Segoe UI,Arial,sans-serif; color:var(--ink); background:#f5f7fb; }
    .hero { background:linear-gradient(135deg,#111827 0%,#1e3a8a 65%,#2563eb 100%); color:white; padding:42px max(24px,calc((100% - 1120px)/2)); }
    .eyebrow { text-transform:uppercase; letter-spacing:.18em; font-size:12px; opacity:.75; font-weight:800; }
    h1 { margin:10px 0 8px; font-size:38px; letter-spacing:-.03em; }
    .subtitle { margin:0; color:#dbeafe; }
    .container { max-width:1120px; margin:-28px auto 48px; padding:0 24px; }
    .summary { display:grid; grid-template-columns:repeat(4,1fr); gap:14px; }
    .stat { background:white; border:1px solid var(--line); border-radius:16px; padding:20px; box-shadow:0 10px 30px rgba(27,39,71,.08); }
    .stat-label { color:var(--muted); font-size:12px; font-weight:800; text-transform:uppercase; letter-spacing:.08em; }
    .stat-value { margin-top:8px; font-size:30px; font-weight:800; }
    .pass { color:var(--green); }.fail { color:var(--red); }.duration { color:var(--blue); }
    .section { margin-top:24px; background:white; border:1px solid var(--line); border-radius:18px; overflow:hidden; box-shadow:0 10px 30px rgba(27,39,71,.06); }
    .section-head { display:flex; justify-content:space-between; align-items:center; padding:18px 22px; border-bottom:1px solid var(--line); }
    .section-head h2 { margin:0; font-size:18px; }.timestamp { color:var(--muted); font-size:12px; }
    .test-card { display:grid; grid-template-columns:42px 42px minmax(0,1fr) auto; gap:12px; align-items:center; padding:16px 22px; border-bottom:1px solid var(--line); }
    .test-card:last-child { border-bottom:0; }.test-card.failed { background:linear-gradient(90deg,var(--red-bg),white 35%); }.test-card.passed { background:linear-gradient(90deg,var(--green-bg),white 35%); }
    .test-number { color:#98a2b3; font-weight:800; font-size:12px; }.status-icon { width:34px; height:34px; display:grid; place-items:center; border-radius:50%; font-weight:900; }
    .passed .status-icon { color:var(--green); background:#d1fadf; }.failed .status-icon { color:var(--red); background:#fee2e2; }.skipped .status-icon { color:var(--amber); background:#fef3c7; }
    .test-title { font-weight:750; line-height:1.35; }.test-meta { display:flex; gap:10px; margin-top:6px; color:var(--muted); font-size:12px; }.test-meta span { background:#f2f4f7; border-radius:999px; padding:3px 8px; }
    .badge { text-transform:uppercase; letter-spacing:.08em; font-size:11px; font-weight:850; border-radius:999px; padding:7px 10px; }.passed .badge { color:var(--green); background:#d1fadf; }.failed .badge { color:var(--red); background:#fee2e2; }.skipped .badge { color:var(--amber); background:#fef3c7; }
    .evidence { color:var(--blue); text-decoration:none; font-weight:700; }.error { margin:10px 0 0; max-width:800px; white-space:pre-wrap; background:#fff1f1; color:#991b1b; border-radius:8px; padding:10px; font-size:12px; }
    @media(max-width:720px){ .summary{grid-template-columns:repeat(2,1fr)} h1{font-size:30px} .test-card{grid-template-columns:32px 38px minmax(0,1fr)} .badge{grid-column:3} }
  </style>
</head>
<body>
  <header class="hero"><div class="eyebrow">SauceDemo Quality Engineering</div><h1>End-to-End Test Report</h1><p class="subtitle">Checkout automation • Chromium execution</p></header>
  <main class="container">
    <section class="summary">
      <article class="stat"><div class="stat-label">Passed</div><div class="stat-value pass">${passed}</div></article>
      <article class="stat"><div class="stat-label">Failed</div><div class="stat-value fail">${failed}</div></article>
      <article class="stat"><div class="stat-label">Skipped</div><div class="stat-value">${skipped}</div></article>
      <article class="stat"><div class="stat-label">Duration</div><div class="stat-value duration">${duration}s</div></article>
    </section>
    <section class="section"><header class="section-head"><h2>Test Execution</h2><span class="timestamp">${endTime.toLocaleString()}</span></header><div>${cards || '<article class="test-card"><div></div><div></div><div>No tests executed</div></article>'}</div></section>
  </main>
</body>
</html>`;

    fs.mkdirSync(path.join(process.cwd(), 'reports'), { recursive: true });
    fs.writeFileSync(path.join(process.cwd(), 'reports', 'saucedemo-report.html'), html, 'utf8');
  }
}

function escapeHtml(value) {
  return String(value).replace(/[&<>'"]/g, (character) => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', "'":'&#39;', '"':'&quot;' })[character]);
}

module.exports = BeautifulReporter;
