import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ email: '', password: '' });

  const handleSubmit = async (event) => {
    event.preventDefault();
    await login(form.email, form.password);
    navigate('/');
  };

  return (
    <div className="mx-auto max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
      <h1 className="text-3xl font-semibold text-slate-900">Welcome back</h1>
      <p className="mt-2 text-sm text-slate-500">Sign in to access your orders and saved favorites.</p>
      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <input required type="email" placeholder="Email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} className="w-full rounded-full border border-slate-200 px-4 py-3" />
        <input required type="password" placeholder="Password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} className="w-full rounded-full border border-slate-200 px-4 py-3" />
        <button type="submit" className="w-full rounded-full bg-violet-600 px-4 py-3 font-medium text-white">Sign in</button>
      </form>
      <p className="mt-4 text-sm text-slate-500">
        New here? <Link to="/register" className="font-semibold text-violet-600">Create an account</Link>
      </p>
    </div>
  );
};

export default Login;
