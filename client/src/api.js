import axios from 'axios';
const BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
const API = axios.create({ baseURL: BASE });

export const fetchTasks = () => API.get('/tasks');
export const fetchTask = (id) => API.get(/tasks/);
export const createTask = (data) => API.post('/tasks', data);
export const updateTask = (id, data) => API.patch(/tasks/, data);
export const deleteTask = (id) => API.delete(/tasks/);
