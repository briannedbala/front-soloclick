// src/pages/ProfesionalesPage.tsx
import ProfessionalCard from "../components/ProfessionalCard";
import { professionalService } from "../services";
import { useEffect, useState } from "react";
import type { Professional } from "../types";

/* const profesionales = [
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
]; */

export default function ProfesionalesPage() {
  const [profesionales, setProfessionals] = useState<Professional[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      const result = await professionalService.getFeaturedProfessionals();
      setProfessionals(result);
      console.log(result);
    };
    fetchData();
  }, []);

  console.log(professionalService.getFeaturedProfessionals());
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6">
      {profesionales.map((p) => (
        <ProfessionalCard key={p.id} id={p.id} name={p.name} description={p.description} image={'https://via.placeholder.com/400x300'} specialty={p.email}/>
      ))}
    </div>
  );
}
