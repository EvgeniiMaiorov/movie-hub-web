'use client';

import { FormEvent, useState } from 'react';

export default function LoginPage() {
  const [email, setEmail] = useState('john@example.com');
  const [password, setPassword] = useState('password123');
  const [token, setToken] = useState<string | null>(null);
  const [error, setError] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/auth/login`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      },
    );

    if (!response.ok) {
      setError('Invalid email or password');
      return;
    }

    const data = (await response.json()) as {
      access_token: string;
    };

    setToken(data.access_token);
    localStorage.setItem('access_token', data.access_token);
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl"
      >
        <h1 className="mb-2 text-2xl font-bold text-slate-900">
          Login to Movie Hub
        </h1>

        <p className="mb-6 text-sm text-slate-500">
          Use your Movie Hub account to continue.
        </p>

        <label className="mb-2 block text-sm font-medium text-slate-700">
          Email
        </label>
        <input
          className="mb-4 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 outline-none focus:border-slate-900"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          type="email"
        />

        <label className="mb-2 block text-sm font-medium text-slate-700">
          Password
        </label>
        <input
          className="mb-4 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 outline-none focus:border-slate-900"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          type="password"
        />

        {error && (
          <p className="mb-4 rounded-lg bg-red-50 px-4 py-2 text-sm text-red-700">
            {error}
          </p>
        )}

        {token && (
          <p className="mb-4 rounded-lg bg-green-50 px-4 py-2 text-sm text-green-700">
            Login successful
          </p>
        )}

        <button
          type="submit"
          className="w-full rounded-lg bg-slate-900 px-4 py-2 font-medium text-white hover:bg-slate-800"
        >
          Login
        </button>
      </form>
    </main>
  );
}
