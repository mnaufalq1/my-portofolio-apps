/**
 * Portfolio Application Entrypoint
 */

import { loadProjects, subscribeProjects } from "./data/projectsStore.js";
import { GenerativeBackground } from "./modules/bgCanvas.js";
import { initBackgroundHud, setBgMode, updateBgHudLabel } from "./modules/bgHud.js";
import { CommandPalette } from "./modules/commandPalette.js";
import { initContactForm, triggerCopyEmail } from "./modules/contactForm.js";
import { initCvDownloader, triggerCvDownload } from "./modules/cvDownloader.js";
import {
  applyLanguage,
  getCurrentLang,
  initLanguageEngine,
  onLanguageChange
} from "./modules/language.js";
import { initPortfolioEditor, openPortfolioEditor, renderEditorList } from "./modules/portfolioEditor.js";
import { renderProjects } from "./modules/portfolioRenderer.js";
import { applyTheme, initThemeEngine } from "./modules/theme.js";
import { initCustomCursor, initScrollAnimations } from "./modules/uiEffects.js";

document.addEventListener("DOMContentLoaded", async () => {
  const bgEngine = new GenerativeBackground("bg-canvas");

  initThemeEngine(() => {
    bgEngine.updateThemeColors();
  });

  initLanguageEngine();
  initBackgroundHud(bgEngine);

  const cmdPalette = new CommandPalette({
    getLang: getCurrentLang,
    onSelectTheme: applyTheme,
    onSelectBgMode: setBgMode,
    onSelectLang: applyLanguage,
    onDownloadCv: triggerCvDownload,
    onCopyEmail: triggerCopyEmail,
    onManagePortfolio: openPortfolioEditor
  });

  onLanguageChange(() => {
    updateBgHudLabel();
    renderProjects();
    renderEditorList();
    if (cmdPalette.isOpen) {
      cmdPalette.renderList();
    }
  });

  subscribeProjects(() => {
    renderProjects();
  });

  await loadProjects();
  initPortfolioEditor();
  initCustomCursor();
  initContactForm();
  initCvDownloader();
  initScrollAnimations();
});

