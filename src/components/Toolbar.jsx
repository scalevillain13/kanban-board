import { useRef } from "react";
import { PRIORITY_OPTIONS } from "../constants.js";

export default function Toolbar({
  query,
  setQuery,
  priorityFilter,
  setPriorityFilter,
  onClearDone,
  onExport,
  onImport,
  tasks
}) {
  const fileInputRef = useRef(null);

  return (
    <section className="toolbar">
      <input
        type="text"
        placeholder="Поиск по задачам..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        aria-label="Поиск по задачам"
      />
      <div className="priority-filters">
        {PRIORITY_OPTIONS.map((option) => (
          <button
            key={option.id}
            type="button"
            className={priorityFilter === option.id ? "is-active" : ""}
            onClick={() => setPriorityFilter(option.id)}
            aria-pressed={priorityFilter === option.id}
          >
            {option.title}
          </button>
        ))}
      </div>
      <div className="toolbar-actions">
        <button type="button" className="btn-export" onClick={onExport}>
          Скачать JSON
        </button>
        <button type="button" className="btn-import" onClick={() => fileInputRef.current?.click()}>
          Загрузить
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept=".json"
          style={{ display: "none" }}
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) onImport(file);
            e.target.value = "";
          }}
          aria-label="Загрузить JSON"
        />
        <button type="button" className="danger" onClick={onClearDone}>
          Очистить Done
        </button>
      </div>
    </section>
  );
}
