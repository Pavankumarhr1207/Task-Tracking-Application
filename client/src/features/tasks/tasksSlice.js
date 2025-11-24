import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import * as api from '../../api';

export const loadTasks = createAsyncThunk('tasks/load', async () => {
  const res = await api.fetchTasks();
  return res.data;
});

export const createTask = createAsyncThunk('tasks/create', async (payload) => {
  const res = await api.createTask(payload);
  return res.data;
});

export const updateTask = createAsyncThunk('tasks/update', async ({ id, data }) => {
  const res = await api.updateTask(id, data);
  return res.data;
});

export const deleteTask = createAsyncThunk('tasks/delete', async (id) => {
  await api.deleteTask(id);
  return id;
});

const slice = createSlice({
  name: 'tasks',
  initialState: { items: [], status: 'idle', error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(loadTasks.pending, (s) => { s.status = 'loading'; })
      .addCase(loadTasks.fulfilled, (s, a) => { s.items = a.payload; s.status = 'idle'; })
      .addCase(loadTasks.rejected, (s, a) => { s.status = 'idle'; s.error = a.error?.message; })

      .addCase(createTask.fulfilled, (s, a) => { s.items.unshift(a.payload); })
      .addCase(updateTask.fulfilled, (s, a) => {
        s.items = s.items.map(t => t._id === a.payload._id ? a.payload : t);
      })
      .addCase(deleteTask.fulfilled, (s, a) => { s.items = s.items.filter(t => t._id !== a.payload); });
  }
});

// selectors
export const selectAllTasks = state => state.tasks.items;
export const selectTasksByAssignee = (state, assigneeId) => state.tasks.items.filter(t => t.assigneeId === assigneeId);
export const selectAssigneeTaskCounts = (state) => {
  const map = {};
  state.tasks.items.forEach(t => {
    const id = t.assigneeId || 'unassigned';
    map[id] = (map[id] || 0) + 1;
  });
  return Object.entries(map).map(([assigneeId, count]) => ({ assigneeId, count }));
};

export default slice.reducer;
