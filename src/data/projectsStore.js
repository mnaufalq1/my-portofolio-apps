/**
 * Portfolio Projects Store
 * Manages CRUD, ordering, localStorage persistence, and JSON import/export.
 */

const STORAGE_KEY = "portfolio-projects-v1";
const DEFAULT_JSON_URL = "/data/projects.json";

let projectsCache = [];
const listeners = new Set();

function notifyListeners() {
  listeners.forEach((cb) => cb([...projectsCache]));
}

export function subscribeProjects(callback) {
  listeners.add(callback);
  return () => listeners.delete(callback);
}

export function getProjects() {
  return [...projectsCache];
}

function normalizeProject(raw, fallbackIdx = 0) {
  const titleObj = typeof raw.title === "object" && raw.title !== null
    ? { id: String(raw.title.id || ""), en: String(raw.title.en || raw.title.id || "") }
    : { id: String(raw.title || ""), en: String(raw.title || "") };

  const categoryObj = typeof raw.category === "object" && raw.category !== null
    ? { id: String(raw.category.id || ""), en: String(raw.category.en || raw.category.id || "") }
    : { id: String(raw.category || ""), en: String(raw.category || "") };

  const descObj = typeof raw.description === "object" && raw.description !== null
    ? { id: String(raw.description.id || ""), en: String(raw.description.en || raw.description.id || "") }
    : { id: String(raw.description || ""), en: String(raw.description || "") };

  return {
    id: String(raw.id || `project-${Date.now()}-${fallbackIdx}`),
    year: String(raw.year || new Date().getFullYear()),
    image: String(raw.image || "/images/Picture1.png"),
    link: String(raw.link || "#"),
    website: String(raw.website || "").trim(),
    title: titleObj,
    category: categoryObj,
    description: descObj
  };
}

export async function loadProjects() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) {
        projectsCache = parsed.map((item, idx) => normalizeProject(item, idx));
        notifyListeners();
        return getProjects();
      }
    }
  } catch (err) {
    console.warn("Failed to read projects from localStorage:", err);
  }

  return loadDefaultProjects();
}

export async function loadDefaultProjects() {
  try {
    const response = await fetch(DEFAULT_JSON_URL, { cache: "no-store" });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const data = await response.json();
    projectsCache = Array.isArray(data)
      ? data.map((item, idx) => normalizeProject(item, idx))
      : [];
  } catch (err) {
    console.error("Failed to fetch default projects.json:", err);
    projectsCache = [];
  }
  notifyListeners();
  return getProjects();
}

export function saveProjects(list) {
  projectsCache = list.map((item, idx) => normalizeProject(item, idx));
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(projectsCache));
  } catch (err) {
    console.error("Failed to save projects to localStorage:", err);
  }
  notifyListeners();
}

export function addProject(projectData) {
  const newItem = normalizeProject({
    ...projectData,
    id: projectData.id || `project-${Date.now()}`
  });
  saveProjects([newItem, ...projectsCache]);
  return newItem;
}

export function updateProject(id, projectData) {
  const updated = projectsCache.map((item) =>
    item.id === id ? normalizeProject({ ...item, ...projectData, id }) : item
  );
  saveProjects(updated);
}

export function deleteProject(id) {
  saveProjects(projectsCache.filter((item) => item.id !== id));
}

export function moveProject(index, direction) {
  const targetIndex = index + direction;
  if (targetIndex < 0 || targetIndex >= projectsCache.length) return;
  const next = [...projectsCache];
  const [moved] = next.splice(index, 1);
  next.splice(targetIndex, 0, moved);
  saveProjects(next);
}

export async function resetProjectsToDefault() {
  localStorage.removeItem(STORAGE_KEY);
  return loadDefaultProjects();
}

export function exportProjectsJson() {
  const json = JSON.stringify(projectsCache, null, 2);
  const blob = new Blob([json], { type: "application/json" });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = "projects.json";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  setTimeout(() => URL.revokeObjectURL(url), 150);
}

export function importProjectsJson(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || "[]"));
        if (!Array.isArray(parsed)) {
          reject(new Error("JSON harus berupa array daftar proyek."));
          return;
        }
        saveProjects(parsed);
        resolve(getProjects());
      } catch (err) {
        reject(err);
      }
    };
    reader.onerror = () => reject(reader.error);
    reader.readAsText(file);
  });
}

export function hasCustomLocalChanges() {
  return localStorage.getItem(STORAGE_KEY) !== null;
}

