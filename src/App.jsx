import { useState, useEffect } from 'react';
import Taskform from './Components/Taskform';
import Tasklist from './Components/Tasklist';
import Progresstracker from './Components/Progresstracker';
import './Style.css';

export default function App() {
  const [tasks, setTasks] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('tasks')) || [];
    } catch { return []; }
  });

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (task) => setTasks([...tasks, task]);

  const updateTask = (updatedTask, index) => {
    const newTasks = [...tasks];
    newTasks[index] = updatedTask;
    setTasks(newTasks);
  };

  const deleteTask = (index) => setTasks(tasks.filter((_, i) => i !== index));
  const clearTasks = () => setTasks([]);

  return (
    <div className="app-wrapper">
      <header className="app-header">
        <h1>TaskMan</h1>
        <p>Your friendly task manager</p>
      </header>

      <Taskform addTask={addTask} />
      <Tasklist tasks={tasks} updateTask={updateTask} deleteTask={deleteTask} />
      <Progresstracker tasks={tasks} />
      {tasks.length > 0 && (
        <button className="clear-btn" onClick={clearTasks}>Clear All Tasks</button>
      )}
    </div>
  );
}
