import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { INITIAL_TASKS } from '../data/tasks.js';
import { generateTaskId } from '../utils/formatters.js';

const TaskContext = createContext(null);
const TASKS_STORAGE_KEY = 'taskflow_tasks_v1';
const ACCESS_STORAGE_KEY = 'taskflow_demo_access_v1';

export function TaskProvider({ children }) {
  const [tasks, setTasks] = useState(() => {
    try {
      const saved = localStorage.getItem(TASKS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return INITIAL_TASKS;
  });

  // Basic access flag for Assignment 6 ProtectedRoute demonstration
  const [hasAccess, setHasAccess] = useState(() => {
    try {
      const saved = localStorage.getItem(ACCESS_STORAGE_KEY);
      return saved === null ? true : saved === 'true';
    } catch {
      return true;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(tasks));
    } catch {
      // ignore storage errors
    }
  }, [tasks]);

  useEffect(() => {
    try {
      localStorage.setItem(ACCESS_STORAGE_KEY, String(hasAccess));
    } catch {
      // ignore storage errors
    }
  }, [hasAccess]);

  const value = useMemo(() => {
    const addTask = (payload) => {
      const newTask = {
        id: generateTaskId(tasks),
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

    const resetDemoTasks = () => {
      setTasks(INITIAL_TASKS);
    };

    return {
      tasks,
      hasAccess,
      setHasAccess,
      addTask,
      updateTask,
      deleteTask,
      getTaskById,
      resetDemoTasks,
    };
  }, [tasks, hasAccess]);

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
}

export function useTasks() {
  const ctx = useContext(TaskContext);
  if (!ctx) {
    throw new Error('useTasks must be used within a TaskProvider');
  }
  return ctx;
}
