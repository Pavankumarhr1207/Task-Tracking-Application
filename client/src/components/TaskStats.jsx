import React from 'react';
import { useSelector } from 'react-redux';
import { selectAssigneeTaskCounts } from '../features/tasks/tasksSlice';
import { selectAllUsers } from '../features/users/usersSlice';

export default function TaskStats(){
  const counts = useSelector(selectAssigneeTaskCounts);
  const users = useSelector(selectAllUsers);

  const findName = id => users.find(u=>u.id===id)?.name || (id === 'unassigned' ? 'Unassigned' : id);

  return (
    <div className='card'>
      <h4 className='font-semibold mb-2'>Task Summary</h4>
      <ul className='space-y-1 text-sm'>
        {counts.map(c => (
          <li key={c.assigneeId} className='flex justify-between'>
            <div>{findName(c.assigneeId)}</div>
            <div className='font-medium'>{c.count}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
