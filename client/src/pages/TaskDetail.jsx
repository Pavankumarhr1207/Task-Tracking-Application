import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import * as api from '../api';
import { useDispatch } from 'react-redux';
import { updateTask, deleteTask } from '../features/tasks/tasksSlice';

export default function TaskDetail(){
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [task, setTask] = useState(null);
  const [error, setError] = useState('');

  useEffect(()=> {
    if(!id) return;
    api.fetchTask(id).then(r=>setTask(r.data)).catch(e=>setError(e.message));
  }, [id]);

  if(error) return <div className='card text-red-600'>{error}</div>;
  if(!task) return <div className='card'>Loading...</div>;

  async function changeStatus(e){
    const newStatus = e.target.value;
    const res = await dispatch(updateTask({ id, data: { status: newStatus } })).unwrap();
    setTask(res);
  }

  async function handleDelete(){
    if(!confirm('Delete task?')) return;
    await dispatch(deleteTask(id)).unwrap();
    navigate('/');
  }

  return (
    <div className='card'>
      <h2 className='text-xl font-semibold'>{task.title}</h2>
      <p className='text-sm text-slate-600'>{task.description}</p>
      <div className='mt-3'>
        <div><strong>Assignee:</strong> {task.assigneeId || 'Unassigned'}</div>
        <div><strong>Due:</strong> {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : '—'}</div>
      </div>

      <div className='mt-3 flex gap-2 items-center'>
        <select value={task.status} onChange={changeStatus} className='input'>
          <option value='todo'>todo</option>
          <option value='in-progress'>in-progress</option>
          <option value='done'>done</option>
        </select>
        <button className='btn bg-red-600' onClick={handleDelete}>Delete</button>
      </div>
    </div>
  );
}
