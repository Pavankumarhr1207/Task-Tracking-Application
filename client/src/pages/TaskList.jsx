import React, { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { loadTasks } from '../features/tasks/tasksSlice';
import { loadUsers, selectAllUsers } from '../features/users/usersSlice';
import TaskCard from '../components/TaskCard';

export default function TaskList(){
  const dispatch = useDispatch();
  const tasks = useSelector(s=>s.tasks.items);
  const users = useSelector(selectAllUsers);
  const [q, setQ] = useState('');
  const [assigneeFilter, setAssigneeFilter] = useState('');
  const [sortBy, setSortBy] = useState('newest');

  useEffect(()=>{ dispatch(loadUsers()); dispatch(loadTasks()); }, [dispatch]);

  const filtered = useMemo(()=> {
    let out = tasks.slice();
    if(q){ const ql=q.toLowerCase(); out = out.filter(t=> (t.title||'').toLowerCase().includes(ql) || (t.description||'').toLowerCase().includes(ql));}
    if(assigneeFilter) out = out.filter(t=> (t.assigneeId||'')===assigneeFilter);
    if(sortBy==='newest') out.sort((a,b)=> new Date(b.createdAt) - new Date(a.createdAt));
    if(sortBy==='oldest') out.sort((a,b)=> new Date(a.createdAt) - new Date(b.createdAt));
    if(sortBy==='due') out.sort((a,b)=> new Date(a.dueDate||0) - new Date(b.dueDate||0));
    return out;
  }, [tasks,q,assigneeFilter,sortBy]);

  return (
    <div>
      <div className='flex gap-2 mb-4 items-center'>
        <input className='input flex-1' placeholder='Search title or description' value={q} onChange={e=>setQ(e.target.value)} />
        <select className='input' value={assigneeFilter} onChange={e=>setAssigneeFilter(e.target.value)}>
          <option value=''>All assignees</option>
          {users.map(u=> <option key={u.id} value={u.id}>{u.name}</option>)}
        </select>
        <select className='input' value={sortBy} onChange={e=>setSortBy(e.target.value)}>
          <option value='newest'>Newest</option>
          <option value='oldest'>Oldest</option>
          <option value='due'>Due date</option>
        </select>
      </div>

      {filtered.length===0 ? <div className='card'>No tasks found.</div> : filtered.map(t=> <TaskCard key={t._id} task={t} />)}
    </div>
  );
}
