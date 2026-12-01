import React, { createContext, useContext, useState, useCallback, useMemo } from 'react';
import { Task, Notification } from '../types';

interface TaskContextType {
  tasks: Task[];
  notifications: Notification[];
  addTask: (task: Omit<Task, 'id' | 'createdAt' | 'status'>) => void;
  toggleTaskCompletion: (taskId: string) => void;
  completedCount: number;
  pendingCount: number;
  todayTasks: Task[];
  markNotificationRead: (notificationId: string) => void;
}

const TaskContext = createContext<TaskContextType | undefined>(undefined);

export function TaskProvider({ children }: { children: React.ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: '1',
      title: 'Data Structures Project',
      description: 'Implement a red-black tree in C++',
      subject: 'Computer Science',
      deadline: new Date(new Date().setHours(23, 59, 0, 0)),
      priority: 'high',
      status: 'pending',
      reminder: true,
      notifications: false,
      createdAt: new Date(),
    },
    {
      id: '2',
      title: 'Operating Systems Quiz',
      description: 'Study process synchronization and deadlocks',
      subject: 'Computer Science',
      deadline: new Date(new Date().setDate(new Date().getDate() + 1)),
      priority: 'medium',
      status: 'completed',
      reminder: true,
      notifications: false,
      createdAt: new Date(),
    },
    {
      id: '3',
      title: 'Database Design Homework',
      description: 'Create a normalized schema for the library system',
      subject: 'Computer Science',
      deadline: new Date(new Date().setDate(new Date().getDate() + 3)),
      priority: 'low',
      status: 'pending',
      reminder: false,
      notifications: false,
      createdAt: new Date(),
    },
  ]);

  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: 'n1',
      title: 'Deadline in 2 hours',
      body: 'Data Structures Project is due in 2 hours',
      type: 'deadline',
      read: false,
      timestamp: new Date(new Date().setMinutes(new Date().getMinutes() - 8)),
      priority: 'high',
    },
    {
      id: 'n2',
      title: 'Task completed',
      body: 'Operating Systems Quiz has been marked as completed',
      type: 'completed',
      read: false,
      timestamp: new Date(new Date().setDate(new Date().getDate() - 1)),
    },
    {
      id: 'n3',
      title: 'Weekly Summary',
      body: 'You completed 3 tasks this week. Great job!',
      type: 'summary',
      read: true,
      timestamp: new Date(new Date().setDate(new Date().getDate() - 2)),
    },
  ]);

  const addTask = useCallback(
    (taskData: Omit<Task, 'id' | 'createdAt' | 'status'>) => {
      const newTask: Task = {
        ...taskData,
        id: Date.now().toString(),
        status: 'pending',
        createdAt: new Date(),
      };
      setTasks((prev) => [newTask, ...prev]);
    },
    []
  );

  const toggleTaskCompletion = useCallback((taskId: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId
          ? { ...task, status: task.status === 'completed' ? 'pending' : 'completed' }
          : task
      )
    );
  }, []);

  const markNotificationRead = useCallback((notificationId: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === notificationId ? { ...n, read: true } : n))
    );
  }, []);

  const completedCount = useMemo(
    () => tasks.filter((t) => t.status === 'completed').length,
    [tasks]
  );

  const pendingCount = useMemo(
    () => tasks.filter((t) => t.status === 'pending').length,
    [tasks]
  );

  const todayTasks = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tasks.filter((t) => {
      const taskDate = new Date(t.deadline);
      return taskDate >= today && taskDate < tomorrow;
    });
  }, [tasks]);

  return (
    <TaskContext.Provider
      value={{
        tasks,
        notifications,
        addTask,
        toggleTaskCompletion,
        completedCount,
        pendingCount,
        todayTasks,
        markNotificationRead,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
}

export function useTasks() {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTasks must be used within a TaskProvider');
  }
  return context;
}
