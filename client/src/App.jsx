import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import TaskDetail from './pages/TaskDetail';
import UserList from './components/UserList';
import AddTaskForm from './pages/AddTaskForm';

export default function App(){
  return (
    <div>
      <div className='container py-8'>
        <header className='flex items-center gap-4 mb-6'>
          <h1 className='text-2xl font-bold'>Task Tracker</h1>
          <nav className='ml-auto flex gap-3'>
            <Link to='/' className='btn'>Home</Link>
            <Link to='/users' className='btn'>Users</Link>
            <Link to='/add' className='btn'>Add Task</Link>
          </nav>
        </header>

        <main>
          <Routes>
            <Route path='/' element={<Dashboard/>} />
            <Route path='/add' element={<AddTaskForm/>} />
            <Route path='/tasks/:id' element={<TaskDetail/>} />
            <Route path='/users' element={<UserList/>} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
