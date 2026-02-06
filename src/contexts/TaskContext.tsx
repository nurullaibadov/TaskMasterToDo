
import React, { createContext, useContext, useState, useCallback, ReactNode, useEffect } from 'react';
import { useAuth } from './AuthContext';
import { tasksDB, Task as DBTask } from '@/lib/db';

export type Priority = 'high' | 'medium' | 'low';
export type TaskStatus = 'pending' | 'in-progress' | 'completed';
export type Category = 'work' | 'personal' | 'shopping' | 'health' | 'finance' | 'education';

export interface Task {
  id: string;
  userId: string;
  title: string;
  description: string;
  priority: Priority;
  category: Category;
  status: TaskStatus;
  dueDate: Date | null;
  createdAt: Date;
  completedAt: Date | null;
}

interface TaskContextType {
  tasks: Task[];
  addTask: (task: Omit<Task, 'id' | 'userId' | 'createdAt' | 'completedAt'>) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  toggleTaskComplete: (id: string) => void;
  getTasksByStatus: (status: TaskStatus) => Task[];
  getTasksByCategory: (category: Category) => Task[];
  getTasksByPriority: (priority: Priority) => Task[];
  getTodaysTasks: () => Task[];
  getOverdueTasks: () => Task[];
  stats: {
    total: number;
    completed: number;
    pending: number;
    inProgress: number;
    overdue: number;
    completionRate: number;
  };
}

const TaskContext = createContext<TaskContextType | undefined>(undefined);

export const TaskProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);

  // Load tasks when user changes
  useEffect(() => {
    if (!user) {
      setTasks([]);
      return;
    }

    const allTasks = tasksDB.getAll();
    const userTasks = allTasks
      .filter(t => t.userId === user.id)
      .map(t => ({
        ...t,
        category: t.category as Category,
        dueDate: t.dueDate ? new Date(t.dueDate) : null,
        createdAt: new Date(t.createdAt),
        completedAt: t.completedAt ? new Date(t.completedAt) : null,
      }));

    setTasks(userTasks);
  }, [user]);

  const addTask = useCallback((taskData: Omit<Task, 'id' | 'userId' | 'createdAt' | 'completedAt'>) => {
    if (!user) return;

    const dbTask: Omit<DBTask, 'id'> = {
      ...taskData,
      userId: user.id,
      createdAt: new Date().toISOString(),
      completedAt: null,
      dueDate: taskData.dueDate?.toISOString() || null,
    };

    const created = tasksDB.create(dbTask);
    const newTask: Task = {
      ...created,
      category: created.category as Category,
      dueDate: created.dueDate ? new Date(created.dueDate) : null,
      createdAt: new Date(created.createdAt),
      completedAt: created.completedAt ? new Date(created.completedAt) : null,
    };

    setTasks(prev => [newTask, ...prev]);
  }, [user]);

  const updateTask = useCallback((id: string, updates: Partial<Task>) => {
    const dbUpdates: Partial<DBTask> = {
      ...updates as any,
      dueDate: updates.dueDate?.toISOString(),
      createdAt: updates.createdAt?.toISOString(),
      completedAt: updates.completedAt?.toISOString(),
    };

    tasksDB.update(id, dbUpdates);
    setTasks(prev =>
      prev.map(task =>
        task.id === id ? { ...task, ...updates } : task
      )
    );
  }, []);

  const deleteTask = useCallback((id: string) => {
    tasksDB.delete(id);
    setTasks(prev => prev.filter(task => task.id !== id));
  }, []);

  const toggleTaskComplete = useCallback((id: string) => {
    setTasks(prev =>
      prev.map(task => {
        if (task.id === id) {
          const isCompleting = task.status !== 'completed';
          const newStatus = isCompleting ? 'completed' as const : 'pending' as const;
          const completedAt = isCompleting ? new Date() : null;

          tasksDB.update(id, {
            status: newStatus,
            completedAt: completedAt?.toISOString() || null
          });

          return {
            ...task,
            status: newStatus,
            completedAt,
          };
        }
        return task;
      })
    );
  }, []);

  const getTasksByStatus = useCallback((status: TaskStatus) => {
    return tasks.filter(task => task.status === status);
  }, [tasks]);

  const getTasksByCategory = useCallback((category: Category) => {
    return tasks.filter(task => task.category === category);
  }, [tasks]);

  const getTasksByPriority = useCallback((priority: Priority) => {
    return tasks.filter(task => task.priority === priority);
  }, [tasks]);

  const getTodaysTasks = useCallback(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    return tasks.filter(task => {
      if (!task.dueDate) return false;
      const dueDate = new Date(task.dueDate);
      dueDate.setHours(0, 0, 0, 0);
      return dueDate.getTime() === today.getTime();
    });
  }, [tasks]);

  const getOverdueTasks = useCallback(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return tasks.filter(task => {
      if (!task.dueDate || task.status === 'completed') return false;
      const dueDate = new Date(task.dueDate);
      dueDate.setHours(0, 0, 0, 0);
      return dueDate < today;
    });
  }, [tasks]);

  const stats = React.useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter(t => t.status === 'completed').length;
    const pending = tasks.filter(t => t.status === 'pending').length;
    const inProgress = tasks.filter(t => t.status === 'in-progress').length;
    const overdue = getOverdueTasks().length;
    const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

    return { total, completed, pending, inProgress, overdue, completionRate };
  }, [tasks, getOverdueTasks]);

  const value: TaskContextType = {
    tasks,
    addTask,
    updateTask,
    deleteTask,
    toggleTaskComplete,
    getTasksByStatus,
    getTasksByCategory,
    getTasksByPriority,
    getTodaysTasks,
    getOverdueTasks,
    stats,
  };

  return (
    <TaskContext.Provider value={value}>
      {children}
    </TaskContext.Provider>
  );
};

export const useTasks = (): TaskContextType => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTasks must be used within a TaskProvider');
  }
  return context;
};
