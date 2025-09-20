import React, { useState } from 'react';
import './App.css';

function App() {
  const [task, setTask] = useState('');
  const [tasks, setTasks] = useState([]);

  const handleChange = (e) => {
    setTask(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (task.trim() === '') return;

    const newTask = { text: task, completed: false };
    setTasks([...tasks, newTask]);
    setTask('');
  };

  const toggleComplete = (index) => {
    const newTasks = [...tasks];
    newTasks[index].completed = !newTasks[index].completed;
    setTasks(newTasks);
  };

  const deleteTask = (index, e) => {
    e.stopPropagation();
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  };

  return (
    <div className="app-container">
      <h1>Ma To-Do List</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={task}
          onChange={handleChange}
          placeholder="Ajouter une tâche"
          aria-label="Ajouter une tâche"
        />
        <button type="submit">Ajouter</button>
      </form>

      <ul>
        {tasks.map((t, index) => (
          <li key={index} className={t.completed ? 'completed' : ''}>
            <label className="task-label">
              <input
                type="checkbox"
                checked={t.completed}
                onChange={() => toggleComplete(index)}
              />
              <span>{t.text}</span>
            </label>
            <button
              className="delete-btn"
              onClick={(e) => deleteTask(index, e)}
              aria-label={`Supprimer la tâche ${t.text}`}
            >
              Supprimer
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;

