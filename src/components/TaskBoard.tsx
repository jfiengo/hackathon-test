import { useMemo, useState } from "react";
import { useTasks } from "../hooks/useTasks";
import type { TaskFilter } from "../hooks/useTasks";
import "./TaskBoard.css";

const FILTERS: { key: TaskFilter; label: string }[] = [
  { key: "all", label: "All" },
  { key: "active", label: "Active" },
  { key: "completed", label: "Completed" },
];

export function TaskBoard() {
  const { tasks, addTask, toggleTask, removeTask, clearCompleted } = useTasks();
  const [draft, setDraft] = useState("");
  const [filter, setFilter] = useState<TaskFilter>("all");

  const visibleTasks = useMemo(() => {
    switch (filter) {
      case "active":
        return tasks.filter((t) => !t.completed);
      case "completed":
        return tasks.filter((t) => t.completed);
      default:
        return tasks;
    }
  }, [tasks, filter]);

  const remaining = tasks.filter((t) => !t.completed).length;

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed) return;
    addTask(trimmed);
    setDraft("");
  }

  return (
    <section className="board" aria-label="Task board">
      <form className="board__form" onSubmit={handleSubmit}>
        <input
          className="board__input"
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Add a task…"
          aria-label="New task"
        />
        <button className="board__add" type="submit" disabled={!draft.trim()}>
          Add
        </button>
      </form>

      <div className="board__filters" role="tablist" aria-label="Filter tasks">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            role="tab"
            aria-selected={filter === f.key}
            className={`board__filter ${
              filter === f.key ? "board__filter--active" : ""
            }`}
            onClick={() => setFilter(f.key)}
          >
            {f.label}
          </button>
        ))}
      </div>

      {visibleTasks.length === 0 ? (
        <p className="board__empty">No tasks here yet.</p>
      ) : (
        <ul className="board__list">
          {visibleTasks.map((task) => (
            <li key={task.id} className="task">
              <label className="task__label">
                <input
                  type="checkbox"
                  className="task__checkbox"
                  checked={task.completed}
                  onChange={() => toggleTask(task.id)}
                  aria-label={`Mark "${task.title}" as ${
                    task.completed ? "active" : "completed"
                  }`}
                />
                <span
                  className={`task__title ${
                    task.completed ? "task__title--done" : ""
                  }`}
                >
                  {task.title}
                </span>
              </label>
              <button
                className="task__delete"
                onClick={() => removeTask(task.id)}
                aria-label={`Delete "${task.title}"`}
              >
                ✕
              </button>
            </li>
          ))}
        </ul>
      )}

      <div className="board__footer">
        <span className="board__count">
          {remaining} {remaining === 1 ? "task" : "tasks"} left
        </span>
        <button
          className="board__clear"
          onClick={clearCompleted}
          disabled={tasks.every((t) => !t.completed)}
        >
          Clear completed
        </button>
      </div>
    </section>
  );
}
