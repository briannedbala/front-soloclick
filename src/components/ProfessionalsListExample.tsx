import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { professionalService, useApiError } from '../services';
import type { Professional, ServiceCategory } from '../types';

// Ejemplo de componente que usa los servicios de API
const ProfessionalsListExample: React.FC = () => {
  const { user, isAuthenticated } = useAuth();
  const { getErrorMessage } = useApiError();
  
  const [professionals, setProfessionals] = useState<Professional[]>([]);
  const [categories, setCategories] = useState<ServiceCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        setError(null);

        // Cargar categorías
        const categoriesData = await professionalService.getServiceCategories();
        setCategories(categoriesData);

        // Cargar profesionales destacados
        const professionalsData = await professionalService.getFeaturedProfessionals();
        setProfessionals(professionalsData);

      } catch (err) {
        setError(getErrorMessage(err));
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [getErrorMessage]);

  const handleSearch = async (query: string, categoryId?: string) => {
    try {
      setLoading(true);
      setError(null);

      const searchResults = await professionalService.searchProfessionals({
        query,
        filters: categoryId ? { category: categoryId } : undefined,
        page: 1,
        limit: 20,
        sortBy: 'rating',
        sortOrder: 'desc'
      });

      setProfessionals(searchResults.data);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <span className="ml-2">Cargando profesionales...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4 m-4">
        <h3 className="text-red-800 font-medium">Error al cargar los datos</h3>
        <p className="text-red-600 text-sm mt-1">{error}</p>
        <button 
          onClick={() => window.location.reload()}
          className="mt-2 text-red-800 underline text-sm hover:text-red-900"
        >
          Intentar nuevamente
        </button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Encuentra tu profesional ideal
        </h1>
        
        {isAuthenticated && (
          <p className="text-gray-600 mb-4">
            ¡Hola {user?.name}! Estos son los profesionales disponibles:
          </p>
        )}

        {/* Categorías */}
        <div className="flex flex-wrap gap-2 mb-6">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => handleSearch('', category.id)}
              className="px-4 py-2 bg-blue-100 text-blue-800 rounded-full hover:bg-blue-200 transition-colors"
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>

      {/* Lista de profesionales */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {professionals.map((professional) => (
          <div key={professional.id} className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center mb-4">
              {professional.avatar && (
                <img
                  src={professional.avatar}
                  alt={professional.name}
                  className="w-12 h-12 rounded-full mr-4"
                />
              )}
              <div>
                <h3 className="text-lg font-semibold">{professional.businessName}</h3>
                <p className="text-gray-600">{professional.name}</p>
              </div>
            </div>
            
            <p className="text-gray-700 mb-4">{professional.description}</p>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <span className="text-yellow-500">★</span>
                <span className="ml-1 text-sm text-gray-600">
                  {professional.rating} ({professional.reviewsCount} reseñas)
                </span>
              </div>
              
              {professional.isVerified && (
                <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                  Verificado
                </span>
              )}
            </div>

            <div className="mt-4">
              <h4 className="text-sm font-medium text-gray-900 mb-2">Servicios:</h4>
              <div className="flex flex-wrap gap-1">
                {professional.services.slice(0, 3).map((service) => (
                  <span
                    key={service.id}
                    className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded"
                  >
                    {service.name} - ${service.price}
                  </span>
                ))}
                {professional.services.length > 3 && (
                  <span className="text-xs text-gray-500">
                    +{professional.services.length - 3} más
                  </span>
                )}
              </div>
            </div>

            <button className="w-full mt-4 bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition-colors">
              Ver perfil
            </button>
          </div>
        ))}
      </div>

      {professionals.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No se encontraron profesionales</p>
        </div>
      )}
    </div>
  );
};

export default ProfessionalsListExample;