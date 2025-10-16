import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface AuthState {
  user: { id: string; name: string; email: string } | null;
  token: string | null;
}

const initialState: AuthState = {
  user: null,
  token: null,
};

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    signInSuccess: (
      state,
      action: PayloadAction<{ user: { id: string; name: string; email: string }; token: string }>
    ) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
    },
    signOut: (state) => {
      state.user = null;
      state.token = null;
    },
  },
});

export const { signInSuccess, signOut } = authSlice.actions;
export default authSlice.reducer;
