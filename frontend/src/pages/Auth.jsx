import React, { useState } from 'react';
import axios from 'axios';

export default function Auth({ onLoginSuccess }) {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ username: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const endpoint = isLogin ? '/api/auth/login' : '/api/auth/register';
    
    try {
      const res = await axios.post(`http://localhost:5000${endpoint}`, formData);
      
      if (isLogin) {
        if (res.data && res.data.token) {
          localStorage.setItem('token', res.data.token);
          onLoginSuccess(res.data.user || { loggedIn: true });
        } else {
          setError('Invalid response from server. Missing security token.');
        }
      } else {
        setMessage('Registration successful! Please sign in.');
        setIsLogin(true);
        setFormData({ username: '', email: '', password: '' });
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong. Try again.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50/80 px-4 font-sans antialiased">
      <div className="max-w-md w-full space-y-6 bg-white p-8 sm:p-10 rounded-2xl border border-slate-200 shadow-xl shadow-slate-100/50">
        <div className="flex flex-col items-center">
          <div className="h-12 w-12 bg-indigo-600 rounded-2xl flex items-center justify-center text-white font-black text-2xl shadow-md shadow-indigo-200 mb-4">
            T
          </div>
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight text-center">
            {isLogin ? 'Welcome back' : 'Create an account'}
          </h2>
          <p className="text-xs text-slate-400 font-medium mt-1">
            {isLogin ? 'Enter your details to manage your workspace' : 'Get started for free in under a minute'}
          </p>
        </div>

        {error && <div className="bg-rose-50 text-rose-600 border border-rose-100 p-3.5 rounded-xl text-xs text-center font-semibold">{error}</div>}
        {message && <div className="bg-emerald-50 text-emerald-700 border border-emerald-100 p-3.5 rounded-xl text-xs text-center font-semibold">✓ {message}</div>}

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="space-y-3">
            {!isLogin && (
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5 ml-0.5">Username</label>
                <input
                  name="username"
                  type="text"
                  required
                  value={formData.username}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 focus:outline-none transition-all text-sm font-medium"
                  placeholder="JohnDoe"
                />
              </div>
            )}
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5 ml-0.5">Email Address</label>
              <input
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 focus:outline-none transition-all text-sm font-medium"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5 ml-0.5">Password</label>
              <input
                name="password"
                type="password"
                required
                value={formData.password}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 focus:outline-none transition-all text-sm font-medium"
                placeholder="••••••••"
              />
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="w-full flex justify-center py-3 px-4 bg-indigo-600 hover:bg-indigo-700 active:scale-[0.99] text-sm font-semibold rounded-xl text-white shadow-lg shadow-indigo-100 transition-all duration-150 cursor-pointer"
            >
              {isLogin ? 'Sign In' : 'Get Started'}
            </button>
          </div>
        </form>

        <div className="text-center pt-2 border-t border-slate-100">
          <button
            onClick={() => { setIsLogin(!isLogin); setError(''); setMessage(''); }}
            className="text-xs font-bold text-indigo-600 hover:text-indigo-700 bg-transparent border-none cursor-pointer tracking-wide"
          >
            {isLogin ? "New to TaskWorkspace? Create an account" : 'Already have an account? Sign In'}
          </button>
        </div>
      </div>
    </div>
  );
}