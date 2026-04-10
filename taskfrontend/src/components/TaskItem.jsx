const TaskItem = ({ task, onToggle, onDelete }) => {
  return (
    <div className="flex justify-between items-center bg-gray-50 p-3 mb-3 rounded shadow">
      
      <div
        onClick={() => onToggle(task._id, task.completed)} // ✅ FIX
        className="flex items-center gap-2 cursor-pointer"
      >
        <input
          type="checkbox"
          checked={task.completed}
          readOnly
        />
        <span className={task.completed ? "line-through text-gray-400" : ""}>
          {task.title}
        </span>
      </div>

      <button
        onClick={() => onDelete(task._id)} // ✅ FIX
        className="text-red-500"
      >
        Delete
      </button>

    </div>
  );
};

export default TaskItem;