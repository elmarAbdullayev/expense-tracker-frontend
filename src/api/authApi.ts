import apiClient from "./client";
import type { UserCreate, UserLogin } from "../types/user";



export const register = async (data: UserCreate) => {
    try {
        const response = await apiClient.post("/auth/register",data)
        return response.data
    } catch (error) {
        console.error("Registration error:", error);
        throw error;
    }
}

export const login = async (data: UserLogin) => {
    try {
        const response = await apiClient.post("/auth/login",data)
        return response.data
    } catch (error) {
        console.error("Login error:", error);
        throw error;
    }
}