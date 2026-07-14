import "./App.css";
import Header from "./MyComponents/Header";
import { Todos } from "./MyComponents/Todos";
import { Footer } from "./MyComponents/Footer";
import { AddTodo } from "./MyComponents/AddTodo";
import { About } from "./MyComponents/About";
import { Contact } from "./MyComponents/Contact";
import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  // Lazy initialization: Prevents reading localStorage on every re-render
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem("todos");
    return savedTodos ? JSON.parse(savedTodos) : [];
  });

  // Safe deletion using functional updates
  const onDelete = (todo) => {
    setTodos((prevTodos) => prevTodos.filter((e) => e !== todo));
  };

  // Safe addition using functional updates to avoid stale state bugs
  const addTodo = (title, desc) => {
    setTodos((prevTodos) => {
      const sno =
        prevTodos.length === 0 ? 1 : prevTodos[prevTodos.length - 1].sno + 1;
      const myTodo = { sno, title, desc };
      return [...prevTodos, myTodo];
    });
  };

  // Keeps localStorage flawlessly in sync whenever todos change
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  return (
    <Router>
      <Header title="My Todos List" searchBar={false} />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <AddTodo addTodo={addTodo} />
              <Todos todos={todos} onDelete={onDelete} />
            </>
          }
        />
        {/* Note: 'exact' is no longer required in React Router v6, it matches exactly by default */}
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <Footer />
    </Router>
  );
}

export default App;
