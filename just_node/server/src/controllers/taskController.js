import {
  getTasks,
  getTask,
  addTask,
  updateTaskData,
  removeTask
} from "../models/taskModel.js";

export const getAllTasks = (req, res) => {
  const { search } = req.query;
  const tasks = getTasks();

  if (search) {
    const filtered = tasks.filter(t =>
      t.title.toLowerCase().includes(search.toLowerCase())
    );
    return res.json(filtered);
  }

  res.json(tasks);
};

export const getTaskById = (req, res) => {
  const task = getTask(req.params.id);
  if (!task) return res.status(404).json({ message: "Task not found" });
  res.json(task);
};

export const createTask = (req, res) => {
  const { title, description } = req.body;
  if (!title) return res.status(400).json({ message: "Title is required" });

  const newTask = addTask(title, description);
  res.status(201).json(newTask);
};

export const updateTask = (req, res) => {
  const updated = updateTaskData(req.params.id, req.body);
  if (!updated) return res.status(404).json({ message: "Task not found" });
  res.json(updated);
};

export const deleteTask = (req, res) => {
  const success = removeTask(req.params.id);
  if (!success) return res.status(404).json({ message: "Task not found" });
  res.json({ message: "Task deleted" });
};
