'use client';
import { useState } from 'react';

export default function TaskList({ tasks, refreshTasks }) {
  const [editingId, setEditingId] = useState(null);
  const [newTitle, setNewTitle] = useState('');

  const deleteTask = async (id) => {
    await fetch('/api/tasks', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    });
    refreshTasks();
  };

  const updateTask = async (id) => {
    await fetch('/api/tasks', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, title: newTitle }),
    });
    setEditingId(null);
    refreshTasks();
  };

  return (
    <div className="mt-4">
      {tasks.map((task) => (
        <div key={task._id} className="flex justify-between items-center p-2 border-b">
          {editingId === task._id ? (
            <input 
              value={newTitle} 
              onChange={(e) => setNewTitle(e.target.value)}
              className="border p-1"
            />
          ) : (
            <span>{task.title}</span>
          )}
          
          <div className="flex gap-2">
            {editingId === task._id ? (
              <button onClick={() => updateTask(task._id)} className="bg-green-500 text-white px-2 py-1 rounded">Save</button>
            ) : (
              <button onClick={() => { setEditingId(task._id); setNewTitle(task.title); }} className="bg-yellow-500 text-white px-2 py-1 rounded">Edit</button>
            )}
            <button onClick={() => deleteTask(task._id)} className="bg-red-500 text-white px-2 py-1 rounded">Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
}
