import { useMemo, useState, useEffect, useCallback } from "react";
import { COLUMNS, STORAGE_KEY, THEME_STORAGE_KEY } from "./constants.js";
import { getSavedTasks, normalizeTask } from "./utils.js";
import Composer from "./components/Composer.jsx";
import Toolbar from "./components/Toolbar.jsx";
import Column from "./components/Column.jsx";
import EditModal from "./components/EditModal.jsx";

const NEW_TASK_ANIMATION_MS = 500;

function App() {
  const [tasks, setTasks] = useState(getSavedTasks);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("medium");
  const [query, setQuery] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [draggedId, setDraggedId] = useState(null);
  const [dragOverColumnId, setDragOverColumnId] = useState(null);
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [titleError, setTitleError] = useState("");
  const [newTaskIds, setNewTaskIds] = useState(new Set());
  const [theme, setTheme] = useState(() => localStorage.getItem(THEME_STORAGE_KEY) || "dark");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme]);

  const filteredTasks = useMemo(() => {
    const q = query.trim().toLowerCase();
    return tasks.filter((task) => {
      const byPriority =
        priorityFilter === "all" ? true : task.priority === priorityFilter;
      const byQuery =
        !q ||
        task.title.toLowerCase().includes(q) ||
        task.description.toLowerCase().includes(q);
      return byPriority && byQuery;
    });
  }, [tasks, query, priorityFilter]);

  const grouped = useMemo(() => {
    return COLUMNS.reduce((acc, column) => {
      acc[column.id] = filteredTasks.filter((task) => task.status === column.id);
      return acc;
    }, {});
  }, [filteredTasks]);

  const groupedTotal = useMemo(() => {
    return COLUMNS.reduce((acc, column) => {
      acc[column.id] = tasks.filter((task) => task.status === column.id).length;
      return acc;
    }, {});
  }, [tasks]);

  const persist = useCallback((nextTasks) => {
    setTasks(nextTasks);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextTasks));
  }, []);

  const addTask = useCallback(
    (event) => {
      event.preventDefault();
      const trimmedTitle = title.trim();
      if (!trimmedTitle) {
        setTitleError("Введите название");
        return;
      }
      setTitleError("");
      const task = {
        id: "task-" + Date.now(),
        title: trimmedTitle,
        description: description.trim(),
        status: "backlog",
        priority,
        createdAt: Date.now()
      };
      persist([task, ...tasks]);
      setTitle("");
      setDescription("");
      setPriority("medium");
      setNewTaskIds((prev) => new Set(prev).add(task.id));
      setTimeout(() => {
        setNewTaskIds((prev) => {
          const next = new Set(prev);
          next.delete(task.id);
          return next;
        });
      }, NEW_TASK_ANIMATION_MS);
    },
    [title, description, priority, tasks, persist]
  );

  const deleteTask = useCallback(
    (taskId) => {
      persist(tasks.filter((t) => t.id !== taskId));
    },
    [tasks, persist]
  );

  const saveEditedTask = useCallback(
    (updatedTask) => {
      const nextTasks = tasks.map((t) =>
        t.id === updatedTask.id ? { ...t, title: updatedTask.title, description: updatedTask.description } : t
      );
      persist(nextTasks);
      setEditingTaskId(null);
    },
    [tasks, persist]
  );

  const moveTask = useCallback(
    (taskId, status) => {
      const nextTasks = tasks.map((t) =>
        t.id === taskId ? { ...t, status } : t
      );
      persist(nextTasks);
    },
    [tasks, persist]
  );

  const clearDone = useCallback(() => {
    persist(tasks.filter((t) => t.status !== "done"));
  }, [tasks, persist]);

  const onDragStart = useCallback((taskId) => setDraggedId(taskId), []);
  const onDragOver = useCallback((columnId) => setDragOverColumnId(columnId), []);
  const onDragLeave = useCallback(() => setDragOverColumnId(null), []);
  const onDrop = useCallback(
    (columnId) => {
      if (!draggedId) return;
      const nextTasks = tasks.map((t) =>
        t.id === draggedId ? { ...t, status: columnId } : t
      );
      persist(nextTasks);
      setDraggedId(null);
      setDragOverColumnId(null);
    },
    [draggedId, tasks, persist]
  );

  const handleExport = useCallback(() => {
    const json = JSON.stringify(tasks, null, 2);
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `kanban-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }, [tasks]);

  const handleImport = useCallback(
    (file) => {
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const data = JSON.parse(reader.result);
          if (!Array.isArray(data)) throw new Error("Not an array");
          if (!window.confirm("Текущая доска будет заменена. Продолжить?")) return;
          const normalized = data.map(normalizeTask);
          persist(normalized);
        } catch (_) {
          alert("Не удалось загрузить файл. Проверьте формат JSON.");
        }
      };
      reader.readAsText(file);
    },
    [persist]
  );

  const editingTask = editingTaskId ? tasks.find((t) => t.id === editingTaskId) : null;

  return (
    <main className="page">
      <header className="topbar">
        <h1>Kanban Board</h1>
        <p>React + DnD + localStorage + фильтры и приоритеты</p>
        <button
          type="button"
          className="theme-toggle"
          onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
          aria-label={theme === "dark" ? "Светлая тема" : "Тёмная тема"}
        >
          {theme === "dark" ? "Светлая тема" : "Тёмная тема"}
        </button>
      </header>

      <Composer
        title={title}
        description={description}
        priority={priority}
        setTitle={setTitle}
        setDescription={setDescription}
        setPriority={setPriority}
        onSubmit={addTask}
        titleError={titleError}
        onTitleChange={() => setTitleError("")}
      />

      <Toolbar
        query={query}
        setQuery={setQuery}
        priorityFilter={priorityFilter}
        setPriorityFilter={setPriorityFilter}
        onClearDone={clearDone}
        onExport={handleExport}
        onImport={handleImport}
        tasks={tasks}
      />

      <section className="board">
        {COLUMNS.map((column) => (
          <Column
            key={column.id}
            column={column}
            tasks={grouped[column.id]}
            groupedTotal={groupedTotal}
            draggedId={draggedId}
            dragOverColumnId={dragOverColumnId}
            newTaskIds={newTaskIds}
            onDragStart={onDragStart}
            onDragOver={onDragOver}
            onDragLeave={onDragLeave}
            onDrop={onDrop}
            onEdit={setEditingTaskId}
            onDelete={deleteTask}
            onMoveTask={moveTask}
          />
        ))}
      </section>

      {editingTask && (
        <EditModal
          task={editingTask}
          onSave={saveEditedTask}
          onClose={() => setEditingTaskId(null)}
        />
      )}
    </main>
  );
}

export default App;
