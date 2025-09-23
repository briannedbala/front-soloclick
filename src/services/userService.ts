import { apiClient } from './api';
import type {
  User,
  Professional,
  Review,
  ApiResponse,
  PaginatedResponse
} from '../types';

export interface UpdateUserProfileRequest {
  name?: string;
  phone?: string;
  avatar?: string;
}

export interface UpdateProfessionalProfileRequest extends UpdateUserProfileRequest {
  businessName?: string;
  description?: string;
  location?: {
    address?: string;
    city?: string;
    state?: string;
    zipCode?: string;
  };
}

export interface CreateReviewRequest {
  professionalId: string;
  appointmentId: string;
  rating: number;
  comment?: string;
}

export const userService = {
  // Obtener perfil de usuario
  async getUserProfile(): Promise<User | Professional> {
    const response = await apiClient.get<ApiResponse<User | Professional>>('/users/profile');
    return response.data.data;
  },

  // Actualizar perfil de usuario
  async updateUserProfile(updateData: UpdateUserProfileRequest): Promise<User> {
    const response = await apiClient.put<ApiResponse<User>>('/users/profile', updateData);
    return response.data.data;
  },

  // Actualizar perfil de profesional
  async updateProfessionalProfile(updateData: UpdateProfessionalProfileRequest): Promise<Professional> {
    const response = await apiClient.put<ApiResponse<Professional>>('/professionals/profile', updateData);
    return response.data.data;
  },

  // Cambiar contraseña
  async changePassword(currentPassword: string, newPassword: string): Promise<void> {
    await apiClient.put('/users/change-password', {
      currentPassword,
      newPassword
    });
  },

  // Eliminar cuenta
  async deleteAccount(password: string): Promise<void> {
    await apiClient.delete('/users/account', {
      data: { password }
    });
  },

  // Subir avatar
  async uploadAvatar(file: File): Promise<string> {
    const formData = new FormData();
    formData.append('avatar', file);
    
    const response = await apiClient.post<ApiResponse<{ url: string }>>('/users/avatar', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data.data.url;
  }
};

export const reviewService = {
  // Crear reseña
  async createReview(reviewData: CreateReviewRequest): Promise<Review> {
    const response = await apiClient.post<ApiResponse<Review>>('/reviews', reviewData);
    return response.data.data;
  },

  // Obtener reseñas de un profesional
  async getProfessionalReviews(professionalId: string, page: number = 1, limit: number = 10): Promise<PaginatedResponse<Review>> {
    const response = await apiClient.get<ApiResponse<PaginatedResponse<Review>>>(`/reviews/professional/${professionalId}`, {
      params: { page, limit }
    });
    return response.data.data;
  },

  // Obtener reseñas del usuario
  async getUserReviews(page: number = 1, limit: number = 10): Promise<PaginatedResponse<Review>> {
    const response = await apiClient.get<ApiResponse<PaginatedResponse<Review>>>('/reviews/user', {
      params: { page, limit }
    });
    return response.data.data;
  },

  // Actualizar reseña
  async updateReview(reviewId: string, rating: number, comment?: string): Promise<Review> {
    const response = await apiClient.put<ApiResponse<Review>>(`/reviews/${reviewId}`, {
      rating,
      comment
    });
    return response.data.data;
  },

  // Eliminar reseña
  async deleteReview(reviewId: string): Promise<void> {
    await apiClient.delete(`/reviews/${reviewId}`);
  }
};