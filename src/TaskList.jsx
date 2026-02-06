const TaskList = ({ tasks, toggleTask, removeTask }) => {
  return (
    <div className="tasks">
      {tasks.map(task => (
        <div className="task" key={task.id}>
          <input
            type="checkbox"
            checked={task.completed}
            onChange={() => toggleTask(task.id)}
          />

          <span className={task.completed ? "done" : ""}>
            {task.title}
          </span>

          <button onClick={() => removeTask(task.id)}>✖</button>
        </div>
      ))}
    </div>
  );
};

export default TaskList;
