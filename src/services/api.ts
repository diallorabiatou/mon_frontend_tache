import axios from 'axios';
import { AuthResponse, ApiResponse, Task, User, LoginData, RegisterData, TaskFormData } from '../types';

const API_BASE_URL = '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Intercepteur pour ajouter le token d'authentification
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Services d'authentification
export const authService = {
  login: async (data: LoginData): Promise<AuthResponse> => {
    const response = await api.post('/auth/login', data);
    return response.data;
  },

  register: async (data: RegisterData): Promise<AuthResponse> => {
    const response = await api.post('/auth/register', data);
    return response.data;
  },

  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },
};

// Services des tâches
export const taskService = {
  getTasks: async (): Promise<ApiResponse<Task[]>> => {
    const response = await api.get('/tasks');
    return response.data;
  },

  getTask: async (id: string): Promise<ApiResponse<Task>> => {
    const response = await api.get(`/tasks/${id}`);
    return response.data;
  },

  createTask: async (data: TaskFormData): Promise<ApiResponse<Task>> => {
    const response = await api.post('/tasks', data);
    return response.data;
  },

  updateTask: async (id: string, data: Partial<TaskFormData>): Promise<ApiResponse<Task>> => {
    const response = await api.put(`/tasks/${id}`, data);
    return response.data;
  },

  deleteTask: async (id: string): Promise<ApiResponse<void>> => {
    const response = await api.delete(`/tasks/${id}`);
    return response.data;
  },

  getAvailableTasks: async (): Promise<ApiResponse<Task[]>> => {
    const response = await api.get('/tasks/available/list');
    return response.data;
  },

  assignTaskToSelf: async (id: string): Promise<ApiResponse<Task>> => {
    const response = await api.post(`/tasks/${id}/assign-self`);
    return response.data;
  },
};

// Services des utilisateurs
export const userService = {
  getUsers: async (): Promise<ApiResponse<User[]>> => {
    const response = await api.get('/users');
    return response.data;
  },
};

export default api;