// src/components/ProfessionalCard.tsx
import { useNavigate } from "react-router-dom";

interface ProfessionalCardProps {
  id: string;
  name: string;
  description: string;
  image: string;
  specialty: string;
}

export default function ProfessionalCard({ id, name, description, image, specialty }: ProfessionalCardProps) {
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition">
      {/* Imagen */}
      <img src={image} alt={name} className="w-full h-48 object-cover" />

      {/* Info */}
      <div className="p-4">
        <h3 className="text-lg font-semibold">{name}</h3>
        <p className="text-sm text-gray-500">{specialty}</p>
        <p className="mt-2 text-gray-600">{description}</p>

        {/* Botón */}
        <button
          onClick={() => navigate(`/profesional/${id}`)}
          className="mt-4 w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700"
        >
          Contratar
        </button>
      </div>
    </div>
  );
}
