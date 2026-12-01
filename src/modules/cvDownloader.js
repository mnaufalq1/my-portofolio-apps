/**
 * Bilingual Client-Side CV Compiler & Downloader
 */

import { getCurrentLang } from "./language.js";

export function triggerCvDownload() {
  const isEn = getCurrentLang() === "en";

  const resumeHTML = isEn
    ? `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Resume - Junior Fullstack Developer & Muslim Programmer</title>
  <style>
    body { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; background-color: #F9F9F7; color: #1A1B1E; padding: 4rem 3rem; max-width: 800px; margin: 0 auto; line-height: 1.6; }
    header { border-bottom: 2px solid #1A1B1E; padding-bottom: 2rem; margin-bottom: 3rem; display: flex; justify-content: space-between; align-items: flex-end; }
    h1 { font-size: 2.5rem; font-weight: 700; letter-spacing: -0.04em; margin: 0; text-transform: uppercase; }
    .subtitle { font-family: monospace; font-size: 0.9rem; color: #FF4D00; text-transform: uppercase; margin-top: 0.5rem; }
    .contact-info { text-align: right; font-size: 0.9rem; }
    section { margin-bottom: 3rem; }
    h2 { font-size: 1.25rem; text-transform: uppercase; border-bottom: 1px solid #1A1B1E; padding-bottom: 0.5rem; margin-bottom: 1.5rem; letter-spacing: -0.02em; }
    .experience-item { margin-bottom: 2rem; }
    .item-header { display: flex; justify-content: space-between; font-weight: 600; margin-bottom: 0.5rem; }
    .item-role { color: #FF4D00; }
    .item-description { color: #555; font-size: 0.95rem; }
    .skills-list { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; font-size: 0.9rem; }
    .skill-category { font-weight: 600; margin-bottom: 0.25rem; }
  </style>
</head>
<body>
  <header>
    <div>
      <h1>Muhammad Naufal</h1>
      <div class="subtitle">Junior Fullstack Developer & Muslim Programmer</div>
    </div>
    <div class="contact-info">
      <div>mnaufalq1@gmail.com</div>
      <div>Yogyakarta, Indonesia</div>
      <div>github.com/mnaufalq1</div>
    </div>
  </header>
  <section>
    <h2>Professional Profile</h2>
    <p>A junior fullstack developer dedicated to building modern web applications with efficient architecture and responsive interfaces.</p>
  </section>
  <section>
    <h2>Work Experience</h2>
    <div class="experience-item">
      <div class="item-header">
        <div>JUNIOR FULLSTACK DEVELOPER</div>
        <div>2026 — Present</div>
      </div>
      <div class="item-role">Junior Fullstack Developer</div>
      <p class="item-description">Building End-to-End Web Applications with Modern Architecture, Robust RESTful APIs, Relational Database Design, High-Performance, and Efficient User Interfaces.</p>
    </div>
  </section>
  <section>
    <h2>Technical & Core Disciplines</h2>
    <div class="skills-list">
      <div>
        <div class="skill-category">AQIDAH & THEOLOGY</div>
        <div>Tawheed, Articles of Faith, Ushuluddin, Islamic Studies</div>
      </div>
      <div>
        <div class="skill-category">FULLSTACK DEVELOPMENT</div>
        <div>TypeScript, React, Node.js, Express, PostgreSQL, REST APIs</div>
      </div>
      <div>
        <div class="skill-category">ISLAMIC HISTORY</div>
        <div>Seerah Nabawiyyah, Rashidun Caliphate, Tarikh & Civilization</div>
      </div>
    </div>
  </section>
</body>
</html>`
    : `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>Resume - Junior Fullstack Developer & Muslim Programmer</title>
  <style>
    body { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; background-color: #F9F9F7; color: #1A1B1E; padding: 4rem 3rem; max-width: 800px; margin: 0 auto; line-height: 1.6; }
    header { border-bottom: 2px solid #1A1B1E; padding-bottom: 2rem; margin-bottom: 3rem; display: flex; justify-content: space-between; align-items: flex-end; }
    h1 { font-size: 2.5rem; font-weight: 700; letter-spacing: -0.04em; margin: 0; text-transform: uppercase; }
    .subtitle { font-family: monospace; font-size: 0.9rem; color: #FF4D00; text-transform: uppercase; margin-top: 0.5rem; }
    .contact-info { text-align: right; font-size: 0.9rem; }
    section { margin-bottom: 3rem; }
    h2 { font-size: 1.25rem; text-transform: uppercase; border-bottom: 1px solid #1A1B1E; padding-bottom: 0.5rem; margin-bottom: 1.5rem; letter-spacing: -0.02em; }
    .experience-item { margin-bottom: 2rem; }
    .item-header { display: flex; justify-content: space-between; font-weight: 600; margin-bottom: 0.5rem; }
    .item-role { color: #FF4D00; }
    .item-description { color: #555; font-size: 0.95rem; }
    .skills-list { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; font-size: 0.9rem; }
    .skill-category { font-weight: 600; margin-bottom: 0.25rem; }
  </style>
</head>
<body>
  <header>
    <div>
      <h1>Muhammad Naufal</h1>
      <div class="subtitle">Junior Fullstack Developer & Muslim Programmer</div>
    </div>
    <div class="contact-info">
      <div>mnaufalq1@gmail.com</div>
      <div>Yogyakarta, Indonesia</div>
      <div>github.com/mnaufalq1</div>
    </div>
  </header>
  <section>
    <h2>Profil Singkat</h2>
    <p>Seorang pengembang fullstack junior yang berdedikasi untuk membangun aplikasi web modern dengan arsitektur yang efisien dan antarmuka yang responsif.</p>
  </section>
  <section>
    <h2>Pengalaman Kerja</h2>
    <div class="experience-item">
      <div class="item-header">
        <div>PROGRAMMER</div>
        <div>2026 — Sekarang</div>
      </div>
      <div class="item-role">Pengembang Web Fullstack</div>
      <p class="item-description">Pengembangan aplikasi web end-to-end dengan arsitektur modern, RESTful API, manajemen basis data, performa tinggi, dan antarmuka responsif yang efisien.</p>
    </div>
  </section>
  <section>
    <h2>Keahlian Teknis & Disiplin</h2>
    <div class="skills-list">
      <div>
        <div class="skill-category">AKIDAH & TAUHID</div>
        <div>Tauhid & Rukun Iman, Ushuluddin, Pemurnian Keyakinan, Studi Islam</div>
      </div>
      <div>
        <div class="skill-category">PEMROGRAMAN FULLSTACK</div>
        <div>TypeScript, React, Node.js, Express, Basis Data SQL, RESTful API</div>
      </div>
      <div>
        <div class="skill-category">SEJARAH ISLAM</div>
        <div>Sirah Nabawiyah, Khulafaur Rasyidin, Tarikh Khilafah & Peradaban Islam</div>
      </div>
    </div>
  </section>
</body>
</html>`;

  const blob = new Blob([resumeHTML], { type: "text/html" });
  const url = URL.createObjectURL(blob);

  const virtualLink = document.createElement("a");
  virtualLink.href = url;
  virtualLink.download = isEn
    ? "RESUME_CREATIVE_PORTFOLIO.html"
    : "RESUME_PORTOFOLIO_KREATIF.html";
  document.body.appendChild(virtualLink);
  virtualLink.click();

  document.body.removeChild(virtualLink);
  setTimeout(() => URL.revokeObjectURL(url), 150);
}

export function initCvDownloader() {
  const downloadBtn = document.getElementById("download-cv-btn");
  if (!downloadBtn) return;

  downloadBtn.addEventListener("click", (e) => {
    e.preventDefault();
    triggerCvDownload();
  });
}

