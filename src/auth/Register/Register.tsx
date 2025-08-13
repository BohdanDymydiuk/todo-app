/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState } from 'react';
import { useNavigate } from 'react-router';

import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';

import { auth, db } from '../../firebase';

export const Register: React.FC = () => {
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password,
      );

      await setDoc(doc(db, 'users', userCredential.user.uid), {
        name,
        email,
        role: 'admin',
        createdAt: new Date(),
      });

      navigate('/');
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <form
      onSubmit={handleRegister}
      className='max-w-sm mx-auto p-4 border rounded'
    >
      <h2 className='text-xl font-bold mb-4'>Реєстрація</h2>

      <input
        value={name}
        onChange={e => setName(e.target.value)}
        placeholder="Ім'я"
        className='border p-2 w-full mb-2'
        required
      />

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

      {error && <p className='text-red-500 text-sm'>{error}</p>}

      <button className='bg-blue-500 text-white px-4 py-2 rounded'>
        Зареєструватися
      </button>
    </form>
  );
};
