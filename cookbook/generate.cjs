const fs = require('fs');
const path = require('path');

const social = require('../src/data/socialCopyRecipes.json');
const image = require('../src/data/imageRecipes.json');
const video = require('../src/data/videoRecipes.json');

const allRecipes = [...social, ...image, ...video];

const sections = [
  { title: 'Social Copy', icon: '💬', recipes: social, color: '#C2410C', desc: 'Prompts for scroll-stopping social media posts across every platform.' },
  { title: 'Image Prompts', icon: '🎨', recipes: image, color: '#2563EB', desc: 'Prompts for stunning AI-generated images, graphics, and visual content.' },
  { title: 'Video Scripts', icon: '🎬', recipes: video, color: '#9333EA', desc: 'Prompts for video scripts, shot lists, and content series plans.' },
];

function esc(str) {
  if (!str) return '';
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function nl2br(str) {
  if (!str) return '';
  return esc(str).replace(/\n/g, '<br>');
}

function renderRecipe(r) {
  const catColor = r.category === 'Social Copy' ? '#C2410C' : r.category === 'Image Prompts' ? '#2563EB' : '#9333EA';
  return `
    <div class="recipe-page">
      <div class="recipe-header">
        <div class="recipe-meta">
          <span class="recipe-cat" style="background: ${catColor}15; color: ${catColor};">${esc(r.category)}</span>
          <span class="recipe-num">Recipe #${String(r.number).padStart(2, '0')}</span>
        </div>
        <h2 class="recipe-title">${esc(r.title)}</h2>
        <p class="recipe-desc">${esc(r.description)}</p>
      </div>

      <div class="recipe-body">
        <div class="recipe-section">
          <div class="recipe-section-header">
            <span class="recipe-emoji">🍽️</span>
            <div>
              <h3 class="recipe-section-title">Dish</h3>
              <span class="recipe-section-sub">What you're making</span>
            </div>
          </div>
          <div class="recipe-section-content">${nl2br(r.dish)}</div>
        </div>

        <div class="recipe-section">
          <div class="recipe-section-header">
            <span class="recipe-emoji">🧑‍🍳</span>
            <div>
              <h3 class="recipe-section-title">Diner</h3>
              <span class="recipe-section-sub">Who it's for</span>
            </div>
          </div>
          <div class="recipe-section-content">${nl2br(r.diner)}</div>
        </div>

        <div class="recipe-section">
          <div class="recipe-section-header">
            <span class="recipe-emoji">🌶️</span>
            <div>
              <h3 class="recipe-section-title">Flavor</h3>
              <span class="recipe-section-sub">The tone &amp; style</span>
            </div>
          </div>
          <div class="recipe-section-content">${nl2br(r.flavor)}</div>
        </div>

        <div class="recipe-section">
          <div class="recipe-section-header">
            <span class="recipe-emoji">📋</span>
            <div>
              <h3 class="recipe-section-title">Diet</h3>
              <span class="recipe-section-sub">The constraints</span>
            </div>
          </div>
          <div class="recipe-section-content">${nl2br(r.diet)}</div>
        </div>

        <div class="recipe-section">
          <div class="recipe-section-header">
            <span class="recipe-emoji">🎨</span>
            <div>
              <h3 class="recipe-section-title">Plating</h3>
              <span class="recipe-section-sub">The structure</span>
            </div>
          </div>
          <div class="recipe-section-content">${nl2br(r.plating)}</div>
        </div>

        <div class="recipe-section">
          <div class="recipe-section-header">
            <span class="recipe-emoji">✅</span>
            <div>
              <h3 class="recipe-section-title">Taste Test</h3>
              <span class="recipe-section-sub">The quality check</span>
            </div>
          </div>
          <div class="recipe-section-content">${nl2br(r.tasteTest)}</div>
        </div>
      </div>

      <div class="recipe-variations">
        <h4 class="variations-title">🔄 Variations</h4>
        <div class="variations-tags">
          ${r.variations.map(v => `<span class="variation-tag">${esc(v)}</span>`).join('\n          ')}
        </div>
      </div>
    </div>`;
}

function renderTocSection(section, startNum) {
  return `
    <div class="toc-section">
      <div class="toc-section-header">
        <span class="toc-icon">${section.icon}</span>
        <div>
          <h3 class="toc-section-title" style="color: ${section.color};">${esc(section.title)}</h3>
          <span class="toc-section-count">${section.recipes.length} recipes</span>
        </div>
      </div>
      <div class="toc-list">
        ${section.recipes.map(r => `
          <div class="toc-item">
            <span class="toc-num">${String(r.number).padStart(2, '0')}</span>
            <span class="toc-name">${esc(r.title)}</span>
          </div>`).join('')}
      </div>
    </div>`;
}

const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>The Prompt Chef — Cookbook</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,wght@0,400;0,500;0,600;0,700;1,400&family=DM+Serif+Display:ital@0;1&family=JetBrains+Mono:wght@400;500&display=swap');

    :root {
      --canvas: #FAFAF8;
      --cream: #F3F0EB;
      --text: #1C1917;
      --text-sec: #57534E;
      --text-muted: #A8A29E;
      --accent: #C2410C;
      --accent-tint: #FFF7ED;
      --border: #E7E5E4;
      --dark: #1C1917;
      --font-h: 'DM Serif Display', Georgia, serif;
      --font-b: 'DM Sans', system-ui, sans-serif;
      --font-m: 'JetBrains Mono', monospace;
    }

    * { margin: 0; padding: 0; box-sizing: border-box; }

    @page {
      size: A4;
      margin: 0;
    }

    body {
      font-family: var(--font-b);
      font-size: 11pt;
      line-height: 1.6;
      color: var(--text);
      background: white;
      -webkit-font-smoothing: antialiased;
    }

    /* ── Cover ── */
    .cover {
      width: 100%;
      min-height: 100vh;
      background: linear-gradient(155deg, #1C1917 0%, #292524 60%, #1C1917 100%);
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      text-align: center;
      padding: 4rem 3rem;
      page-break-after: always;
      position: relative;
      overflow: hidden;
    }

    .cover::before {
      content: '';
      position: absolute;
      top: -50%;
      right: -30%;
      width: 80%;
      height: 80%;
      background: radial-gradient(circle, rgba(194,65,12,0.12) 0%, transparent 60%);
      pointer-events: none;
    }

    .cover::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      height: 4px;
      background: linear-gradient(90deg, #C2410C, #FB923C, #C2410C);
    }

    .cover-icon {
      width: 72px;
      height: 72px;
      border-radius: 50%;
      background: linear-gradient(135deg, #C2410C, #FB923C);
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 2.5rem;
      box-shadow: 0 8px 32px rgba(194,65,12,0.3);
      position: relative;
      z-index: 1;
    }

    .cover-label {
      font-family: var(--font-m);
      font-size: 0.7rem;
      text-transform: uppercase;
      letter-spacing: 0.2em;
      color: rgba(255,255,255,0.35);
      margin-bottom: 1rem;
      position: relative;
      z-index: 1;
    }

    .cover h1 {
      font-family: var(--font-h);
      font-size: 3.5rem;
      color: white;
      line-height: 1.1;
      margin-bottom: 0.5rem;
      position: relative;
      z-index: 1;
    }

    .cover h1 span { color: #FB923C; }

    .cover-divider {
      width: 48px;
      height: 2px;
      background: linear-gradient(90deg, #C2410C, #FB923C);
      margin: 1.5rem auto;
      border-radius: 1px;
      position: relative;
      z-index: 1;
    }

    .cover-sub {
      font-size: 1.05rem;
      color: rgba(255,255,255,0.5);
      max-width: 400px;
      line-height: 1.7;
      position: relative;
      z-index: 1;
    }

    .cover-meta {
      margin-top: 3rem;
      display: flex;
      gap: 1.5rem;
      position: relative;
      z-index: 1;
    }

    .cover-pill {
      font-family: var(--font-m);
      font-size: 0.65rem;
      color: rgba(255,255,255,0.3);
      background: rgba(255,255,255,0.05);
      padding: 6px 14px;
      border-radius: 999px;
      border: 1px solid rgba(255,255,255,0.06);
    }

    /* ── About page ── */
    .about-page {
      padding: 4rem 3.5rem;
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      justify-content: center;
      page-break-after: always;
      background: var(--canvas);
    }

    .about-page h2 {
      font-family: var(--font-h);
      font-size: 2rem;
      margin-bottom: 1.5rem;
      color: var(--text);
    }

    .about-page p {
      color: var(--text-sec);
      max-width: 560px;
      margin-bottom: 1rem;
      line-height: 1.8;
    }

    .format-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
      margin-top: 2rem;
      max-width: 600px;
    }

    .format-item {
      display: flex;
      gap: 10px;
      padding: 14px;
      background: white;
      border: 1px solid var(--border);
      border-radius: 10px;
    }

    .format-emoji { font-size: 1.2rem; flex-shrink: 0; margin-top: 2px; }

    .format-name {
      font-weight: 600;
      font-size: 0.85rem;
      color: var(--text);
      display: block;
    }

    .format-desc {
      font-size: 0.75rem;
      color: var(--text-muted);
      display: block;
      margin-top: 2px;
    }

    /* ── TOC ── */
    .toc-page {
      padding: 3.5rem;
      min-height: 100vh;
      page-break-after: always;
      background: var(--canvas);
    }

    .toc-page > h2 {
      font-family: var(--font-h);
      font-size: 2rem;
      margin-bottom: 0.5rem;
    }

    .toc-page > p {
      color: var(--text-muted);
      margin-bottom: 2.5rem;
      font-size: 0.9rem;
    }

    .toc-section {
      margin-bottom: 2rem;
    }

    .toc-section-header {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 0.75rem;
    }

    .toc-icon { font-size: 1.3rem; }

    .toc-section-title {
      font-family: var(--font-h);
      font-size: 1.2rem;
    }

    .toc-section-count {
      font-size: 0.75rem;
      color: var(--text-muted);
    }

    .toc-list {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 2px;
    }

    .toc-item {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 8px 12px;
      border-radius: 6px;
      font-size: 0.85rem;
    }

    .toc-item:nth-child(odd) { background: var(--cream); }

    .toc-num {
      font-family: var(--font-m);
      font-size: 0.7rem;
      color: var(--text-muted);
      min-width: 22px;
    }

    .toc-name {
      color: var(--text-sec);
    }

    /* ── Section Divider ── */
    .section-divider {
      min-height: 50vh;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      text-align: center;
      padding: 4rem;
      page-break-before: always;
      page-break-after: always;
      background: var(--cream);
    }

    .section-divider-icon {
      font-size: 2.5rem;
      margin-bottom: 1.5rem;
    }

    .section-divider h2 {
      font-family: var(--font-h);
      font-size: 2.5rem;
      margin-bottom: 0.5rem;
    }

    .section-divider p {
      color: var(--text-sec);
      max-width: 400px;
      font-size: 0.95rem;
    }

    .section-divider-count {
      font-family: var(--font-m);
      font-size: 0.75rem;
      color: var(--text-muted);
      margin-top: 1rem;
      background: white;
      padding: 6px 16px;
      border-radius: 999px;
      border: 1px solid var(--border);
    }

    /* ── Recipe ── */
    .recipe-page {
      padding: 2.5rem 3rem;
      page-break-inside: avoid;
      page-break-before: always;
      background: white;
      min-height: auto;
    }

    .recipe-header {
      margin-bottom: 1.5rem;
      padding-bottom: 1.25rem;
      border-bottom: 1px solid var(--border);
    }

    .recipe-meta {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-bottom: 0.75rem;
    }

    .recipe-cat {
      font-size: 0.7rem;
      font-weight: 600;
      padding: 4px 10px;
      border-radius: 999px;
    }

    .recipe-num {
      font-family: var(--font-m);
      font-size: 0.7rem;
      color: var(--text-muted);
    }

    .recipe-title {
      font-family: var(--font-h);
      font-size: 1.6rem;
      color: var(--text);
      margin-bottom: 0.5rem;
      line-height: 1.2;
    }

    .recipe-desc {
      font-size: 0.9rem;
      color: var(--text-sec);
      line-height: 1.6;
    }

    .recipe-body {
      display: flex;
      flex-direction: column;
      gap: 1.25rem;
    }

    .recipe-section {
      background: var(--canvas);
      border-radius: 10px;
      padding: 1rem 1.25rem;
      border: 1px solid var(--border);
    }

    .recipe-section-header {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-bottom: 0.5rem;
    }

    .recipe-emoji { font-size: 1.1rem; flex-shrink: 0; }

    .recipe-section-title {
      font-family: var(--font-h);
      font-size: 1rem;
      color: var(--text);
      display: inline;
    }

    .recipe-section-sub {
      font-size: 0.7rem;
      color: var(--accent);
      font-weight: 500;
      margin-left: 4px;
    }

    .recipe-section-content {
      font-size: 0.85rem;
      color: var(--text-sec);
      line-height: 1.7;
    }

    .recipe-variations {
      margin-top: 1.25rem;
      padding-top: 1rem;
      border-top: 1px solid var(--border);
    }

    .variations-title {
      font-size: 0.8rem;
      font-weight: 600;
      color: var(--text);
      margin-bottom: 0.5rem;
    }

    .variations-tags {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }

    .variation-tag {
      font-size: 0.75rem;
      font-weight: 500;
      padding: 4px 12px;
      border-radius: 999px;
      background: var(--cream);
      color: var(--text-sec);
      border: 1px solid var(--border);
    }

    /* ── Back cover ── */
    .back-cover {
      min-height: 100vh;
      background: var(--dark);
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      text-align: center;
      padding: 4rem;
      page-break-before: always;
      position: relative;
    }

    .back-cover::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      height: 4px;
      background: linear-gradient(90deg, #C2410C, #FB923C, #C2410C);
    }

    .back-cover h2 {
      font-family: var(--font-h);
      font-size: 2.5rem;
      color: white;
      margin-bottom: 1rem;
    }

    .back-cover h2 span { color: #FB923C; }

    .back-cover p {
      color: rgba(255,255,255,0.45);
      max-width: 380px;
      line-height: 1.7;
      font-size: 0.95rem;
    }

    .back-cover-url {
      margin-top: 2rem;
      font-family: var(--font-m);
      font-size: 0.8rem;
      color: var(--accent);
      background: rgba(194,65,12,0.1);
      padding: 8px 20px;
      border-radius: 999px;
    }

    /* ── Print ── */
    @media print {
      body { background: white; }
      .recipe-page { page-break-inside: avoid; }
      .cover, .about-page, .toc-page, .section-divider, .back-cover {
        page-break-after: always;
      }
    }

    /* ── Screen viewing comfort ── */
    @media screen {
      body {
        max-width: 800px;
        margin: 0 auto;
        background: #E5E2DD;
      }

      .cover, .about-page, .toc-page, .section-divider, .recipe-page, .back-cover {
        margin-bottom: 8px;
        box-shadow: 0 2px 16px rgba(0,0,0,0.08);
      }
    }
  </style>
</head>
<body>

  <!-- COVER -->
  <div class="cover">
    <div class="cover-icon">
      <svg width="32" height="32" viewBox="0 0 24 24" fill="white">
        <path d="M12 2C9.5 2 7.3 3.2 6.2 5.1 5.1 4.6 3.8 5 3 6c-.9 1.1-.8 2.7.1 3.7.5.5.6 1.1.4 1.8-.2.5-.3 1-.3 1.5 0 1.2.6 2.2 1.5 2.8.2.1.3.3.3.5V18h14v-1.7c0-.2.1-.4.3-.5.9-.6 1.5-1.6 1.5-2.8 0-.5-.1-1-.3-1.5-.2-.7-.1-1.3.4-1.8.9-1 1-2.6.1-3.7-.8-1-2.1-1.4-3.2-.9C15.7 3.2 14.5 2 12 2z"/>
        <rect x="5" y="18" width="14" height="2" rx="1"/>
        <rect x="6" y="20.5" width="12" height="1.5" rx=".75" opacity="0.6"/>
      </svg>
    </div>
    <span class="cover-label">The Prompt Chef presents</span>
    <h1>The Prompt<br><span>Cookbook</span></h1>
    <div class="cover-divider"></div>
    <p class="cover-sub">50 battle-tested prompt recipes for social posts, images &amp; videos that actually work. Copy. Paste. Get results.</p>
    <div class="cover-meta">
      <span class="cover-pill">50 recipes</span>
      <span class="cover-pill">3 categories</span>
      <span class="cover-pill">v1.0 · 2025</span>
    </div>
  </div>

  <!-- ABOUT / HOW TO USE -->
  <div class="about-page">
    <h2>How to use this cookbook</h2>
    <p>Every recipe in this book follows the same 6-part format. Learn it once, then use it to build your own recipes from scratch.</p>
    <p>Each part maps to a decision you're making about your prompt — what to create, who it's for, what it should sound like, what the rules are, how it should be structured, and how to check the quality.</p>
    <p>You can copy any recipe word-for-word, or use the <strong>Variations</strong> at the bottom of each recipe to remix it for your specific needs.</p>

    <div class="format-grid">
      <div class="format-item">
        <span class="format-emoji">🍽️</span>
        <div>
          <span class="format-name">Dish</span>
          <span class="format-desc">What you're making — the output format</span>
        </div>
      </div>
      <div class="format-item">
        <span class="format-emoji">🧑‍🍳</span>
        <div>
          <span class="format-name">Diner</span>
          <span class="format-desc">Who it's for — your target audience</span>
        </div>
      </div>
      <div class="format-item">
        <span class="format-emoji">🌶️</span>
        <div>
          <span class="format-name">Flavor</span>
          <span class="format-desc">The tone &amp; style of the output</span>
        </div>
      </div>
      <div class="format-item">
        <span class="format-emoji">📋</span>
        <div>
          <span class="format-name">Diet</span>
          <span class="format-desc">The constraints and rules</span>
        </div>
      </div>
      <div class="format-item">
        <span class="format-emoji">🎨</span>
        <div>
          <span class="format-name">Plating</span>
          <span class="format-desc">How the output is structured</span>
        </div>
      </div>
      <div class="format-item">
        <span class="format-emoji">✅</span>
        <div>
          <span class="format-name">Taste Test</span>
          <span class="format-desc">The built-in quality check</span>
        </div>
      </div>
    </div>
  </div>

  <!-- TABLE OF CONTENTS -->
  <div class="toc-page">
    <h2>Table of Contents</h2>
    <p>50 recipes across 3 categories. Pick your outcome, copy the recipe.</p>
    ${sections.map(s => renderTocSection(s)).join('\n')}
  </div>

  <!-- SECTIONS + RECIPES -->
  ${sections.map(section => `
    <div class="section-divider">
      <span class="section-divider-icon">${section.icon}</span>
      <h2 style="color: ${section.color};">${esc(section.title)}</h2>
      <p>${esc(section.desc)}</p>
      <span class="section-divider-count">${section.recipes.length} recipes</span>
    </div>
    ${section.recipes.map(r => renderRecipe(r)).join('\n')}
  `).join('\n')}

  <!-- BACK COVER -->
  <div class="back-cover">
    <h2>Now go<br><span>cook something.</span></h2>
    <p>You've got 50 recipes. Pick one, paste it into your favorite AI tool, and see what comes out. Then remix it, make it yours, and share what you create.</p>
    <span class="back-cover-url">ThePromptChef.com</span>
  </div>

</body>
</html>`;

const outPath = path.join(__dirname, 'ThePromptChef-Cookbook.html');
fs.writeFileSync(outPath, html, 'utf-8');
console.log(`Cookbook written to ${outPath}`);
console.log(`Total recipes: ${allRecipes.length}`);
console.log(`File size: ${(fs.statSync(outPath).size / 1024).toFixed(1)} KB`);
