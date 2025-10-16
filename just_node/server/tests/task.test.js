import request from "supertest";
import app from "../src/app.js";
import fs from "fs";
import path from "path";

const dataPath = path.resolve("data/data.json");

beforeEach(() => {
  
  const mockData = [
    { id: 1, title: "Test Task 1", description: "Desc 1", completed: false },
    { id: 2, title: "Test Task 2", description: "Desc 2", completed: false },
  ];
  fs.writeFileSync(dataPath, JSON.stringify(mockData, null, 2));
});

describe("Task API", () => {
  it("GET /tasks should return all tasks", async () => {
    const res = await request(app).get("/tasks");
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBe(2);
  });

  it("GET /tasks?search=1 should return filtered tasks", async () => {
    const res = await request(app).get("/tasks?search=1");
    expect(res.statusCode).toBe(200);
    expect(res.body.length).toBe(1);
    expect(res.body[0].title).toContain("1");
  });

  it("GET /tasks/:id should return a specific task", async () => {
    const res = await request(app).get("/tasks/1");
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty("id", 1);
  });

  it("GET /tasks/:id should return 404 if not found", async () => {
    const res = await request(app).get("/tasks/999");
    expect(res.statusCode).toBe(404);
    expect(res.body).toHaveProperty("message", "Task not found");
  });

  it("POST /tasks should create a new task", async () => {
    const newTask = { title: "New Task", description: "New Desc" };
    const res = await request(app).post("/tasks").send(newTask);
    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty("id");
    expect(res.body.title).toBe("New Task");
  });

  it("POST /tasks should return 400 if title missing", async () => {
    const res = await request(app).post("/tasks").send({ description: "No title" });
    expect(res.statusCode).toBe(400);
    expect(res.body).toHaveProperty("message", "Title is required");
  });

  it("PUT /tasks/:id should update a task", async () => {
    const updatedTask = { title: "Updated Task", completed: true };
    const res = await request(app).put("/tasks/1").send(updatedTask);
    expect(res.statusCode).toBe(200);
    expect(res.body.title).toBe("Updated Task");
    expect(res.body.completed).toBe(true);
  });

  it("PUT /tasks/:id should return 404 if not found", async () => {
    const res = await request(app).put("/tasks/999").send({ title: "Nope" });
    expect(res.statusCode).toBe(404);
    expect(res.body).toHaveProperty("message", "Task not found");
  });

  it("DELETE /tasks/:id should delete a task", async () => {
    const res = await request(app).delete("/tasks/1");
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty("message", "Task deleted");
  });

  it("DELETE /tasks/:id should return 404 if not found", async () => {
    const res = await request(app).delete("/tasks/999");
    expect(res.statusCode).toBe(404);
    expect(res.body).toHaveProperty("message", "Task not found");
  });
});
