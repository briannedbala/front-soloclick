import type { AxiosError } from 'axios';

export interface ApiError {
  message: string;
  status: number;
  code?: string;
  details?: any;
}

export class ApiErrorHandler {
  static handleError(error: AxiosError): ApiError {
    if (error.response) {
      // El servidor respondió con un código de error
      const { status, data } = error.response;
      const errorData = data as any;
      
      return {
        message: this.getErrorMessage(errorData, status),
        status,
        code: errorData?.code || `HTTP_${status}`,
        details: errorData?.details || errorData
      };
    } else if (error.request) {
      // La petición se hizo pero no hubo respuesta
      return {
        message: 'No se pudo conectar con el servidor. Verifica tu conexión a internet.',
        status: 0,
        code: 'NETWORK_ERROR'
      };
    } else {
      // Error al configurar la petición
      return {
        message: error.message || 'Ocurrió un error inesperado',
        status: 0,
        code: 'REQUEST_ERROR'
      };
    }
  }

  private static getErrorMessage(data: any, status: number): string {
    // Si el backend devuelve un mensaje específico
    if (data?.message) {
      return Array.isArray(data.message) ? data.message.join(', ') : data.message;
    }

    // Mensajes por defecto según el código de estado
    switch (status) {
      case 400:
        return 'Los datos enviados no son válidos';
      case 401:
        return 'No tienes autorización para realizar esta acción';
      case 403:
        return 'No tienes permisos para acceder a este recurso';
      case 404:
        return 'El recurso solicitado no fue encontrado';
      case 409:
        return 'Ya existe un recurso con estos datos';
      case 422:
        return 'Los datos enviados no son procesables';
      case 429:
        return 'Has excedido el límite de peticiones. Intenta más tarde';
      case 500:
        return 'Error interno del servidor. Intenta más tarde';
      case 502:
        return 'El servidor no está disponible temporalmente';
      case 503:
        return 'El servicio no está disponible. Intenta más tarde';
      default:
        return `Error del servidor (${status})`;
    }
  }

  static isAuthError(error: ApiError): boolean {
    return error.status === 401 || error.code === 'TOKEN_EXPIRED' || error.code === 'UNAUTHORIZED';
  }

  static isNetworkError(error: ApiError): boolean {
    return error.status === 0 && error.code === 'NETWORK_ERROR';
  }

  static isValidationError(error: ApiError): boolean {
    return error.status === 400 || error.status === 422;
  }
}

// Hook personalizado para manejar errores de la API
export const useApiError = () => {
  const handleError = (error: any): ApiError => {
    return ApiErrorHandler.handleError(error);
  };

  const getErrorMessage = (error: any): string => {
    const apiError = handleError(error);
    return apiError.message;
  };

  return {
    handleError,
    getErrorMessage,
    isAuthError: ApiErrorHandler.isAuthError,
    isNetworkError: ApiErrorHandler.isNetworkError,
    isValidationError: ApiErrorHandler.isValidationError
  };
};