/**
 * In-App Visual Portfolio Card Editor
 * Allows adding, editing, reordering, deleting, and importing/exporting projects.json
 */

import {
  addProject,
  deleteProject,
  exportProjectsJson,
  getProjects,
  hasCustomLocalChanges,
  importProjectsJson,
  moveProject,
  resetProjectsToDefault,
  updateProject
} from "../data/projectsStore.js";
import { getCurrentLang, getTranslations } from "./language.js";

let editingId = null;

function getElements() {
  return {
    modal: document.getElementById("portfolio-editor-modal"),
    openBtn: document.getElementById("manage-works-btn"),
    closeBtn: document.getElementById("editor-close-btn"),
    localBadge: document.getElementById("editor-local-badge"),
    toolbar: document.getElementById("editor-toolbar"),
    addNewBtn: document.getElementById("editor-add-btn"),
    exportBtn: document.getElementById("editor-export-btn"),
    importBtn: document.getElementById("editor-import-btn"),
    importInput: document.getElementById("editor-import-file"),
    resetBtn: document.getElementById("editor-reset-btn"),
    listContainer: document.getElementById("editor-project-list"),
    form: document.getElementById("editor-project-form"),
    formTitle: document.getElementById("editor-form-title"),
    cancelBtn: document.getElementById("editor-cancel-btn"),
    titleId: document.getElementById("editor-title-id"),
    titleEn: document.getElementById("editor-title-en"),
    catId: document.getElementById("editor-cat-id"),
    catEn: document.getElementById("editor-cat-en"),
    descId: document.getElementById("editor-desc-id"),
    descEn: document.getElementById("editor-desc-en"),
    year: document.getElementById("editor-year"),
    link: document.getElementById("editor-link"),
    website: document.getElementById("editor-website"),
    image: document.getElementById("editor-image"),
    imageFile: document.getElementById("editor-image-file"),
    imageUploadBtn: document.getElementById("editor-image-upload-btn"),
    imagePreview: document.getElementById("editor-image-preview")
  };
}

export function openPortfolioEditor() {
  const els = getElements();
  if (!els.modal) return;
  showListView();
  renderEditorList();
  els.modal.classList.add("active");
}

export function closePortfolioEditor() {
  const els = getElements();
  if (!els.modal) return;
  els.modal.classList.remove("active");
  showListView();
}

function showListView() {
  const els = getElements();
  editingId = null;
  if (els.form) els.form.classList.remove("active");
  if (els.listContainer) els.listContainer.style.display = "flex";
  if (els.toolbar) els.toolbar.style.display = "flex";
}

function showFormView(project = null) {
  const els = getElements();
  const t = getTranslations();
  editingId = project ? project.id : null;

  if (els.formTitle) {
    els.formTitle.textContent = project ? t.editorFormEditTitle : t.editorFormAddTitle;
  }

  els.titleId.value = project?.title?.id || "";
  els.titleEn.value = project?.title?.en || "";
  els.catId.value = project?.category?.id || "Digital / Aplikasi";
  els.catEn.value = project?.category?.en || "Digital / Application";
  els.descId.value = project?.description?.id || "";
  els.descEn.value = project?.description?.en || "";
  els.year.value = project?.year || String(new Date().getFullYear());
  els.link.value = project?.link || "https://github.com/mnaufalq1";
  els.website.value = project?.website || "";
  els.image.value = project?.image || "/images/Picture1.png";
  updateImagePreview(els.image.value);

  if (els.listContainer) els.listContainer.style.display = "none";
  if (els.toolbar) els.toolbar.style.display = "none";
  if (els.form) els.form.classList.add("active");
}

function updateImagePreview(src) {
  const { imagePreview } = getElements();
  if (!imagePreview) return;
  imagePreview.src = src || "/images/Picture1.png";
}

