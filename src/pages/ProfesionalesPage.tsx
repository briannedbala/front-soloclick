// src/pages/ProfesionalesPage.tsx
import ProfessionalCard from "../components/ProfessionalCard";

const profesionales = [
  {
    id: "1",
    name: "María López",
    specialty: "Psicóloga",
    description: "Especialista en terapia cognitiva conductual.",
    image: "https://via.placeholder.com/400x300",
  },
  {
    id: "2",
    name: "Juan Pérez",
    specialty: "Profesor de Inglés",
    description: "10 años de experiencia enseñando a todas las edades.",
    image: "https://via.placeholder.com/400x300",
  },
];

export default function ProfesionalesPage() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6">
      {profesionales.map((p) => (
        <ProfessionalCard key={p.id} {...p} />
      ))}
    </div>
  );
}
