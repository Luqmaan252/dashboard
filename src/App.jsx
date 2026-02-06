import { useState } from "react";
import Navbar from "./Navbar";
import Stats from "./functions";
import TaskList from "./TaskList";

function App() {
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState("");

  const addTask = () => {
    if (!text.trim()) return;

    setTasks([
      ...tasks,
      { id: Date.now(), title: text, completed: false }
    ]);
    setText("");
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map(task =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  const removeTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  return (
    <>
      <Navbar />

      <div className="container">
        <h1>Task Manager</h1>
        <p className="subtitle">Organize your learning goals</p>

        <Stats tasks={tasks} />

        <div className="add-task">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Add a new task..."
          />
          <button onClick={addTask}>Add Task</button>
        </div>

        <TaskList
          tasks={tasks}
          toggleTask={toggleTask}
          removeTask={removeTask}
        />
      </div>
    </>
  );
}

export default App;
