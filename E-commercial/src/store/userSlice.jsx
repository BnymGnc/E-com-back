import { createSlice } from '@reduxjs/toolkit';
import { persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage'; // localStorage kullanacak

const initialState = {
  email: '',       // kullanıcı maili
  isLoggedIn: false,
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUserLogin(state, action) {
      state.email = action.payload.email; // login olduğunda maili sakla
      state.isLoggedIn = true;
    },
    logout(state) {
      state.email = '';       // logout olduğunda temizle
      state.isLoggedIn = false;
    },
  },
});

// Redux Persist config
const persistConfig = {
  key: 'user',
  storage,
  whitelist: ['email', 'isLoggedIn'], // kalıcı olacak alanlar
};

export const { setUserLogin, logout } = userSlice.actions;
export default persistReducer(persistConfig, userSlice.reducer);
