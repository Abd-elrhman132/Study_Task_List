import type { FormEvent } from 'react';
import type { Priority } from '../types';

interface TaskFormProps {
  newTaskName: string;
  setNewTaskName: (name: string) => void;
  newTaskSubject: string;
  setNewTaskSubject: (subject: string) => void;
  newTaskPriority: Priority;
  setNewTaskPriority: (priority: Priority) => void;
  handleSubmit: (e: FormEvent<HTMLFormElement>) => void;
  editingId: number | null;
}

const TaskForm = ({
  newTaskName,
  setNewTaskName,
  newTaskSubject,
  setNewTaskSubject,
  newTaskPriority,
  setNewTaskPriority,
  handleSubmit,
  editingId,
}: TaskFormProps) => {
  return (
    <form onSubmit={handleSubmit} className="add-task-form">
      <input
        type="text"
        placeholder="Task name (e.g. Math exercises)"
        value={newTaskName}
        onChange={(e) => setNewTaskName(e.target.value)}
        autoFocus
      />
      <div className="form-row">
        <input
          type="text"
          placeholder="Subject (e.g. Mathematics)"
          value={newTaskSubject}
          onChange={(e) => setNewTaskSubject(e.target.value)}
        />
        <select 
          value={newTaskPriority}
          onChange={(e) => setNewTaskPriority(e.target.value as Priority)}
          className="priority-select"
        >
          <option value="Low">Low Priority</option>
          <option value="Medium">Medium Priority</option>
          <option value="High">High Priority</option>
        </select>
      </div>
      <button 
        type="submit"
        disabled={!newTaskName.trim() || !newTaskSubject.trim()}
      >
        {editingId ? 'Save Changes' : 'Add Task'}
      </button>
    </form>
  );
};

export default TaskForm;
