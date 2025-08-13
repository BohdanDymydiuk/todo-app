import { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router';

import { onAuthStateChanged, User } from 'firebase/auth';

import { Login } from './auth/Login';
import { ProtectedRoute } from './auth/ProtectedRoute';
import { Register } from './auth/Register';
import { Dashboard } from './components/Dashboard';
import { auth } from './firebase';
import { actions } from './store/features/user';
import { useAppDispatch } from './store/store';
import { UserType } from './types/user';

import './App.css';

export const App: React.FC = () => {
  const [loading, setLoading] = useState(true);

  const dispatch = useAppDispatch();

  const setUser = (user: UserType) => {
    dispatch(actions.setUser(user));
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(
      auth,
      (firebaseUser: User | null) => {
        if (firebaseUser) {
          const user: UserType = {
            uid: firebaseUser.uid,
            email: firebaseUser.email,
            displayName: firebaseUser.displayName,
          };

          setUser(user);
        } else {
          setUser(null);
        }

        setLoading(false);
      },
    );

    return () => unsubscribe();
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route path='/register' element={<Register />} />
        <Route path='/login' element={<Login />} />
        <Route
          path='/'
          element={
            <ProtectedRoute loading={loading}>
              <Dashboard />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
};
