/**
 * Dynamic Color Theme Engine
 */

export const THEME_LIST = [
  "cyber-neon",
  "deep-obsidian",
  "solar-amber",
  "matrix-emerald",
  "aurora-flow",
  "light"
];

let currentTheme = localStorage.getItem("portfolio-theme") || "cyber-neon";
let onThemeChangeCallback = null;

export function getCurrentTheme() {
  return currentTheme;
}

export function applyTheme(themeName) {
  if (!THEME_LIST.includes(themeName)) {
    themeName = "cyber-neon";
  }

  currentTheme = themeName;
  document.documentElement.setAttribute("data-theme", themeName);
  localStorage.setItem("portfolio-theme", themeName);

  const themeToggleText = document.getElementById("theme-toggle-text");
  if (themeToggleText) {
    themeToggleText.textContent = themeName.replace("-", " ").toUpperCase();
  }

  if (onThemeChangeCallback) {
    onThemeChangeCallback(themeName);
  }
}

export function initThemeEngine(onThemeChange) {
  onThemeChangeCallback = onThemeChange || null;
  const themeToggleBtn = document.getElementById("theme-toggle");

  applyTheme(currentTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      const currentIndex = THEME_LIST.indexOf(currentTheme);
      const nextTheme = THEME_LIST[(currentIndex + 1) % THEME_LIST.length];
      applyTheme(nextTheme);
    });
  }
}

