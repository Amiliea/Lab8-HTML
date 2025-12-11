import { useState } from "react";
function AddTaskForm({ addTask }) {
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim()) {
      addTask(inputValue.trim());
      setInputValue('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="add-form">
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="Новая задача..."
        className="task-input"
      />
      <button type="submit" className="add-button">
  <i className="fas fa-plus"></i> Добавить
</button>
    </form>
  );
}

export default AddTaskForm;