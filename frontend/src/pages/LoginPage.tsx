import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { api } from '../api/client';
import { useAuth } from '../context/AuthContext';
import { Input } from '../components/Input';
import { Button } from '../components/Button';

export const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      const res = await api.post('/auth/login', { email, password });
      login(res.data.token, res.data.user);
      navigate(res.data.user.role === 'ADMIN' ? '/admin' : '/');
    } catch (err: any) {
      setError(err.response?.data?.error || 'Neuspešna prijava.');
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm w-full max-w-md">
        <h1 className="text-2xl font-bold text-slate-900 mb-1">Prijava na sistem</h1>
        <p className="text-sm text-slate-500 mb-6">Unesite vaše kredencijale za nastavak.</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Email adresa"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <Input
            label="Lozinka"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          {error && <p className="text-sm text-red-600">{error}</p>}
          <Button type="submit" className="w-full">
            Prijavi se
          </Button>
        </form>

        <div className="mt-6 p-3 rounded-lg bg-slate-50 text-xs text-slate-600 space-y-1">
          <p>
            <strong>Demo Admin:</strong> admin@rentacar.rs / admin123
          </p>
          <p>
            <strong>Demo Korisnik:</strong> marko@gmail.com / user123
          </p>
        </div>

        <p className="text-sm text-center text-slate-600 mt-4">
          Nemate nalog?{' '}
          <Link to="/register" className="text-blue-600 font-medium hover:underline">
            Registrujte se
          </Link>
        </p>
      </div>
    </div>
  );
};