export function renderEditorList() {
  const els = getElements();
  if (!els.listContainer) return;

  const lang = getCurrentLang();
  const t = getTranslations(lang);
  const items = getProjects();

  if (els.localBadge) {
    els.localBadge.classList.toggle("visible", hasCustomLocalChanges());
  }

  els.listContainer.innerHTML = "";

  if (items.length === 0) {
    const empty = document.createElement("div");
    empty.className = "mono";
    empty.style.color = "var(--muted)";
    empty.style.padding = "1.5rem 0";
    empty.textContent = t.portfolioEmpty;
    els.listContainer.appendChild(empty);
    return;
  }

  items.forEach((proj, idx) => {
    const row = document.createElement("div");
    row.className = "editor-item";

    const img = document.createElement("img");
    img.className = "editor-item-thumb";
    img.src = proj.image;
    img.alt = proj.title?.[lang] || proj.title?.id || "";

    const info = document.createElement("div");
    info.className = "editor-item-info";

    const title = document.createElement("h4");
    title.className = "editor-item-title";
    title.textContent = proj.title?.[lang] || proj.title?.id || "";

    const meta = document.createElement("div");
    meta.className = "editor-item-meta";
    meta.textContent = `${proj.category?.[lang] || proj.category?.id || ""} • ${proj.year}`;

    info.append(title, meta);

    const actions = document.createElement("div");
    actions.className = "editor-item-actions";

    const upBtn = document.createElement("button");
    upBtn.type = "button";
    upBtn.className = "editor-btn";
    upBtn.textContent = "↑";
    upBtn.disabled = idx === 0;
    upBtn.addEventListener("click", () => {
      moveProject(idx, -1);
      renderEditorList();
    });

    const downBtn = document.createElement("button");
    downBtn.type = "button";
    downBtn.className = "editor-btn";
    downBtn.textContent = "↓";
    downBtn.disabled = idx === items.length - 1;
    downBtn.addEventListener("click", () => {
      moveProject(idx, 1);
      renderEditorList();
    });

    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.className = "editor-btn";
    editBtn.textContent = "EDIT";
    editBtn.addEventListener("click", () => showFormView(proj));

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "editor-btn editor-btn-danger";
    delBtn.textContent = "✕";
    delBtn.addEventListener("click", () => {
      if (window.confirm(t.editorConfirmDelete)) {
        deleteProject(proj.id);
        renderEditorList();
      }
    });

    actions.append(upBtn, downBtn, editBtn, delBtn);
    row.append(img, info, actions);
    els.listContainer.appendChild(row);
  });
}

export function initPortfolioEditor() {
  const els = getElements();
  if (!els.modal) return;

  els.openBtn?.addEventListener("click", openPortfolioEditor);
  els.closeBtn?.addEventListener("click", closePortfolioEditor);
  els.cancelBtn?.addEventListener("click", showListView);
  els.addNewBtn?.addEventListener("click", () => showFormView(null));
  els.exportBtn?.addEventListener("click", () => exportProjectsJson());

  els.modal.addEventListener("click", (e) => {
    if (e.target === els.modal) closePortfolioEditor();
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && els.modal.classList.contains("active")) {
      closePortfolioEditor();
    }
  });

  els.importBtn?.addEventListener("click", () => els.importInput?.click());
  els.importInput?.addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      await importProjectsJson(file);
      renderEditorList();
    } catch (err) {
      window.alert(`Gagal mengimpor JSON: ${err.message}`);
    } finally {
      els.importInput.value = "";
    }
  });

  els.resetBtn?.addEventListener("click", async () => {
    const t = getTranslations();
    if (window.confirm(t.editorConfirmReset)) {
      await resetProjectsToDefault();
      renderEditorList();
    }
  });

  els.image?.addEventListener("input", () => updateImagePreview(els.image.value));
  els.imageUploadBtn?.addEventListener("click", () => els.imageFile?.click());
  els.imageFile?.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result || "");
      els.image.value = dataUrl;
      updateImagePreview(dataUrl);
    };
    reader.readAsDataURL(file);
    els.imageFile.value = "";
  });

  els.form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const payload = {
      year: els.year.value.trim() || "2026",
      link: els.link.value.trim() || "#",
      website: els.website.value.trim(),
      image: els.image.value.trim() || "/images/Picture1.png",
      title: {
        id: els.titleId.value.trim(),
        en: els.titleEn.value.trim() || els.titleId.value.trim()
      },
      category: {
        id: els.catId.value.trim(),
        en: els.catEn.value.trim() || els.catId.value.trim()
      },
      description: {
        id: els.descId.value.trim(),
        en: els.descEn.value.trim() || els.descId.value.trim()
      }
    };

    if (editingId) {
      updateProject(editingId, payload);
    } else {
      addProject(payload);
    }

    showListView();
    renderEditorList();
  });
}

