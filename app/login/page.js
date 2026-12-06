'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { loginTeacher } from '@/lib/storage';

export default function LoginPage() {
  const router = useRouter();
  const [error, setError] = useState(null);

  function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    const formData = new FormData(e.target);
    const res = loginTeacher(formData.get('email'), formData.get('password'));
    if (res?.error) { setError(res.error); return; }
    router.push('/teacher');
  }

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded-lg border shadow-sm">
      <h1 className="text-xl font-bold mb-2">Вход в личный кабинет</h1>
      <p className="text-xs text-slate-500 mb-4">Демо-режим: введите любой Email и пароль от 4 символов.</p>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Email</label>
          <input name="email" type="email" defaultValue="teacher@college.ru" required className="w-full border rounded px-3 py-2 text-sm" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Пароль</label>
          <input name="password" type="password" defaultValue="12345" required className="w-full border rounded px-3 py-2 text-sm" />
        </div>
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button type="submit" className="w-full py-2 bg-blue-600 text-white rounded font-medium hover:bg-blue-700">Войти</button>
      </form>
    </div>
  );
}
