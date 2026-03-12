"use client";

import React, { useState } from "react";

interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

const Home: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [newTodoText, setNewTodoText] = useState<string>("");

  const addTodo = () => {
    if (newTodoText.trim() === "") return;
    const newTodo: Todo = {
      id: Date.now(),
      text: newTodoText.trim(),
      completed: false,
    };
    setTodos([...todos, newTodo]);
    setNewTodoText("");
  };

  const toggleTodo = (id: number) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };

  const deleteTodo = (id: number) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const containerStyle: React.CSSProperties = {
    fontFamily: "Arial, sans-serif",
    maxWidth: "500px",
    margin: "40px auto",
    padding: "20px",
    border: "1px solid #e0e0e0",
    borderRadius: "8px",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.08)",
    backgroundColor: "#ffffff",
  };

  const headerStyle: React.CSSProperties = {
    textAlign: "center",
    color: "#333",
    marginBottom: "25px",
    fontSize: "2.2em",
    fontWeight: "600",
    borderBottom: "2px solid #f0f0f0",
    paddingBottom: "15px",
  };

  const inputContainerStyle: React.CSSProperties = {
    display: "flex",
    marginBottom: "25px",
    gap: "10px",
  };

  const inputStyle: React.CSSProperties = {
    flexGrow: 1,
    padding: "12px 15px",
    border: "1px solid #ccc",
    borderRadius: "6px",
    fontSize: "1em",
    outline: "none",
    transition: "border-color 0.2s ease-in-out",
  };

  const buttonStyle: React.CSSProperties = {
    padding: "12px 20px",
    backgroundColor: "#007bff",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "1em",
    fontWeight: "bold",
    transition: "background-color 0.2s ease-in-out",
  };

  const listStyle: React.CSSProperties = {
    listStyle: "none",
    padding: 0,
  };

  const listItemStyle: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "15px 0",
    borderBottom: "1px solid #eee",
    transition: "background-color 0.2s ease-in-out",
  };

  const lastListItemStyle: React.CSSProperties = {
    borderBottom: "none",
  };

  const todoTextStyle: React.CSSProperties = {
    flexGrow: 1,
    fontSize: "1.1em",
    color: "#444",
    marginLeft: "10px",
  };

  const completedTodoTextStyle: React.CSSProperties = {
    textDecoration: "line-through",
    color: "#888",
  };

  const actionButtonsContainerStyle: React.CSSProperties = {
    display: "flex",
    gap: "8px",
  };

  const toggleButtonStyle: React.CSSProperties = {
    padding: "8px 12px",
    backgroundColor: "#28a745",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    fontSize: "0.9em",
    transition: "background-color 0.2s ease-in-out",
  };

  const deleteButtonStyle: React.CSSProperties = {
    padding: "8px 12px",
    backgroundColor: "#dc3545",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    fontSize: "0.9em",
    transition: "background-color 0.2s ease-in-out",
  };

  return (
    <div style={containerStyle}>
      <h1 style={headerStyle}>My Todo List</h1>

      <div style={inputContainerStyle}>
        <input
          type="text"
          value={newTodoText}
          onChange={(e) => setNewTodoText(e.target.value)}
          onKeyPress={(e) => {
            if (e.key === "Enter") {
              addTodo();
            }
          }}
          placeholder="Add a new todo..."
          style={inputStyle}
        />
        <button onClick={addTodo} style={buttonStyle}>
          Add Todo
        </button>
      </div>

      <ul style={listStyle}>
        {todos.map((todo, index) => (
          <li
            key={todo.id}
            style={{
              ...listItemStyle,
              ...(index === todos.length - 1 ? lastListItemStyle : {}),
            }}
          >
            <span
              style={{
                ...todoTextStyle,
                ...(todo.completed ? completedTodoTextStyle : {}),
              }}
            >
              {todo.text}
            </span>
            <div style={actionButtonsContainerStyle}>
              <button
                onClick={() => toggleTodo(todo.id)}
                style={{
                  ...toggleButtonStyle,
                  backgroundColor: todo.completed ? "#6c757d" : "#28a745",
                }}
              >
                {todo.completed ? "Undo" : "Complete"}
              </button>
              <button
                onClick={() => deleteTodo(todo.id)}
                style={deleteButtonStyle}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Home;
