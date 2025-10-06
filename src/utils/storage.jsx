export function saveProgress(data) {
  localStorage.setItem("ranganProgress", JSON.stringify(data));
}

export function loadProgress() {
  const saved = localStorage.getItem("ranganProgress");
  return saved ? JSON.parse(saved) : null;
}
