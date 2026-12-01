/**
 * Background HUD Controller
 */

import { getTranslations } from "./language.js";

export const BG_MODES = [
  "quantum",
  "hyperspace",
  "swarm",
  "matrix",
  "sine",
  "off"
];

let bgEngineRef = null;

export function setBgMode(mode) {
  if (!bgEngineRef) return;
  bgEngineRef.setMode(mode);
  updateBgHudLabel();
}

export function updateBgHudLabel() {
  if (!bgEngineRef) return;
  const currentMode = bgEngineRef.getMode();
  const labelEl = document.getElementById("bg-hud-mode-name");
  const t = getTranslations();

  const modeNameMap = {
    quantum: t.bgModeQuantum,
    hyperspace: t.bgModeHyperspace,
    swarm: t.bgModeSwarm,
    matrix: t.bgModeMatrix,
    sine: t.bgModeSine,
    off: t.bgModeOff
  };

  if (labelEl) {
    labelEl.textContent = modeNameMap[currentMode] || currentMode;
  }

  document.querySelectorAll(".bg-hud-menu-item").forEach((item) => {
    const itemMode = item.getAttribute("data-bg-mode");
    item.classList.toggle("active", itemMode === currentMode);
  });
}

export function initBackgroundHud(bgEngine) {
  bgEngineRef = bgEngine;
  const modeBtn = document.getElementById("bg-hud-mode-btn");
  const nextBtn = document.getElementById("bg-hud-next-btn");
  const hudMenu = document.getElementById("bg-hud-menu");
  const menuItems = document.querySelectorAll(".bg-hud-menu-item");

  if (modeBtn && hudMenu) {
    modeBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      hudMenu.classList.toggle("active");
    });
  }

  document.addEventListener("click", (e) => {
    if (hudMenu && !e.target.closest("#bg-hud-container")) {
      hudMenu.classList.remove("active");
    }
  });

  if (nextBtn) {
    nextBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (!bgEngineRef) return;
      const currentMode = bgEngineRef.getMode();
      const currentIndex = BG_MODES.indexOf(currentMode);
      const nextMode = BG_MODES[(currentIndex + 1) % BG_MODES.length];
      setBgMode(nextMode);
    });
  }

  menuItems.forEach((item) => {
    item.addEventListener("click", () => {
      const mode = item.getAttribute("data-bg-mode");
      if (mode) {
        setBgMode(mode);
        if (hudMenu) hudMenu.classList.remove("active");
      }
    });
  });

  updateBgHudLabel();
}

