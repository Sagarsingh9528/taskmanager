import TaskItem from "./TaskItem";

const TaskList = ({ tasks, onToggle, onDelete }) => {

  const completedCount = tasks.filter((t) => t.completed).length;

  if (tasks.length === 0) {
    return (
      <div className="text-center mt-6 text-gray-400">
        <p className="text-lg">No tasks yet</p>
        <p className="text-sm">Start by adding a new task above</p>
      </div>
    );
  }

  return (
    <div className="mt-4">
      
      <p className="text-sm text-gray-500 mb-2">
        {completedCount} / {tasks.length} completed
      </p>

      <div>
        {tasks.map((task) => (
          <TaskItem
            key={task._id}
            task={task}
            onToggle={onToggle}
            onDelete={onDelete}
          />
        ))}
      </div>
      
    </div>
  );
};

export default TaskList;