import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import TaskForm from '../components/TaskForm';
import TaskCard from '../components/TaskCard';
import TaskStats from '../components/TaskStats';
import { loadTasks } from '../features/tasks/tasksSlice';
import { loadUsers, selectAllUsers } from '../features/users/usersSlice';

export default function Dashboard(){
  const dispatch = useDispatch();
  const tasks = useSelector(s=>s.tasks.items);
  const users = useSelector(selectAllUsers);

  useEffect(()=>{
    dispatch(loadUsers());
    dispatch(loadTasks());
  },[dispatch]);

  const assigneeName = id => users.find(u=>u.id===id)?.name || (id || 'Unassigned');

  return (
    <div className='grid md:grid-cols-3 gap-4'>
      <div className='md:col-span-2 space-y-4'>
        <h2 className='text-xl font-bold'>All Tasks</h2>
        {tasks.length === 0 ? <div className='card'>No tasks yet.</div> :
          tasks.map(t => <TaskCard key={t._id} task={{...t, assigneeName: assigneeName(t.assigneeId)}} />)
        }
      </div>

      <div className='space-y-4'>
        <TaskForm />
        <TaskStats />
      </div>
    </div>
  );
}
