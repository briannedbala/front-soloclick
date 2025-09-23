# Integración Frontend-Backend - SoloClick

Esta documentación explica cómo está configurada la integración entre el frontend (React + TypeScript) y el backend (NestJS + MongoDB).

## 🚀 Configuración inicial

### 1. Variables de entorno

Crea o actualiza el archivo `.env` en la raíz del proyecto:

```env
VITE_API_URL=http://localhost:3000/api
```

### 2. Estructura de archivos creada

```
src/
├── services/          # Servicios para comunicarse con la API
│   ├── api.ts         # Configuración base de Axios
│   ├── authService.ts # Servicios de autenticación
│   ├── professionalService.ts # Servicios de profesionales
│   ├── appointmentService.ts  # Servicios de citas
│   ├── userService.ts # Servicios de usuarios y reseñas
│   ├── errorHandler.ts # Manejo de errores
│   └── index.ts       # Exportaciones centralizadas
├── types/             # Definiciones de tipos TypeScript
│   └── index.ts       # Todos los tipos e interfaces
├── contexts/          # Contextos de React
│   └── AuthContext.tsx # Contexto de autenticación
└── components/        # Componentes de ejemplo
    └── ProfessionalsListExample.tsx # Ejemplo de uso
```

## 🔧 Uso de los servicios

### Autenticación

```tsx
import { useAuth } from '../contexts/AuthContext';

const LoginComponent = () => {
  const { login, isLoading, isAuthenticated } = useAuth();

  const handleLogin = async (email: string, password: string) => {
    try {
      await login({ email, password });
      // Usuario logueado exitosamente
    } catch (error) {
      console.error('Error al iniciar sesión:', error);
    }
  };

  // ...resto del componente
};
```

### Servicios de API

```tsx
import { professionalService, useApiError } from '../services';

const ProfessionalsComponent = () => {
  const { getErrorMessage } = useApiError();
  const [professionals, setProfessionals] = useState([]);

  useEffect(() => {
    const loadProfessionals = async () => {
      try {
        const data = await professionalService.getFeaturedProfessionals();
        setProfessionals(data);
      } catch (error) {
        console.error(getErrorMessage(error));
      }
    };

    loadProfessionals();
  }, []);
};
```

## 📡 Servicios disponibles

### AuthService
- `login(credentials)` - Iniciar sesión
- `registerUser(userData)` - Registrar usuario
- `registerProfessional(professionalData)` - Registrar profesional
- `logout()` - Cerrar sesión
- `verifyToken()` - Verificar token válido
- `forgotPassword(email)` - Solicitar reset de contraseña
- `resetPassword(token, password)` - Restablecer contraseña

### ProfessionalService
- `searchProfessionals(params)` - Buscar profesionales
- `getProfessionalById(id)` - Obtener profesional por ID
- `getProfessionalsByCategory(categoryId)` - Profesionales por categoría
- `getNearbyProfessionals(lat, lng, radius)` - Profesionales cercanos
- `getServiceCategories()` - Obtener categorías
- `getFeaturedProfessionals()` - Profesionales destacados
- `checkAvailability(professionalId, date, serviceId)` - Verificar disponibilidad

### AppointmentService
- `createAppointment(appointmentData)` - Crear cita
- `getUserAppointments(page, limit)` - Citas del usuario
- `getProfessionalAppointments(page, limit)` - Citas del profesional
- `getAppointmentById(id)` - Obtener cita por ID
- `updateAppointment(id, updateData)` - Actualizar cita
- `cancelAppointment(id, reason)` - Cancelar cita
- `confirmAppointment(id)` - Confirmar cita (profesionales)
- `completeAppointment(id)` - Completar cita (profesionales)

### UserService & ReviewService
- `getUserProfile()` - Obtener perfil
- `updateUserProfile(data)` - Actualizar perfil usuario
- `updateProfessionalProfile(data)` - Actualizar perfil profesional
- `changePassword(current, new)` - Cambiar contraseña
- `uploadAvatar(file)` - Subir avatar
- `createReview(reviewData)` - Crear reseña
- `getProfessionalReviews(id, page, limit)` - Reseñas de profesional
- `getUserReviews(page, limit)` - Reseñas del usuario

## 🛡️ Manejo de errores

El sistema incluye manejo automático de errores:

```tsx
import { useApiError } from '../services';

const Component = () => {
  const { handleError, getErrorMessage, isAuthError } = useApiError();

  const makeApiCall = async () => {
    try {
      // llamada a la API
    } catch (error) {
      const apiError = handleError(error);
      
      if (isAuthError(apiError)) {
        // Manejar error de autenticación
      }
      
      console.error(getErrorMessage(error));
    }
  };
};
```

## 🔐 Protección de rutas

Para proteger rutas que requieren autenticación:

```tsx
import { ProtectedRoute } from '../contexts/AuthContext';

// En tu router
<Route 
  path="/dashboard" 
  element={
    <ProtectedRoute requireRole="user">
      <DashboardPage />
    </ProtectedRoute>
  } 
/>

<Route 
  path="/professional-dashboard" 
  element={
    <ProtectedRoute requireRole="professional">
      <ProfessionalDashboard />
    </ProtectedRoute>
  } 
/>
```

## 📊 Interceptores automáticos

Los interceptores están configurados para:

1. **Request interceptor**: Añade automáticamente el token JWT a todas las peticiones
2. **Response interceptor**: Maneja errores 401 (no autorizado) y redirige al login

## 🚦 Estados de carga

El contexto de autenticación proporciona estados útiles:

```tsx
const { user, isLoading, isAuthenticated } = useAuth();

if (isLoading) return <LoadingSpinner />;
if (!isAuthenticated) return <LoginForm />;
```

## 🔄 Próximos pasos

1. **Configurar tu backend NestJS** para que coincida con estos endpoints
2. **Actualizar las URLs** en `.env` según tu configuración
3. **Personalizar los tipos** en `src/types/index.ts` según tu modelo de datos
4. **Implementar los componentes** usando estos servicios
5. **Añadir validación** de formularios con bibliotecas como Formik o React Hook Form

## 📝 Ejemplo de uso completo

Mira el archivo `src/components/ProfessionalsListExample.tsx` para ver un ejemplo completo de cómo usar todos estos servicios juntos.

## ⚠️ Notas importantes

- Asegúrate de que tu backend NestJS tenga configurado CORS para permitir peticiones desde el frontend
- Los tokens JWT se almacenan en localStorage (considera usar httpOnly cookies para mayor seguridad en producción)
- Actualiza las interfaces en `types/index.ts` para que coincidan exactamente con tu backend