import React, { useEffect, useState } from 'react';

const puestos = Array.from({ length: 17 }, (_, i) => `MMA${(i + 1).toString().padStart(2, '0')}`);
const dias = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes'];
const turnos = {
  Lunes: { mañana: 7.5, tarde: 7.5 },
  Martes: { mañana: 7.5, tarde: 7.5 },
  Miércoles: { mañana: 7.5, tarde: 7.5 },
  Jueves: { mañana: 7.5, tarde: 7.5 },
  Viernes: { mañana: 7.5, tarde: 5.25 }
};

function OrderBoard({ hojaSeleccionada }) {
  const [ordenes, setOrdenes] = useState([]);

  useEffect(() => {
    fetch(hojaSeleccionada)
      .then(res => res.text())
      .then(csv => {
        const lines = csv.split('\n').slice(1);
        const ordenes = lines.map((line, i) => {
          const [equipo, of, tiempo] = line.split(',');
          if (!equipo || !of || !tiempo) return null;
          return {
            id: of.trim(),
            equipo: equipo.trim(),
            horas: parseFloat(tiempo.trim()) || 0
          };
        }).filter(Boolean);
        setOrdenes(ordenes);
      });
  }, [hojaSeleccionada]);

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap' }}>
      <div style={{ width: '100%' }}>
        <h2>Órdenes pendientes</h2>
        {ordenes.map(ord => (
          <div key={ord.id} style={{ border: '1px solid #ccc', margin: '4px', padding: '4px' }}>
            <strong>{ord.id}</strong> - {ord.equipo} - {ord.horas}h
          </div>
        ))}
      </div>
      {puestos.map(puesto => (
        <div key={puesto} style={{ border: '1px solid black', margin: '10px', padding: '10px', width: '300px' }}>
          <h3>{puesto}</h3>
          {dias.map(dia => (
            <div key={dia}>
              <strong>{dia}</strong>
              <div>Mañana: {turnos[dia].mañana}h</div>
              <div>Tarde: {turnos[dia].tarde}h</div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export default OrderBoard;
