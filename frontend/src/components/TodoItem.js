import React from "react";
import axios from "axios";

function TodoItem({ todo, refresh }) {

  // Delete task
  const deleteTodo = async () => {
    try {
      await axios.delete(`http://localhost:5000/delete/${todo.id}`);
      refresh();
    } catch (err) {
      console.log(err);
    }
  };

  // Edit task
  const editTodo = async () => {
    const newText = prompt("Edit task:", todo.text);
    if (!newText) return;

    try {
      await axios.put(`http://localhost:5000/update/${todo.id}`, {
        text: newText,
        completed: !todo.completed
      });
      refresh();
    } catch (err) {
      console.log(err);
    }
  };

  // Toggle complete
  const toggleComplete = async () => {
    try {
      await axios.put(`http://localhost:5000/update/${todo.id}`, {
        completed: !todo.completed
      });
      refresh();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div style={{ margin: "10px" }}>
      
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={toggleComplete}
      />

      <span
        style={{
          margin: "0 10px",
          textDecoration: todo.completed ? "line-through" : "none"
        }}
      >
        {todo.text}
      </span>

      <button onClick={editTodo}>Edit</button>
      <button onClick={deleteTodo}>Delete</button>
    </div>
  );
}

export default TodoItem;