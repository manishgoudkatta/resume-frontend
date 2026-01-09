import { createSlice } from "@reduxjs/toolkit";

const authSlice = createSlice({
  name: "auth",
  initialState: {
    token: null,
    user: null,
    loading: true,
  },
  reducers: {
    login: (state, action) => {
      state.token = action.payload.token;
      state.user = action.payload.user;
    //   state.loading = false;
    },
    logout: (state) => {
      state.token = '';
      state.user = null;
      localStorage.removeItem('token')
    //   state.loading = false;
    },
    setLoading: (state,action)=>{
        state.loading=action.payload
    }
  },
});

export const { login,setLoading, logout } = authSlice.actions;
export default authSlice.reducer;
