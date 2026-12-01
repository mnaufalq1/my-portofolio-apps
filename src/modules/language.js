/**
 * Bilingual i18n Engine (ID / EN)
 * Uses data-i18n, data-i18n-html, and data-i18n-placeholder attributes.
 */

import { I18N_DATA } from "../data/i18n.js";

let currentLang = localStorage.getItem("portfolio-lang") || "id";
const langListeners = new Set();

export function getCurrentLang() {
  return currentLang;
}

export function getTranslations(lang = currentLang) {
  return I18N_DATA[lang] || I18N_DATA.id;
}

export function onLanguageChange(callback) {
  langListeners.add(callback);
  return () => langListeners.delete(callback);
}

export function applyLanguage(lang) {
  currentLang = lang === "en" ? "en" : "id";
  localStorage.setItem("portfolio-lang", currentLang);
  document.documentElement.setAttribute("lang", currentLang);

  const t = getTranslations(currentLang);

  const btnId = document.getElementById("lang-btn-id");
  const btnEn = document.getElementById("lang-btn-en");
  if (btnId && btnEn) {
    btnId.classList.toggle("active", currentLang === "id");
    btnEn.classList.toggle("active", currentLang === "en");
  }

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (key && t[key] !== undefined) {
      el.textContent = t[key];
    }
  });

  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.getAttribute("data-i18n-html");
    if (key && t[key] !== undefined) {
      el.innerHTML = t[key];
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (key && t[key] !== undefined) {
      el.placeholder = t[key];
    }
  });

  langListeners.forEach((cb) => cb(currentLang, t));
}

export function initLanguageEngine() {
  const btnId = document.getElementById("lang-btn-id");
  const btnEn = document.getElementById("lang-btn-en");

  applyLanguage(currentLang);

  if (btnId) {
    btnId.addEventListener("click", (e) => {
      e.stopPropagation();
      applyLanguage("id");
    });
  }

  if (btnEn) {
    btnEn.addEventListener("click", (e) => {
      e.stopPropagation();
      applyLanguage("en");
    });
  }
}

