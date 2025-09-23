import { apiClient } from './api';
import type {
  LoginRequest,
  RegisterUserRequest,
  RegisterProfessionalRequest,
  AuthResponse,
  ApiResponse
} from '../types';

export const authService = {
  // Iniciar sesión
  async login(credentials: LoginRequest): Promise<AuthResponse> {
    const response = await apiClient.post<ApiResponse<AuthResponse>>('/auth/login', credentials);
    return response.data.data;
  },

  // Registrar usuario
  async registerUser(userData: RegisterUserRequest): Promise<AuthResponse> {
    const response = await apiClient.post<ApiResponse<AuthResponse>>('/auth/register-user', userData);
    return response.data.data;
  },

  // Registrar profesional
  async registerProfessional(professionalData: RegisterProfessionalRequest): Promise<AuthResponse> {
    const response = await apiClient.post<ApiResponse<AuthResponse>>('/auth/register-professional', professionalData);
    return response.data.data;
  },

  // Cerrar sesión
  async logout(): Promise<void> {
    await apiClient.post('/auth/logout');
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },

  // Verificar token
  async verifyToken(): Promise<AuthResponse> {
    const response = await apiClient.get<ApiResponse<AuthResponse>>('/auth/verify');
    return response.data.data;
  },

  // Solicitar restablecimiento de contraseña
  async forgotPassword(email: string): Promise<void> {
    await apiClient.post('/auth/forgot-password', { email });
  },

  // Restablecer contraseña
  async resetPassword(token: string, password: string): Promise<void> {
    await apiClient.post('/auth/reset-password', { token, password });
  }
};