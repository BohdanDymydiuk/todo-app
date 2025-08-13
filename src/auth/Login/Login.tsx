import React, { useState } from 'react';
import { useNavigate } from 'react-router';

import { signInWithEmailAndPassword } from 'firebase/auth';

import { auth } from '../../firebase';

export const Login: React.FC = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await signInWithEmailAndPassword(auth, email, password);

      navigate('/');
    } catch {
      navigate('/register');
    }
  };

  return (
    <form
      onSubmit={handleLogin}
      className='max-w-sm mx-auto p-4 border rounded'
    >
      <h2 className='text-xl font-bold mb-4'>Вхід</h2>

      <input
        value={email}
        onChange={e => setEmail(e.target.value)}
        placeholder='Email'
        type='email'
        className='border p-2 w-full mb-2'
        required
      />

      <input
        value={password}
        onChange={e => setPassword(e.target.value)}
        placeholder='Пароль'
        type='password'
        className='border p-2 w-full mb-2'
        required
      />

      <button className='bg-green-500 text-white px-4 py-2 rounded'>
        Увійти
      </button>
    </form>
  );
};
