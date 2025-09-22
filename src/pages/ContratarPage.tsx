// src/pages/ContratarPage.tsx
import { useParams } from "react-router-dom";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import { useState } from "react";

export default function ContratarPage() {
  const { id } = useParams();
  const [date, setDate] = useState<Date | null>(new Date());

  const horarios = ["09:00", "11:00", "15:00", "18:00"];

  return (
    <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Calendario */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Selecciona una fecha</h2>
        <Calendar onChange={setDate} value={date} />
      </div>

      {/* Horarios */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Horarios disponibles</h2>
        <div className="grid grid-cols-2 gap-4">
          {horarios.map((h) => (
            <button
              key={h}
              className="bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700"
            >
              {h}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
