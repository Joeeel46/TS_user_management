import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

interface AdminUser {
  _id: string;
  name: string;
  email: string;
  role: 'admin';
  token: string;
}

interface AdminAuthState {
  adminUser: AdminUser | null;
  loading: boolean;
  error: string | null;
}

const initialState: AdminAuthState = {
  adminUser: null,
  loading: false,
  error: null,
};

// Async thunk for admin login
export const adminLogin = createAsyncThunk<
  AdminUser,
  { email: string; password: string },
  { rejectValue: string }
>('adminAuth/login', async (credentials, { rejectWithValue }) => {
  try {
    const { data } = await axios.post('/api/auth/login', credentials);
    if (data.user.role !== 'admin') {
      return rejectWithValue('Not authorized as admin');
    }
    return data.user;
  } catch (err: any) {
    return rejectWithValue(err.response?.data?.message || 'Login failed');
  }
});

const adminAuthSlice = createSlice({
  name: 'adminAuth',
  initialState,
  reducers: {
    adminLogout(state) {
      state.adminUser = null;
      state.loading = false;
      state.error = null;
      localStorage.removeItem('adminUserInfo');
    },
  },
  extraReducers(builder) {
    builder
      .addCase(adminLogin.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(adminLogin.fulfilled, (state, action) => {
        state.loading = false;
        state.adminUser = action.payload;
        localStorage.setItem('adminUserInfo', JSON.stringify(action.payload));
      })
      .addCase(adminLogin.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Login failed';
      });
  },
});

export const { adminLogout } = adminAuthSlice.actions;
export default adminAuthSlice.reducer;
