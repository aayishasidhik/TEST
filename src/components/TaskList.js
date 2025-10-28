// src/components/TaskList.js
import React from "react";
import {
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Button,
  Chip,
  Box,
  Typography,
} from "@mui/material";

const TaskList = ({ tasks, onDelete, onToggleStatus }) => {
  if (!tasks.length) {
    return (
      <Box sx={{ mt: 2 }}>
        <Typography align="center" color="text.secondary">
          No tasks yet — add one above.
        </Typography>
      </Box>
    );
  }

  return (
    <Table>
      <TableHead>
        <TableRow>
          <TableCell>Title</TableCell>
          <TableCell>Description</TableCell>
          <TableCell>Status</TableCell>
          <TableCell align="right">Actions</TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {tasks.map((task) => (
          <TableRow key={task.id}>
            <TableCell>{task.title}</TableCell>
            <TableCell>{task.description}</TableCell>
            <TableCell>
              <Chip
                label={task.status}
                color={task.status === "Completed" ? "success" : "warning"}
                size="small"
              />
            </TableCell>
            <TableCell align="right">
              <Button
                variant="contained"
                size="small"
                onClick={() => onToggleStatus(task.id)}
                sx={{ mr: 1 }}
              >
                Toggle
              </Button>
              <Button
                variant="outlined"
                color="error"
                size="small"
                onClick={() => {
                  if (window.confirm("Delete this task?")) onDelete(task.id);
                }}
              >
                Delete
              </Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};

export default TaskList;
