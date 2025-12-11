import { useState, useEffect } from 'react';
import AddTaskForm from './components/AddTaskForm';
import ToDoList from './components/ToDoList';
import './index.css'; 

function App() {
  const [tasks, setTasks] = useState([]);

  
  useEffect(() => {
    const savedTasks = localStorage.getItem('todo-tasks');
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    }
  }, []);

  
  useEffect(() => {
    localStorage.setItem('todo-tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (text) => {
    const newTask = { id: Date.now(), text };
    setTasks([...tasks, newTask]);
  };

  const removeTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const clearAll = () => {
    setTasks([]);
  };

return (
  <div className="app">
    <div className="header">
      <i className="fas fa-tasks"></i>
      <h1>Мои задачи</h1>
    </div>
    
    <div className="content">
      <AddTaskForm addTask={addTask} />
      
      {tasks.length > 0 && (
        <button onClick={clearAll} className="clear-all-btn">
          <i className="fas fa-trash-alt"></i> Очистить всё
        </button>
      )}
      
      <ToDoList tasks={tasks} removeTask={removeTask} />
      
      {tasks.length === 0 && (
        <p className="empty">
          <i className="fas fa-check-circle" style={{ fontSize: '3rem', marginBottom: '20px', display: 'block', color: '#95a5a6' }}></i>
          Список задач пуст<br />
          Добавьте первую задачу!
        </p>
      )}
    </div>
  </div>
);
}

export default App;