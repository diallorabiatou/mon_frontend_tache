export interface User {
  _id: string;
  name: string;
  email: string;
  role: 'admin' | 'member';
  createdAt: string;
  updatedAt: string;
}

export interface Task {
  _id: string;
  title: string;
  description?: string;
  priority: 'haute' | 'moyenne' | 'basse';
  status: 'enCours' | 'Termine';
  assignedTo: User[];
  dueDate?: string;
  createdAt: string;
  updatedAt: string;
}

export interface AuthResponse {
  success: boolean;
  token: string;
  user: User;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
}

export interface TaskFormData {
  title: string;
  description?: string;
  priority: 'haute' | 'moyenne' | 'basse';
  status: 'enCours' | 'Termine';
  assignedTo: string[];
  dueDate?: string;
}