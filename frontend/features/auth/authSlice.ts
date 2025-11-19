import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { register, login } from '../../services/authServices';
import type { AuthData } from '../../services/authServices';

export const registerUser = createAsyncThunk('auth/register', async (data:AuthData, thunkAPI) => {
  try {
    return await register(data);
  } catch (error: any) {
    return thunkAPI.rejectWithValue(error.response.data.message)
  }
})

export const loginUser = createAsyncThunk('auth/login',async (data: AuthData, thunkAPI) => {
  try {
    return await login(data)
  } catch (error: any) {
    return thunkAPI.rejectWithValue(error.response.data.message)
  }
})

interface User {
  _id: string;
  name: string;
  email: string;
  role: string;
  profileImage?: string;
}

interface AuthState {
  user: User | null;
  token: string | null;
  loading: boolean;
  error: string | null;
}

const initialState: AuthState = {
  user: null,
  token: null,
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.loading = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Login
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // Register
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});



export const { logout } = authSlice.actions;
export default authSlice.reducer;