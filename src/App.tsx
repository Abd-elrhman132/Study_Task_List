// src/App.tsx
import { useState, useEffect, type FormEvent } from 'react';
import type { Task, Priority, FilterType } from './types';
import Header from './components/Header';
import TaskForm from './components/TaskForm';
import Filters from './components/Filters';
import TaskList from './components/TaskList';

function App() {
  // Initialize from localStorage or empty array
  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem('study-tasks');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [newTaskName, setNewTaskName] = useState<string>('');
  const [newTaskSubject, setNewTaskSubject] = useState<string>('');
  const [newTaskPriority, setNewTaskPriority] = useState<Priority>('Medium');
  const [filter, setFilter] = useState<FilterType>('all');
  const [showForm, setShowForm] = useState<boolean>(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  // Save to localStorage whenever tasks change
  useEffect(() => {
    localStorage.setItem('study-tasks', JSON.stringify(tasks));
  }, [tasks]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!newTaskName.trim() || !newTaskSubject.trim()) return;

    if (editingId) {
      // Update existing task
      setTasks(prev => prev.map(task => 
        task.id === editingId 
          ? { ...task, name: newTaskName.trim(), subject: newTaskSubject.trim(), priority: newTaskPriority }
          : task
      ));
      setEditingId(null);
    } else {
      // Add new task
      const newTask: Task = {
        id: Date.now(),
        name: newTaskName.trim(),
        subject: newTaskSubject.trim(),
        priority: newTaskPriority,
        done: false
      };
      setTasks(prev => [...prev, newTask]);
    }

    setNewTaskName('');
    setNewTaskSubject('');
    setNewTaskPriority('Medium');
    setShowForm(false);
  };

  const startEdit = (task: Task) => {
    setNewTaskName(task.name);
    setNewTaskSubject(task.subject);
    setNewTaskPriority(task.priority || 'Medium');
    setEditingId(task.id);
    setShowForm(true);
  };

  const toggleDone = (taskId: number) => {
    setTasks(prev =>
      prev.map(task =>
        task.id === taskId
          ? { ...task, done: !task.done }
          : task
      )
    );
  };

  const deleteTask = (taskId: number) => {
    setTasks(prev => prev.filter(task => task.id !== taskId));
  };

  const toggleForm = () => {
    setShowForm(prev => !prev);
    // Clear form when hiding
    if (showForm) {
      setNewTaskName('');
      setNewTaskSubject('');
      setNewTaskPriority('Medium');
      setEditingId(null);
    }
  };

  // Calculations
  const doneCount = tasks.filter(t => t.done).length;
  const totalCount = tasks.length;

  // Filtered tasks
  const filteredTasks = (() => {
    switch (filter) {
      case 'done':
        return tasks.filter(t => t.done);
      case 'notdone':
        return tasks.filter(t => !t.done);
      default:
        return tasks;
    }
  })();

  return (
    <div className="app">
      <Header totalCount={totalCount} doneCount={doneCount} />

      <main>
        {/* Add Task Button / Form Toggle */}
        <div className="add-task-control">
          <button 
            className="toggle-form-btn"
            onClick={toggleForm}
          >
            {showForm ? 'Cancel' : '+ Add New Task'}
          </button>
        </div>

        {/* Add Task Form */}
        {showForm && (
          <TaskForm 
            newTaskName={newTaskName}
            setNewTaskName={setNewTaskName}
            newTaskSubject={newTaskSubject}
            setNewTaskSubject={setNewTaskSubject}
            newTaskPriority={newTaskPriority}
            setNewTaskPriority={setNewTaskPriority}
            handleSubmit={handleSubmit}
            editingId={editingId}
          />
        )}

        {/* Filters */}
        <Filters 
          filter={filter}
          setFilter={setFilter}
          totalCount={totalCount}
          doneCount={doneCount}
        />

        {/* Task List */}
        <TaskList 
          tasks={tasks}
          filteredTasks={filteredTasks}
          filter={filter}
          toggleDone={toggleDone}
          startEdit={startEdit}
          deleteTask={deleteTask}
        />
      </main>
    </div>
  );
}

export default App;
