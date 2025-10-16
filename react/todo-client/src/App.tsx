import React from "react";
import AddTaskForm from "./components/AddTaskForm";
import TaskList from "./components/TaskList";

const App: React.FC = () => {
  return (
    <div style={{ maxWidth: 600, margin: "2rem auto" }}>
      <h1>Redux Todo List</h1>
      <AddTaskForm />
      <TaskList />
    </div>
  );
};

export default App;
