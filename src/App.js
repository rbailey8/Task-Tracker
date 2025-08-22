import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import TodoLists from './components/TodoLists';
import TodoList from './components/TodoList';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <header className="App-header">
          <h1>Todo List App</h1>
        </header>
        <main>
          <Routes>
            <Route path="/" element={<Navigate to="/lists" replace />} />
            <Route path="/lists" element={<TodoLists />} />
            <Route path="/list/:id" element={<TodoList />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
