import React, { useEffect, useState } from "react";
import axios from "axios";
import TodoItem from "./components/TodoItem";

function App() {
  const [text, setText] = useState("");
  const [todos, setTodos] = useState([]);

  // Fetch Todos
  const fetchTodos = async () => {
    const res = await axios.get("http://localhost:5000/todos");
    setTodos(res.data);
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  // Add Todo
  const addTodo = async () => {
    if (!text) return;
    await axios.post("http://localhost:5000/add", { text });
    setText("");
    fetchTodos();
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>To-Do App</h2>

      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter task"
      />
      <button onClick={addTodo}>Add</button>

      {todos.map((todo) => (
        <TodoItem key={todo._id} todo={todo} refresh={fetchTodos} />
      ))}
    </div>
  );
}

export default App;