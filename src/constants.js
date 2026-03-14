export const STORAGE_KEY = "kanban-board-state-v1";
export const THEME_STORAGE_KEY = "kanban-board-theme";

export const COLUMNS = [
  { id: "backlog", title: "Backlog" },
  { id: "in-progress", title: "In Progress" },
  { id: "done", title: "Done" }
];

export const INITIAL_TASKS = [
  {
    id: "task-1",
    title: "Сверстать главный экран",
    description: "Подготовить hero-блок и базовую сетку.",
    status: "backlog",
    priority: "high",
    createdAt: Date.now() - 1000000
  },
  {
    id: "task-2",
    title: "Подключить drag-and-drop",
    description: "Сделать перенос карточек по колонкам.",
    status: "in-progress",
    priority: "medium",
    createdAt: Date.now() - 500000
  },
  {
    id: "task-3",
    title: "Сохранение в localStorage",
    description: "Данные доски должны сохраняться после перезагрузки.",
    status: "done",
    priority: "low",
    createdAt: Date.now() - 100000
  }
];

export const PRIORITY_OPTIONS = [
  { id: "all", title: "Все приоритеты" },
  { id: "high", title: "High" },
  { id: "medium", title: "Medium" },
  { id: "low", title: "Low" }
];

export const PRIORITY_LABEL = {
  high: "High",
  medium: "Medium",
  low: "Low"
};
