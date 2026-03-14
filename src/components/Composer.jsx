export default function Composer({
  title,
  description,
  priority,
  setTitle,
  setDescription,
  setPriority,
  onSubmit,
  titleError,
  onTitleChange
}) {
  return (
    <section className="composer">
      <form onSubmit={onSubmit}>
        <div className="composer-field">
          <input
            type="text"
            placeholder="Название задачи"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              onTitleChange?.();
            }}
            className={titleError ? "input-error" : ""}
            aria-invalid={!!titleError}
            aria-describedby={titleError ? "title-error" : undefined}
          />
          {titleError && (
            <span id="title-error" className="composer-error" role="alert">
              {titleError}
            </span>
          )}
        </div>
        <input
          type="text"
          className="composer-desc"
          placeholder="Короткое описание"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          aria-label="Приоритет"
        >
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
        <button type="submit">Добавить</button>
      </form>
    </section>
  );
}
