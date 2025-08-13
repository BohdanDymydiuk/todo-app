import { createSlice, PayloadAction } from '@reduxjs/toolkit';

import { UserType } from '../../types/user';

export const userSlice = createSlice({
  name: 'user',
  initialState: null as UserType,
  reducers: {
    setUser: (_, action: PayloadAction<UserType>) => action.payload,
  },
});

export const { actions } = userSlice;
