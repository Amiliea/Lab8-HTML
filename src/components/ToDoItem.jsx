function ToDoItem({ task, removeTask }) {
  return (
    <li className="todo-item">
      <span>{task.text}</span>
      <button onClick={() => removeTask(task.id)} className="delete-btn">
  <i className="fas fa-trash"></i>
</button>
    </li>
  );
}

export default ToDoItem;