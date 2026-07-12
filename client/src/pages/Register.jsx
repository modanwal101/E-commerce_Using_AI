import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Register = () => {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [form, setForm] = useState({ name: '', email: '', password: '' });

  const handleSubmit = async (event) => {
    event.preventDefault();
    await register(form.name, form.email, form.password);
    navigate('/');
  };

  return (
    <div className="mx-auto max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
      <h1 className="text-3xl font-semibold text-slate-900">Create your account</h1>
      <p className="mt-2 text-sm text-slate-500">Join LuxeMarket for faster checkout and order tracking.</p>
      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <input required placeholder="Name" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} className="w-full rounded-full border border-slate-200 px-4 py-3" />
        <input required type="email" placeholder="Email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} className="w-full rounded-full border border-slate-200 px-4 py-3" />
        <input required type="password" placeholder="Password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} className="w-full rounded-full border border-slate-200 px-4 py-3" />
        <button type="submit" className="w-full rounded-full bg-violet-600 px-4 py-3 font-medium text-white">Create account</button>
      </form>
      <p className="mt-4 text-sm text-slate-500">
        Already registered? <Link to="/login" className="font-semibold text-violet-600">Sign in</Link>
      </p>
    </div>
  );
};

export default Register;
