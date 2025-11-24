// src/components/UserList.jsx
import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { loadUsers, selectAllUsers } from '../features/users/usersSlice';
import { selectAssigneeTaskCounts } from '../features/tasks/tasksSlice';
import { Link } from 'react-router-dom';

export default function UserList() {
  const dispatch = useDispatch();
  const users = useSelector(selectAllUsers);
  const counts = useSelector(selectAssigneeTaskCounts);

  useEffect(() => { dispatch(loadUsers()); }, [dispatch]);

  // helper to get count for a user
  const getCount = (id) => {
    const entry = counts.find(c => c.assigneeId === id);
    if (entry) return entry.count;
    // check unassigned bucket
    return 0;
  };

  return (
    <div className="card">
      <h3 className="text-lg font-semibold mb-2">Users</h3>
      <ul className="space-y-2">
        {users.map(u => (
          <li key={u.id} className="flex justify-between items-center">
            <div>
              <div className="font-medium">{u.name}</div>
              <div className="text-sm text-slate-500">{u.email}</div>
            </div>
            <div className="text-sm text-slate-600">{getCount(u.id)} tasks</div>
          </li>
        ))}
      </ul>
      <div className="mt-3">
        <Link to="/" className="btn">View Tasks</Link>
      </div>
    </div>
  );
}
