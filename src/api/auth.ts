import axios from 'axios';
import { getToken } from '../utils/auth';

const BASE_URL = `${import.meta.env.VITE_BACKEND_BASE_URL}`;

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  username: string | null;
}
export interface SignupRequest {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

export const login = async (credentials: LoginCredentials): Promise<LoginResponse> => {
  const response = await axios.post<LoginResponse>(`${BASE_URL}/login`, credentials);
  return response.data;
};

export const signup = async (data: SignupRequest): Promise<void> => {
  //const token = getToken();

  const response = await axios.post(`${BASE_URL}/signup`, data, {
    headers: {
      //Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
  });

  return response.data;
};

