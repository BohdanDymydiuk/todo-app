import React from 'react';

import { signOut } from 'firebase/auth';

import { auth } from '../../../../firebase';
import { actions } from '../../../../store/features/user';
import { useAppDispatch } from '../../../../store/store';

export const Logout: React.FC = () => {
  const dispatch = useAppDispatch();

  const handleLogout = async () => {
    await signOut(auth);

    dispatch(actions.setUser(null));
  };

  return (
    <button
      onClick={handleLogout}
      className='bg-red-500 text-white px-4 py-2 rounded'
    >
      Вийти
    </button>
  );
};
