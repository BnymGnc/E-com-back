import { createSlice } from '@reduxjs/toolkit';
import { persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage';

const initialState = {
  email: '',
  isLoggedIn: false,
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUserLogin(state, action) {
      state.email = action.payload.email;
      state.isLoggedIn = true;
    },
    logout(state) {
      state.email = '';
      state.isLoggedIn = false;
    },
  },
});

const persistConfig = {
  key: 'user',
  storage,
  whitelist: ['email', 'isLoggedIn'],
};

export const { setUserLogin, logout } = userSlice.actions;
export default persistReducer(persistConfig, userSlice.reducer);
