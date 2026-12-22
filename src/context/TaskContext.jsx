import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { INITIAL_TASKS } from '../data/tasks.js';
import { getMaxTaskNumber } from '../utils/formatters.js';

const TaskContext = createContext(null);
const TASKS_STORAGE_KEY = 'taskflow_tasks_v1';

function isValidTaskRecord(item) {
  return (
    item &&
    typeof item === 'object' &&
    typeof item.id === 'string' &&
    typeof item.header === 'string' &&
    typeof item.description === 'string' &&
    typeof item.priority === 'string' &&
    typeof item.category === 'string' &&
    typeof item.dueDate === 'string' &&
    typeof item.status === 'string'
  );
}

export function TaskProvider({ children }) {
  const [tasks, setTasks] = useState(() => {
    try {
      const saved = localStorage.getItem(TASKS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.every(isValidTaskRecord)) {
          return parsed;
        }
      }
    } catch {
      // ignore storage errors
    }
    return INITIAL_TASKS;
  });

  const nextTaskNumRef = useRef(getMaxTaskNumber(tasks));

  useEffect(() => {
    try {
      localStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(tasks));
    } catch {
      // ignore storage errors
    }
  }, [tasks]);

  const value = useMemo(() => {
    const addTask = (payload) => {
      nextTaskNumRef.current += 1;
      const newTask = {
        id: `TSK-${nextTaskNumRef.current}`,
        header: payload.header.trim(),
        description: payload.description.trim(),
        priority: payload.priority,
        category: payload.category,
        raisedAt: new Date().toISOString(),
        dueDate: payload.dueDate,
        status: payload.status || 'Raised',
      };
      setTasks((prev) => [newTask, ...prev]);
      return newTask;
    };

    const updateTask = (id, updates) => {
      setTasks((prev) =>
        prev.map((task) => (task.id === id ? { ...task, ...updates } : task))
      );
    };

    const deleteTask = (id) => {
      setTasks((prev) => prev.filter((task) => task.id !== id));
    };

    const getTaskById = (id) => tasks.find((task) => task.id === id) || null;

    return {
      tasks,
      addTask,
      updateTask,
      deleteTask,
      getTaskById,
    };
  }, [tasks]);

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
}

export function useTasks() {
  const ctx = useContext(TaskContext);
  if (!ctx) {
    throw new Error('useTasks must be used within a TaskProvider');
  }
  return ctx;
}
