import { STORAGE_KEY, INITIAL_TASKS } from "./constants.js";

export function normalizeTask(task) {
  return {
    id: task.id,
    title: String(task.title || "Без названия"),
    description: String(task.description || ""),
    status: task.status || "backlog",
    priority: task.priority || "medium",
    createdAt: task.createdAt || Date.now()
  };
}

export function getSavedTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_TASKS;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return INITIAL_TASKS;
    return parsed.map(normalizeTask);
  } catch (_) {
    return INITIAL_TASKS;
  }
}

export function getNextStatus(status) {
  if (status === "backlog") return "in-progress";
  if (status === "in-progress") return "done";
  return "done";
}

export function getPrevStatus(status) {
  if (status === "done") return "in-progress";
  if (status === "in-progress") return "backlog";
  return "backlog";
}

/** "Добавлено N дн. назад" / "N ч. назад" / "только что" */
export function formatCreatedAt(createdAt) {
  const now = Date.now();
  const diff = now - createdAt;
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);
  if (minutes < 1) return "только что";
  if (minutes < 60) return `${minutes} мин. назад`;
  if (hours < 24) return `${hours} ч. назад`;
  if (days === 1) return "1 дн. назад";
  if (days < 7) return `${days} дн. назад`;
  return new Date(createdAt).toLocaleDateString("ru-RU", { day: "numeric", month: "short" });
}
