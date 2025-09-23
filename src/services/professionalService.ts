import { apiClient } from './api';
import type {
  Professional,
  SearchProfessionalsRequest,
  PaginatedResponse,
  ApiResponse,
  ServiceCategory
} from '../types';

export const professionalService = {
  // Buscar profesionales
  async searchProfessionals(params: SearchProfessionalsRequest): Promise<PaginatedResponse<Professional>> {
    const response = await apiClient.get<ApiResponse<PaginatedResponse<Professional>>>('/professionals/', {
      params
    });
    return response.data.data;
  },

  // Obtener profesional por ID
  async getProfessionalById(id: string): Promise<Professional> {
    const response = await apiClient.get<ApiResponse<Professional>>(`/professionals/${id}`);
    return response.data.data;
  },

  // Obtener profesionales por categoría
  async getProfessionalsByCategory(categoryId: string): Promise<Professional[]> {
    const response = await apiClient.get<ApiResponse<Professional[]>>(`/professionals/category/${categoryId}`);
    return response.data.data;
  },

  // Obtener profesionales cercanos
  async getNearbyProfessionals(latitude: number, longitude: number, radius: number = 10): Promise<Professional[]> {
    const response = await apiClient.get<ApiResponse<Professional[]>>('/professionals/nearby', {
      params: { latitude, longitude, radius }
    });
    return response.data.data;
  },

  // Obtener categorías de servicios
  async getServiceCategories(): Promise<ServiceCategory[]> {
    const response = await apiClient.get<ApiResponse<ServiceCategory[]>>('/service-categories');
    return response.data.data;
  },

/*   // Obtener profesionales destacados/recomendados
  async getFeaturedProfessionals(): Promise<Professional[]> {
    const response = await apiClient.get<ApiResponse<Professional[]>>('/professionals');
    console.log(response.data.data);
    console.log(response);
    return response.data;
  }, */

  // Obtener todos los profesionales
  async getFeaturedProfessionals(): Promise<Professional[]> {
  const response = await apiClient.get<Professional[]>('/professionals');
  console.log(response.data);
  return response.data;

  },

  // Verificar disponibilidad de un profesional
  async checkAvailability(professionalId: string, date: string, serviceId: string): Promise<string[]> {
    const response = await apiClient.get<ApiResponse<string[]>>(`/professionals/${professionalId}/availability`, {
      params: { date, serviceId }
    });
    return response.data.data;
  }
};

// Pages Services Components (param in comp) main.tsx - como se resiben los datos de las paginas, las respuestas