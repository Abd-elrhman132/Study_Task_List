import type { Task } from '../types';

interface TaskItemProps {
  task: Task;
  toggleDone: (id: number) => void;
  startEdit: (task: Task) => void;
  deleteTask: (id: number) => void;
}

const TaskItem = ({ task, toggleDone, startEdit, deleteTask }: TaskItemProps) => {
  return (
    <li className={`task-item ${task.done ? 'done' : ''}`}>
      <div className="task-left">
        <button 
          className={`check-btn ${task.done ? 'checked' : ''}`}
          onClick={() => toggleDone(task.id)}
          aria-label={task.done ? "Mark as pending" : "Mark as completed"}
        >
          {task.done && (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
          )}
        </button>
        <div className="task-content">
          <span className="task-name">{task.name}</span>
          <div className="task-meta">
              <span className="task-subject">{task.subject}</span>
              <span className={`priority-badge priority-${(task.priority || 'Medium').toLowerCase()}`}>
                {task.priority || 'Medium'}
              </span>
          </div>
        </div>
      </div>
      
      <div className="task-actions">
        <button
          className="edit-btn"
          onClick={() => startEdit(task)}
          aria-label="Edit task"
        >
           <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
           </svg>
        </button>
        <button 
          className="delete-btn"
          onClick={(e) => {
            e.stopPropagation();
            if(window.confirm('Are you sure you want to delete this task?')) {
              deleteTask(task.id);
            }
          }}
          aria-label="Delete task"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="3 6 5 6 21 6"></polyline>
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
            <line x1="10" y1="11" x2="10" y2="17"></line>
            <line x1="14" y1="11" x2="14" y2="17"></line>
          </svg>
        </button>
      </div>
    </li>
  );
};

export default TaskItem;
