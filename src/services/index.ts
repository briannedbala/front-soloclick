// Exportar todos los servicios desde un solo archivo para facilitar las importaciones
export { authService } from './authService';
export { professionalService } from './professionalService';
export { appointmentService } from './appointmentService';
export { userService, reviewService } from './userService';
export { apiClient } from './api';
export { ApiErrorHandler, useApiError } from './errorHandler';

// Re-exportar tipos de servicios
export type { CreateAppointmentRequest, UpdateAppointmentRequest } from './appointmentService';
export type { 
  UpdateUserProfileRequest, 
  UpdateProfessionalProfileRequest, 
  CreateReviewRequest 
} from './userService';
export type { ApiError } from './errorHandler';