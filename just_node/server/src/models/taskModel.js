import fs from "fs";
import path from "path";
import { readData, writeData } from "../utils/fileHelper.js";

const dataPath = path.resolve("data/data.json");

export const getTasks = () => readData(dataPath);

export const getTask = (id) => {
  const tasks = readData(dataPath);
  return tasks.find(t => t.id === Number(id));
};

export const addTask = (title, description) => {
  const tasks = readData(dataPath);
  const newTask = {
    id: tasks.length ? tasks[tasks.length - 1].id + 1 : 1,
    title,
    description: description || "",
    completed: false,
    createdAt: new Date(),
    completedAt: null
  };
  tasks.push(newTask);
  writeData(dataPath, tasks);
  return newTask;
};

export const updateTaskData = (id, body) => {
  const tasks = readData(dataPath);
  const index = tasks.findIndex(t => t.id === Number(id));
  if (index === -1) return null;

  const updated = {
    ...tasks[index],
    ...body,
    completedAt: body.completed ? new Date() : null
  };

  tasks[index] = updated;
  writeData(dataPath, tasks);
  return updated;
};

export const removeTask = (id) => {
  const tasks = readData(dataPath);
  const index = tasks.findIndex(t => t.id === Number(id));
  if (index === -1) return false;
  tasks.splice(index, 1);
  writeData(dataPath, tasks);
  return true;
};
