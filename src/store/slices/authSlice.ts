import {createAsyncThunk, createSlice} from "@reduxjs/toolkit"
import type { UserResponse } from "../../types"
import { register,login } from "../../api/authApi";
import type { UserCreate, UserLogin } from "../../types/user";



interface AuthState {
  user: UserResponse | null;
  token: string | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
  initialized: boolean
}



const initialState: AuthState = {
  user: null,
  token: null,
  isAuthenticated: false,
  loading: false,
  error: null,
  initialized:false
};


export const userRegister = createAsyncThunk(
  "auth/register",
  async (registerData:UserCreate) => {
    const data = await register(registerData)
    return data
  }
)

export const userLogin = createAsyncThunk(
  "auth/Login",
  async (loginData:UserLogin) => {
    const data = await login(loginData)
    return data
  }
)

const authSlice = createSlice({
    name:"auth",
    initialState,
    reducers:{
       logout: (state) => {
        state.user = null;
        state.token = null;
        state.isAuthenticated = false;
        localStorage.removeItem("token");
    },
     initializeAuth: (state) => {
        const token = localStorage.getItem("token");
        if (token) {
            state.token = token;
            state.isAuthenticated = true;
        }
        state.initialized = true
    }
    },
    extraReducers:(builder) => {
      builder
      .addCase(userRegister.pending,(state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(userRegister.fulfilled,(state,action) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(userRegister.rejected,(state,action)=>{
        state.loading=false;
        state.error = action.error.message ?? "Error"
      });

      builder
      .addCase(userLogin.pending,(state)=>{
        state.loading=true;
        state.error=null;
      })
      .addCase(userLogin.fulfilled,(state,action)=>{
        state.loading=false;
        state.token=action.payload.access_token;
        state.isAuthenticated=true;
        localStorage.setItem("token",action.payload.access_token);
      })
      .addCase(userLogin.rejected,(state,action)=>{
        state.loading=false;
        state.error=action.error.message ?? "Error"
      })
    }

})

export const { logout, initializeAuth } = authSlice.actions;
export default authSlice.reducer;
