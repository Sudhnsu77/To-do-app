
import { useState } from "react";
import "./App.css";

function App() {
  const [task, Todolist] = useState([]);
  const [newtask, setTask] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  const addTask = () => {
    if (!newtask.trim()) return;

    const work = {
      id:
        task.length === 0
          ? 1
          : task[task.length - 1].id + 1,
      taskName: newtask,
      complete: false,
    };

    Todolist([...task, work]);
    setTask("");
  };

  return (
    <div
      className={
        darkMode
          ? "container dark"
          : "container"
      }
    >
      <div className="header">
        <h1>📝 Todo List</h1>

        <button
          className="theme-btn"
          onClick={() =>
            setDarkMode(!darkMode)
          }
        >
          {darkMode
            ? "☀ Light"
            : "🌙 Dark"}
        </button>
      </div>

      <p className="counter">
        Completed{" "}
        {
          task.filter(
            (t) => t.complete
          ).length
        }
        /{task.length}
      </p>

      <div className="input-section">
        <input
          type="text"
          placeholder="Enter a task..."
          value={newtask}
          onChange={(e) =>
            setTask(e.target.value)
          }
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              addTask();
            }
          }}
        />

        <button
          className="add-btn"
          onClick={addTask}
        >
          Add Task
        </button>
      </div>

      <div className="list">
        {task.map((newtasks) => (
          <div
            key={newtasks.id}
            className={`task-card ${
              newtasks.complete
                ? "completed"
                : ""
            }`}
          >
            <h3>
              {newtasks.taskName}
            </h3>

            <div className="btn-group">
              <button
                className="complete-btn"
                onClick={() => {
                  Todolist(
                    task.map((t) =>
                      t.id ===
                      newtasks.id
                        ? {
                            ...t,
                            complete:
                              !t.complete,
                          }
                        : t
                    )
                  );
                }}
              >
                ✓
              </button>

              <button
                className="delete-btn"
                onClick={() =>
                  Todolist(
                    task.filter(
                      (t) =>
                        t.id !==
                        newtasks.id
                    )
                  )
                }
              >
                ✕
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;


