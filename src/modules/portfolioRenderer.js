/**
 * Dynamic Portfolio Bento Grid Renderer
 */

import { getProjects } from "../data/projectsStore.js";
import { getCurrentLang, getTranslations } from "./language.js";

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function pickLocalized(field, lang) {
  if (typeof field === "object" && field !== null) {
    return field[lang] || field.id || field.en || "";
  }
  return String(field || "");
}

export function renderProjects(projectsList = null) {
  const gridContainer = document.getElementById("portfolio-grid");
  if (!gridContainer) return;

  const lang = getCurrentLang();
  const t = getTranslations(lang);
  const items = projectsList || getProjects();

  gridContainer.innerHTML = "";

  if (items.length === 0) {
    const emptyEl = document.createElement("div");
    emptyEl.className = "mono";
    emptyEl.style.color = "var(--muted)";
    emptyEl.style.padding = "2rem 0";
    emptyEl.textContent = t.portfolioEmpty || "No portfolio works yet.";
    gridContainer.appendChild(emptyEl);
    return;
  }

  items.forEach((proj, idx) => {
    const title = escapeHtml(pickLocalized(proj.title, lang));
    const category = escapeHtml(pickLocalized(proj.category, lang));
    const description = escapeHtml(pickLocalized(proj.description, lang));
    const year = escapeHtml(proj.year);
    const image = escapeHtml(proj.image);
    const link = escapeHtml(proj.link || "#");
    const website = escapeHtml(proj.website || "");
    const linkText = escapeHtml(t.projectLinkText || "SOURCE CODE");
    const liveText = escapeHtml(t.projectLiveText || "LIVE WEBSITE");

    const liveLinkHtml = website
      ? `<a href="${website}" target="_blank" rel="noopener noreferrer" class="project-link project-link-live">
          <span>${liveText}</span>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M1 11L11 1M11 1H3M11 1V9" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </a>`
      : "";

    const card = document.createElement("article");
    const staggerDelayClass = `reveal-delay-${(idx % 4) + 1}`;
    card.className = `project-card scroll-reveal ${staggerDelayClass} is-revealed`;
    card.id = `project-${proj.id}`;

    card.innerHTML = `
      <div class="project-img-container">
        <img src="${image}" alt="${title}" class="project-img" loading="lazy" />
      </div>
      <div class="project-content">
        <div class="project-meta">
          <span class="project-category mono">${category}</span>
          <span class="mono text-accent" style="font-size:0.75rem;">${year}</span>
        </div>
        <h3 class="project-title">${title}</h3>
        <p class="project-desc">${description}</p>
        <div class="project-footer">
          <a href="${link}" target="_blank" rel="noopener noreferrer" class="project-link">
            <span>${linkText}</span>
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M1 11L11 1M11 1H3M11 1V9" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </a>
          ${liveLinkHtml}
        </div>
      </div>
    `;

    gridContainer.appendChild(card);
  });
}

