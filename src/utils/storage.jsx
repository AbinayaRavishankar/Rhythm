// src/utils/storage.js
const KEY = "rangan_progress_v1";

export const loadProgress = () => {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (e) {
    console.error("loadProgress error", e);
    return {};
  }
};

export const saveProgress = (obj) => {
  try {
    localStorage.setItem(KEY, JSON.stringify(obj || {}));
  } catch (e) {
    console.error("saveProgress error", e);
  }
};
