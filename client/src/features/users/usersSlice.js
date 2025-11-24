import { createSlice, createAsyncThunk, nanoid } from '@reduxjs/toolkit';

const initialUsers = [
  { id: 'u1', name: 'Asha', email: 'asha@example.com' },
  { id: 'u2', name: 'Vikram', email: 'vikram@example.com' },
  { id: 'u3', name: 'Pavan', email: 'pavan@example.com' }
];

export const loadUsers = createAsyncThunk('users/load', async () => {
  await new Promise(r=>setTimeout(r,50));
  return initialUsers;
});

const slice = createSlice({
  name:'users',
  initialState:{ items: [], status: 'idle' },
  reducers:{
    userAdded:{
      reducer(state, action) { state.items.push(action.payload); },
      prepare({ name, email }) { return { payload: { id: nanoid(), name, email } }; }
    }
  },
  extraReducers: (builder) => {
    builder.addCase(loadUsers.fulfilled, (s, a) => { s.items = a.payload; s.status = 'idle'; });
  }
});

export const selectAllUsers = state => state.users.items;
export const { userAdded } = slice.actions;
export default slice.reducer;
