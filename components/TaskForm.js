'use client';
import { useState } from 'react';

export default function TaskForm({ refreshTasks }) {
  const [title, setTitle] = useState('');

  const addTask = async () => {
    const res = await fetch('/api/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title }),
    });

    if (res.ok) {
      setTitle('');
      refreshTasks(); // Call the function passed from parent to refresh the task list
    }
  };

  return (
    <div className="flex gap-2">
      <input 
        value={title} 
        onChange={(e) => setTitle(e.target.value)} 
        placeholder="Task title"
        className="border p-2 rounded w-full"
      />
      <button onClick={addTask} className="bg-blue-500 text-white px-4 py-2 rounded">Add</button>
    </div>
  );
}
