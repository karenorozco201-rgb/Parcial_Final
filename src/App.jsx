import { useState } from 'react';
import ListaEquipos from './Components/ListaEquipos/ListaEquipos.jsx';
import FormularioPrestamos from './Components/FormularioPrestamos/FormularioPrestamos.jsx';
import './App.css';
export default function App() {
  const [equipoSeleccionado, setEquipoSeleccionado] = useState(null);
  return <>
    <header className="cabecera"><div className="contenedor"><span className="etiqueta">SERVICIOS UNIVERSITARIOS</span><h1>Laboratorio de Redes y Hardware</h1><p>Consulta el catálogo y registra tu solicitud de préstamo.</p></div></header>
    <main className="contenedor contenido">
      <ListaEquipos seleccionarEquipo={setEquipoSeleccionado} equipoSeleccionado={equipoSeleccionado} />
      <FormularioPrestamos equipo={equipoSeleccionado} limpiarEquipo={() => setEquipoSeleccionado(null)} />
    </main>
    <footer>Laboratorio de Redes y Hardware · Gestión de préstamos</footer>
  </>;
}
