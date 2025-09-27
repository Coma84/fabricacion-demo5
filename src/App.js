import React, { useState } from 'react';
import OrderBoard from './components/OrderBoard';
import hojas from './data/hojas.json';

function App() {
  const [hojaSeleccionada, setHojaSeleccionada] = useState(Object.values(hojas)[0]);

  return (
    <div>
      <h1>Gestión de Fabricación</h1>
      <select onChange={(e) => setHojaSeleccionada(e.target.value)}>
        {Object.entries(hojas).map(([nombre, url]) => (
          <option key={nombre} value={url}>{nombre}</option>
        ))}
      </select>
      <OrderBoard hojaSeleccionada={hojaSeleccionada} />
    </div>
  );
}

export default App;
