import React from 'react';
import { Link } from 'react-router-dom';

export default function TaskCard({ task }) {
  const due = task.dueDate ? new Date(task.dueDate).toLocaleDateString() : '—';

  const statusClass =
    task.status === 'done'
      ? 'bg-green-200 text-green-800'
      : task.status === 'in-progress'
      ? 'bg-blue-200 text-blue-800'
      : 'bg-yellow-200 text-yellow-800';

  return (
    <div className="card mb-3">
      <div className="flex justify-between items-start">
        <div>
          <Link
            to={`/tasks/${task._id}`}
            className="text-lg font-semibold"
          >
            {task.title}
          </Link>

          <div className="text-sm text-slate-500">
            {task.description || 'No description'}
          </div>

          <div className="text-sm mt-1">
            <span className="font-medium">Assignee:</span>{' '}
            {task.assigneeName || task.assigneeId || 'Unassigned'}

            <span className="ml-4 font-medium">Due:</span> {due}
          </div>
        </div>

        <div className={`px-2 py-1 rounded ${statusClass}`}>
          {task.status}
        </div>
      </div>
    </div>
  );
}
