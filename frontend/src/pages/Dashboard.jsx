import React, { useState, useEffect } from 'react';
import axios from 'axios';

// --- CUSTOM SVG ICONS ---
const PlusIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>;
const TrashIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>;
const LogOutIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>;

export default function Dashboard({ onLogout }) {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  const getAuthHeaders = () => ({
    headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
  });

  const fetchTasks = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/tasks', getAuthHeaders());
      setTasks(res.data);
    } catch (err) {
      console.error('Error fetching tasks:', err);
    }
  };

  useEffect(() => { fetchTasks(); }, []);

  const handleCreateTask = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    try {
      const res = await axios.post('http://localhost:5000/api/tasks', { title, description }, getAuthHeaders());
      setTasks([res.data, ...tasks]);
      setTitle('');
      setDescription('');
      setError('');
    } catch (err) {
      setError('Failed to create task');
    }
  };

  const handleUpdateStatus = async (id, currentStatus) => {
    let nextStatus = 'Todo';
    if (currentStatus === 'Todo') nextStatus = 'In Progress';
    else if (currentStatus === 'In Progress') nextStatus = 'Done';

    try {
      const res = await axios.put(`http://localhost:5000/api/tasks/${id}`, { status: nextStatus }, getAuthHeaders());
      setTasks(tasks.map(task => task._id === id ? res.data : task));
    } catch (err) {
      console.error('Error updating task:', err);
    }
  };

  const handleDeleteTask = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/tasks/${id}`, getAuthHeaders());
      setTasks(tasks.filter(task => task._id !== id));
    } catch (err) {
      console.error('Error deleting task:', err);
    }
  };

  // --- CONFIGURING THE NEW COLOR SYSTEM ---
  const columns = [
    { 
      title: 'Backlog', 
      status: 'Todo', 
      dotColor: 'bg-blue-500', 
      laneBg: 'bg-blue-50/40 border-blue-100',
      cardBg: 'bg-gradient-to-br from-white to-blue-50/50 border-blue-200/60 hover:border-blue-400',
      textStyle: 'text-blue-900',
      btnStyle: 'bg-blue-600 hover:bg-blue-700 text-white shadow-xs'
    },
    { 
      title: 'In Progress', 
      status: 'In Progress', 
      dotColor: 'bg-amber-500', 
      laneBg: 'bg-amber-50/30 border-amber-100/70',
      cardBg: 'bg-gradient-to-br from-white to-amber-50/40 border-amber-200/60 hover:border-amber-400',
      textStyle: 'text-amber-900',
      btnStyle: 'bg-amber-500 hover:bg-amber-600 text-white shadow-xs'
    },
    { 
      title: 'Completed', 
      status: 'Done', 
      dotColor: 'bg-emerald-500', 
      laneBg: 'bg-emerald-50/30 border-emerald-100/70',
      cardBg: 'bg-gradient-to-br from-white to-emerald-50/30 border-emerald-200/50 hover:border-emerald-400',
      textStyle: 'text-slate-500 line-through decoration-emerald-500/40',
      btnStyle: 'bg-emerald-100 text-emerald-800 font-bold'
    }
  ];

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans antialiased">
      {/* Dark Theme Top Navbar */}
      <nav className="sticky top-0 z-10 bg-slate-900/90 backdrop-blur-md border-b border-slate-800 px-8 py-4 flex justify-between items-center shadow-md">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 bg-gradient-to-tr from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center text-white font-black text-lg shadow-lg shadow-indigo-500/30">
            T
          </div>
          <h1 className="text-xl font-black tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
            TaskWorkspace
          </h1>
        </div>
        <button 
          onClick={onLogout}
          className="flex items-center gap-2 px-4 py-2 text-sm font-bold text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-xl transition-all duration-200 border border-slate-700/60 cursor-pointer"
        >
          <LogOutIcon /> Log Out
        </button>
      </nav>

      <div className="max-w-7xl mx-auto p-8 space-y-8">
        {/* Sleek Form Container */}
        <div className="bg-slate-800/60 backdrop-blur-xs p-6 rounded-2xl border border-slate-700/60 shadow-xl">
          <h2 className="text-sm font-bold mb-4 text-slate-300 tracking-wider uppercase">Create a New Task</h2>
          {error && <p className="text-rose-400 text-sm mb-2">{error}</p>}
          <form onSubmit={handleCreateTask} className="flex flex-col md:flex-row gap-3 items-end">
            <div className="flex-1 w-full">
              <input
                type="text"
                placeholder="What needs to be done?"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl focus:bg-slate-900 focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-400 focus:outline-none transition-all placeholder:text-slate-500 text-sm font-medium text-white"
              />
            </div>
            <div className="flex-2 w-full">
              <input
                type="text"
                placeholder="Add details or notes (optional)"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl focus:bg-slate-900 focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-400 focus:outline-none transition-all placeholder:text-slate-500 text-sm font-medium text-white"
              />
            </div>
            <button
              type="submit"
              className="w-full md:w-auto px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 active:scale-[0.98] text-white font-bold text-sm rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/20 transition-all duration-150 whitespace-nowrap cursor-pointer"
            >
              <PlusIcon /> Add Task
            </button>
          </form>
        </div>

        {/* Vibrant Kanban Board Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {columns.map((col) => {
            const columnTasks = tasks.filter(t => t.status === col.status);
            return (
              <div key={col.status} className={`border p-4 rounded-2xl min-h-[500px] flex flex-col ${col.laneBg}`}>
                {/* Column Banner */}
                <div className="flex items-center gap-2 mb-4 px-1">
                  <span className={`h-2.5 w-2.5 rounded-full ${col.dotColor} shadow-xs`}></span>
                  <span className="font-extrabold text-slate-300 text-sm tracking-wide uppercase">{col.title}</span>
                  <span className="ml-auto bg-slate-800/80 border border-slate-700/50 text-slate-300 text-xs font-bold px-2.5 py-0.5 rounded-lg">
                    {columnTasks.length}
                  </span>
                </div>

                {/* Cards Container */}
                <div className="space-y-3 flex-1 overflow-y-auto">
                  {columnTasks.map((task) => (
                    <div 
                      key={task._id} 
                      className={`p-5 rounded-xl border transition-all duration-200 shadow-sm relative group text-slate-900 ${col.cardBg}`}
                    >
                      <h3 className={`font-bold text-sm break-words pr-6 leading-snug ${col.textStyle}`}>{task.title}</h3>
                      {task.description && (
                        <p className="text-xs text-slate-600 mt-1.5 line-clamp-2 break-words font-medium leading-relaxed">{task.description}</p>
                      )}
                      
                      <div className="mt-4 pt-3 border-t border-slate-200/60 flex justify-between items-center">
                        {task.status !== 'Done' ? (
                          <button
                            onClick={() => handleUpdateStatus(task._id, task.status)}
                            className={`text-xs font-bold px-3 py-1.5 rounded-lg transition-all duration-150 cursor-pointer ${col.btnStyle}`}
                          >
                            Advance →
                          </button>
                        ) : (
                          <span className="text-xs font-extrabold text-emerald-700 bg-emerald-100 px-3 py-1.5 rounded-lg">
                            Done ✓
                          </span>
                        )}
                        <button
                          onClick={() => handleDeleteTask(task._id)}
                          className="text-slate-400 hover:text-rose-600 hover:bg-rose-50 p-1.5 rounded-lg transition-all duration-150 cursor-pointer"
                          title="Delete task"
                        >
                          <TrashIcon />
                        </button>
                      </div>
                    </div>
                  ))}
                  {columnTasks.length === 0 && (
                    <div className="h-32 border border-dashed border-slate-700/40 rounded-xl flex items-center justify-center text-xs text-slate-500 font-bold bg-slate-800/10">
                      Empty Lane
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}