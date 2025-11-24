import { configureStore } from '@reduxjs/toolkit';
import tasksReducer from './features/tasks/tasksSlice';
import usersReducer from './features/users/usersSlice';

export default configureStore({
  reducer: {
    tasks: tasksReducer,
    users: usersReducer
  }
});
