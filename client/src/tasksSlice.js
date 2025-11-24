Set-Content -Path src\tasksSlice.js -Value @"
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import * as api from './api';

export const loadTasks = createAsyncThunk('tasks/load', async () => {
  const res = await api.fetchTasks();
  return res.data;
});

export const addTask = createAsyncThunk('tasks/add', async (payload) => {
  const res = await api.createTask(payload);
  return res.data;
});

export const patchTask = createAsyncThunk('tasks/patch', async ({ id, data }) => {
  const res = await api.updateTask(id, data);
  return res.data;
});

export const removeTask = createAsyncThunk('tasks/remove', async (id) => {
  await api.deleteTask(id);
  return id;
});

const tasksSlice = createSlice({
  name: 'tasks',
  initialState: { items: [], status: 'idle' },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(loadTasks.pending, (s) => { s.status = 'loading'; })
      .addCase(loadTasks.fulfilled, (s, a) => { s.items = a.payload; s.status = 'idle'; })
      .addCase(addTask.fulfilled, (s, a) => { s.items.unshift(a.payload); })
      .addCase(patchTask.fulfilled, (s, a) => {
        s.items = s.items.map(t => t._id === a.payload._id ? a.payload : t);
      })
      .addCase(removeTask.fulfilled, (s, a) => {
        s.items = s.items.filter(t => t._id !== a.payload);
      });
  }
});

export default tasksSlice.reducer;
"@
