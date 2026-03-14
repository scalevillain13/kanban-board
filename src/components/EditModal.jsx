import { useState, useEffect } from "react";

export default function EditModal({ task, onSave, onClose }) {
  if (!task) return null;

  const [editTitle, setEditTitle] = useState(task.title);
  const [editDescription, setEditDescription] = useState(task.description || "");
  useEffect(() => {
    setEditTitle(task.title);
    setEditDescription(task.description || "");
  }, [task?.id]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const t = editTitle.trim();
    if (!t) return;
    onSave({ ...task, title: t, description: editDescription.trim() });
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="edit-modal-title">
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <h2 id="edit-modal-title">Редактировать задачу</h2>
        <form onSubmit={handleSubmit}>
          <label>
            Название
            <input
              type="text"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              autoFocus
            />
          </label>
          <label>
            Описание
            <input
              type="text"
              value={editDescription}
              onChange={(e) => setEditDescription(e.target.value)}
            />
          </label>
          <div className="modal-actions">
            <button type="button" onClick={onClose}>
              Отмена
            </button>
            <button type="submit">Сохранить</button>
          </div>
        </form>
      </div>
    </div>
  );
}
