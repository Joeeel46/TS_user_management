import api from "../api/axios";

export interface AuthData {
    name?: string;
    email: string;
    password: string;
}

export const register = async (data: AuthData) => {
    const res = await api.post('/auth/register',data);
    return res.data;
}

export const login = async (data: AuthData) => {
    const res = await api.post('/auth/login',data);
    return res.data;
};