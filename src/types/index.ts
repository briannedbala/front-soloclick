// Tipos base para la autenticación
export interface User {
  id: string;
  email: string;
  name: string;
  phone?: string;
  avatar?: string;
  role: 'user' | 'professional';
  createdAt: Date;
  updatedAt: Date;
}

export interface Professional extends User {
  role: 'professional';
  businessName: string;
  description: string;
  services: Service[];
  location: Location;
  rating: number;
  reviewsCount: number;
  isVerified: boolean;
  workingHours: WorkingHours;
  portfolio?: string[];
}

export interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  duration: number; // en minutos
  category: ServiceCategory;
  isActive: boolean;
  professionalId: string;
}

export interface ServiceCategory {
  id: string;
  name: string;
  icon?: string;
  description?: string;
}

export interface Location {
  address: string;
  city: string;
  state: string;
  zipCode: string;
  latitude?: number;
  longitude?: number;
}

export interface WorkingHours {
  monday: DaySchedule;
  tuesday: DaySchedule;
  wednesday: DaySchedule;
  thursday: DaySchedule;
  friday: DaySchedule;
  saturday: DaySchedule;
  sunday: DaySchedule;
}

export interface DaySchedule {
  isOpen: boolean;
  openTime?: string; // formato "09:00"
  closeTime?: string; // formato "18:00"
  breaks?: TimeBreak[];
}

export interface TimeBreak {
  startTime: string;
  endTime: string;
}

export interface Appointment {
  id: string;
  userId: string;
  professionalId: string;
  serviceId: string;
  date: Date;
  startTime: string;
  endTime: string;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  notes?: string;
  totalAmount: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Review {
  id: string;
  userId: string;
  professionalId: string;
  appointmentId: string;
  rating: number; // 1-5
  comment?: string;
  createdAt: Date;
}

// Tipos para las respuestas de la API
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// Tipos para autenticación
export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterUserRequest {
  name: string;
  email: string;
  password: string;
  phone?: string;
}

export interface RegisterProfessionalRequest extends RegisterUserRequest {
  businessName: string;
  description: string;
  location: Omit<Location, 'latitude' | 'longitude'>;
  services: Omit<Service, 'id' | 'professionalId' | 'isActive'>[];
}

export interface AuthResponse {
  user: User | Professional;
  token: string;
  expiresIn: number;
}

// Tipos para búsquedas y filtros
export interface SearchFilters {
  category?: string;
  location?: string;
  priceRange?: {
    min: number;
    max: number;
  };
  rating?: number;
  availability?: {
    date: string;
    time: string;
  };
}

export interface SearchProfessionalsRequest {
  query?: string;
  filters?: SearchFilters;
  page?: number;
  limit?: number;
  sortBy?: 'rating' | 'price' | 'distance' | 'reviews';
  sortOrder?: 'asc' | 'desc';
}