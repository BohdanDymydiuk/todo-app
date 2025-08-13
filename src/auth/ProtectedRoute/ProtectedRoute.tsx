import React from 'react';
import { Navigate } from 'react-router';

import { useAppSelector } from '../../store/store';

interface Props {
  children: React.ReactNode;
  loading: boolean;
}

export const ProtectedRoute: React.FC<Props> = ({ children, loading }) => {
  const user = useAppSelector(state => state.user);

  if (loading) {
    return <p>Завантаження...</p>;
  }

  if (!user) {
    return <Navigate to='/login' />;
  }

  return <>{children}</>;
};
