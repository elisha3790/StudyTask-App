export type Priority = 'high' | 'medium' | 'low';

export type TaskStatus = 'pending' | 'completed';

export type NotificationType = 'deadline' | 'completed' | 'summary';

export interface Task {
  id: string;
  title: string;
  description: string;
  subject: string;
  deadline: Date;
  priority: Priority;
  status: TaskStatus;
  reminder: boolean;
  notifications: boolean;
  fileAttachment?: string;
  createdAt: Date;
}

export interface Notification {
  id: string;
  title: string;
  body: string;
  type: NotificationType;
  read: boolean;
  timestamp: Date;
  priority?: Priority;
}

export interface User {
  name: string;
  email: string;
  initials: string;
}
