import { useDispatch, useSelector } from 'react-redux';

import { combineSlices, configureStore } from '@reduxjs/toolkit';

import { userSlice } from './features/user';

const rootReducer = combineSlices(userSlice);

export const store = configureStore({
  reducer: rootReducer,
});

type RootState = ReturnType<typeof rootReducer>;
type AppDispatch = typeof store.dispatch;

export const useAppSelector = useSelector.withTypes<RootState>();
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
