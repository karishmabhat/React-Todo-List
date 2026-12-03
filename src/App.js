import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  // Load initial tasks from localStorage (if available)
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('myTodoTasks');
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  const [input, setInput] = useState('');

  // Save tasks to localStorage every time 'tasks' state changes
  useEffect(() => {
    localStorage.setItem('myTodoTasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (input.trim() === '') return;
    setTasks([...tasks, input]);
    setInput('');
  };

  const deleteTask = (indexToDelete) => {
    setTasks(tasks.filter((_, index) => index !== indexToDelete));
  };

  return (
    <div className="todo-container">
      <h2>My To Do List</h2>
      <div className="input-group">
        <input
          type="text"
          placeholder="Type a task..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button onClick={addTask} className="add-btn">
          Add Task
        </button>
      </div>
      <ul>
        {tasks.map((task, index) => (
          <li key={index}>
            <span>{task}</span>
            <button
              onClick={() => deleteTask(index)}
              className="delete-btn"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;