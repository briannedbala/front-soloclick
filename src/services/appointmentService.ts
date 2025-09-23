import { apiClient } from './api';
import type {
  Appointment,
  ApiResponse,
  PaginatedResponse
} from '../types';

export interface CreateAppointmentRequest {
  professionalId: string;
  serviceId: string;
  date: string; // formato "YYYY-MM-DD"
  startTime: string; // formato "HH:mm"
  notes?: string;
}

export interface UpdateAppointmentRequest {
  date?: string;
  startTime?: string;
  notes?: string;
  status?: 'pending' | 'confirmed' | 'cancelled' | 'completed';
}

export const appointmentService = {
  // Crear nueva cita
  async createAppointment(appointmentData: CreateAppointmentRequest): Promise<Appointment> {
    const response = await apiClient.post<ApiResponse<Appointment>>('/appointments', appointmentData);
    return response.data.data;
  },

  // Obtener citas del usuario
  async getUserAppointments(page: number = 1, limit: number = 10): Promise<PaginatedResponse<Appointment>> {
    const response = await apiClient.get<ApiResponse<PaginatedResponse<Appointment>>>('/appointments/user', {
      params: { page, limit }
    });
    return response.data.data;
  },

  // Obtener citas del profesional
  async getProfessionalAppointments(page: number = 1, limit: number = 10): Promise<PaginatedResponse<Appointment>> {
    const response = await apiClient.get<ApiResponse<PaginatedResponse<Appointment>>>('/appointments/professional', {
      params: { page, limit }
    });
    return response.data.data;
  },

  // Obtener cita por ID
  async getAppointmentById(id: string): Promise<Appointment> {
    const response = await apiClient.get<ApiResponse<Appointment>>(`/appointments/${id}`);
    return response.data.data;
  },

  // Actualizar cita
  async updateAppointment(id: string, updateData: UpdateAppointmentRequest): Promise<Appointment> {
    const response = await apiClient.put<ApiResponse<Appointment>>(`/appointments/${id}`, updateData);
    return response.data.data;
  },

  // Cancelar cita
  async cancelAppointment(id: string, reason?: string): Promise<void> {
    await apiClient.patch(`/appointments/${id}/cancel`, { reason });
  },

  // Confirmar cita (solo profesionales)
  async confirmAppointment(id: string): Promise<void> {
    await apiClient.patch(`/appointments/${id}/confirm`);
  },

  // Completar cita (solo profesionales)
  async completeAppointment(id: string): Promise<void> {
    await apiClient.patch(`/appointments/${id}/complete`);
  },

  // Obtener historial de citas
  async getAppointmentHistory(page: number = 1, limit: number = 10): Promise<PaginatedResponse<Appointment>> {
    const response = await apiClient.get<ApiResponse<PaginatedResponse<Appointment>>>('/appointments/history', {
      params: { page, limit }
    });
    return response.data.data;
  }
};