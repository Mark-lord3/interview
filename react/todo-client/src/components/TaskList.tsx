import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../app/store";
import { toggleTask, deleteTask } from "../features/tasks/taskSlice";

const TaskList: React.FC = () => {
  const tasks = useSelector((state: RootState) => state.tasks);
  const dispatch = useDispatch<AppDispatch>();
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  const filtered = tasks.filter((task) => {
    const matchesSearch = task.title.toLowerCase().includes(search.toLowerCase());
    if (filter === "completed") return task.completed && matchesSearch;
    if (filter === "active") return !task.completed && matchesSearch;
    return matchesSearch;
  });

  if (tasks.length === 0) return <p>No tasks yet.</p>;

  return (
    <div>
      <div style={{ marginBottom: "1rem" }}>
        <input
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ marginRight: "1rem" }}
        />
        <select onChange={(e) => setFilter(e.target.value)} value={filter}>
          <option value="all">All</option>
          <option value="completed">Completed</option>
          <option value="active">Active</option>
        </select>
      </div>

      <ul>
        {filtered.map((task) => (
          <li key={task.id} style={{ marginBottom: "0.5rem" }}>
            <span
              onClick={() => dispatch(toggleTask(task.id))}
              style={{
                cursor: "pointer",
                textDecoration: task.completed ? "line-through" : "none",
                marginRight: "1rem",
              }}
            >
              
              {task.title} {task.description && ` - ${task.description}`} {task.createdAt && `(Created at: ${new Date(task.createdAt).toLocaleString()})`} {task.completedAt && `(Completed at: ${new Date(task.completedAt).toLocaleString()})`}
            </span>
            <button onClick={() => dispatch(deleteTask(task.id))}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TaskList;
