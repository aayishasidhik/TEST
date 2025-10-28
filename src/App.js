// src/App.js
import React, { useState } from "react";
import { Container, Typography, Paper, Box } from "@mui/material";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import "./index.css";

function App() {
  const [tasks, setTasks] = useState([]);

  const addTask = (task) => {
    const newTask = {
      id: Date.now(),
      title: task.title,
      description: task.description || "",
      status: "Pending",
    };
    setTasks([newTask, ...tasks]);
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const toggleStatus = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, status: task.status === "Pending" ? "Completed" : "Pending" }
          : task
      )
    );
  };

  return (
    <Container maxWidth="md" sx={{ mt: 6 }}>
      <Paper elevation={5} sx={{ p: 4 }}>
        <Typography variant="h4" align="center" gutterBottom>
          📝 Task Manager
        </Typography>

        <Box sx={{ mt: 2 }}>
          <TaskForm onAdd={addTask} />
          <TaskList tasks={tasks} onDelete={deleteTask} onToggleStatus={toggleStatus} />
        </Box>
      </Paper>
    </Container>
  );
}

export default App;
