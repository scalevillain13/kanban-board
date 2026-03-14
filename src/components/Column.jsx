import TaskCard from "./TaskCard.jsx";
import { getPrevStatus, getNextStatus } from "../utils.js";

export default function Column({
  column,
  tasks,
  groupedTotal,
  draggedId,
  dragOverColumnId,
  newTaskIds,
  onDragStart,
  onDragOver,
  onDragLeave,
  onDrop,
  onEdit,
  onDelete,
  onMoveTask
}) {
  const isDragOver = dragOverColumnId === column.id;

  return (
    <article
      className={`column ${isDragOver ? "column-drag-over" : ""}`}
      onDragOver={(e) => {
        e.preventDefault();
        onDragOver(column.id);
      }}
      onDragLeave={onDragLeave}
      onDrop={() => onDrop(column.id)}
      aria-label={`Колонка ${column.title}`}
    >
      <div className="column-head">
        <h2>{column.title}</h2>
        <span>
          {tasks.length}/{groupedTotal[column.id]}
        </span>
      </div>
      <div className="column-body">
        {tasks.length === 0 ? (
          <div className="column-placeholder">Перетащите сюда</div>
        ) : (
          tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              isDragging={draggedId === task.id}
              isNew={newTaskIds.has(task.id)}
              onDragStart={onDragStart}
              onEdit={onEdit}
              onDelete={onDelete}
              onMovePrev={() => onMoveTask(task.id, getPrevStatus(task.status))}
              onMoveNext={() => onMoveTask(task.id, getNextStatus(task.status))}
            />
          ))
        )}
      </div>
    </article>
  );
}
