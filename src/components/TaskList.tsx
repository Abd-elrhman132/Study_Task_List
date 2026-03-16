import type { Task, FilterType } from "../types";
import TaskItem from "./TaskItem";

interface TaskListProps {
  tasks: Task[];
  filteredTasks: Task[];
  filter: FilterType;
  toggleDone: (id: number) => void;
  startEdit: (task: Task) => void;
  deleteTask: (id: number) => void;
}

const TaskList = ({
  tasks,
  filteredTasks,
  filter,
  toggleDone,
  startEdit,
  deleteTask,
}: TaskListProps) => {
  if (filteredTasks.length === 0) {
    return (
      <div className="empty-state">
        {tasks.length === 0
          ? "No tasks yet. Add your first study task!"
          : `No ${filter === "done" ? "completed" : "pending"} tasks`}
      </div>
    );
  }

  return (
    <ul className="task-list">
      {filteredTasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          toggleDone={toggleDone}
          startEdit={startEdit}
          deleteTask={deleteTask}
        />
      ))}
    </ul>
  );
};

export default TaskList;
