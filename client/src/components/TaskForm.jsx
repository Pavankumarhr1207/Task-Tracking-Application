import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { selectAllUsers } from '../features/users/usersSlice';
import { createTask } from '../features/tasks/tasksSlice';
import { useNavigate } from 'react-router-dom';

export default function TaskForm(){
  const users = useSelector(selectAllUsers);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [assigneeId, setAssigneeId] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [error, setError] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();

  async function submit(e){
    e.preventDefault();
    if(!title.trim()){ setError('Title required'); return; }
    try{
      await dispatch(createTask({ title, description, assigneeId, dueDate: dueDate || null })).unwrap();
      navigate('/');
    } catch(err){
      setError(err?.message || 'Failed to create task');
    }
  }

  return (
    <form onSubmit={submit} className='card space-y-2'>
      <h3 className='text-lg font-semibold'>Create Task</h3>
      {error && <div className='text-red-600'>{error}</div>}
      <input className='input w-full' placeholder='Title' value={title} onChange={e=>setTitle(e.target.value)} />
      <textarea className='input w-full' placeholder='Description' value={description} onChange={e=>setDescription(e.target.value)} />
      <select className='input w-full' value={assigneeId} onChange={e=>setAssigneeId(e.target.value)}>
        <option value=''>Assign to (optional)</option>
        {users.map(u=> <option key={u.id} value={u.id}>{u.name} ({u.email})</option>)}
      </select>
      <input className='input w-full' type='date' value={dueDate} onChange={e=>setDueDate(e.target.value)} />
      <div className='flex gap-2'><button className='btn' type='submit'>Create</button></div>
    </form>
  );
}
