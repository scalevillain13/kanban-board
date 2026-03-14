import { PRIORITY_LABEL } from "../constants.js";
import { getPrevStatus, getNextStatus, formatCreatedAt } from "../utils.js";

export default function TaskCard({
  task,
  isDragging,
  isNew,
  onDragStart,
  onEdit,
  onDelete,
  onMovePrev,
  onMoveNext
}) {
  const handleDelete = () => {
    if (window.confirm(`Удалить задачу «${task.title}»?`)) {
      onDelete(task.id);
    }
  };

  return (
    <div
      className={`task ${isDragging ? "is-dragging" : ""} ${isNew ? "task-new" : ""}`}
      draggable
      onDragStart={() => onDragStart(task.id)}
    >
      <h3>{task.title}</h3>
      <div className={`priority-badge priority-${task.priority}`}>
        {PRIORITY_LABEL[task.priority]}
      </div>
      {task.description ? <p>{task.description}</p> : null}
      <div className="task-date">{formatCreatedAt(task.createdAt)}</div>
      <div className="task-actions">
        <button
          type="button"
          onClick={onMovePrev}
          disabled={task.status === "backlog"}
          aria-label="Влево"
        >
          ←
        </button>
        <button type="button" onClick={() => onEdit(task.id)}>
          Edit
        </button>
        <button
          type="button"
          onClick={onMoveNext}
          disabled={task.status === "done"}
          aria-label="Вправо"
        >
          →
        </button>
        <button type="button" className="delete" onClick={handleDelete}>
          Удалить
        </button>
      </div>
    </div>
  );
}
