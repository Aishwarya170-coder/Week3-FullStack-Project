
import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const API = "http://localhost:5000/api/todos";

  const fetchTodos = async () => {
    const response = await fetch(API);
    const data = await response.json();
    setTodos(data);
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const addTodo = async () => {
    if (!title.trim()) {
      alert("Please enter a task");
      return;
    }

    await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, description })
    });

    setTitle("");
    setDescription("");
    fetchTodos();
  };

  const updateTodo = async (id, completed) => {
    await fetch(`${API}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed })
    });

    fetchTodos();
  };

  const deleteTodo = async (id) => {
    await fetch(`${API}/${id}`, {
      method: "DELETE"
    });

    fetchTodos();
  };

  return (
    <div className="container">
      <h1>My To-Do Application</h1>

      <input
        type="text"
        placeholder="Enter task title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        type="text"
        placeholder="Enter description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <button onClick={addTodo}>Add Task</button>

      <h2>My Tasks</h2>

      {todos.map((todo) => (
        <div className="task" key={todo._id}>
          <h3>{todo.title}</h3>
          <p>{todo.description}</p>

          <button
            onClick={() => updateTodo(todo._id, !todo.completed)}
          >
            {todo.completed ? "Mark Pending" : "Complete"}
          </button>

          <button onClick={() => deleteTodo(todo._id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default App;
