import { useEffect, useState } from "react";
import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
} from "./api/api";

import TaskList from "./components/TaskList";
import AddTask from "./components/AddTask";

function App() {
  const [tasks, setTasks] = useState([]);

  // ✅ Fetch tasks from backend
  const fetchTasks = async () => {
    const data = await getTasks();
    setTasks(data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // ➕ Add task
  const handleAdd = async (title) => {
    const newTask = await createTask(title);
    setTasks((prev) => [newTask, ...prev]);
  };

  // ✅ Toggle complete
  const handleToggle = async (id, currentStatus) => {
    const updated = await updateTask(id, {
      completed: !currentStatus,
    });

    setTasks((prev) =>
      prev.map((task) => (task._id === id ? updated : task))
    );
  };

  // ❌ Delete
  const handleDelete = async (id) => {
    await deleteTask(id);
    setTasks((prev) => prev.filter((t) => t._id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center">
      <div className="bg-white p-6 rounded shadow w-full max-w-xl">
        <h1 className="text-2xl font-bold mb-4">Task Manager</h1>

        <AddTask onAdd={handleAdd} />

        <TaskList
          tasks={tasks}
          onToggle={handleToggle}
          onDelete={handleDelete}
        />
      </div>
    </div>
  );
}

export default App;