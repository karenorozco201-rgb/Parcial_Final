import { useState, useEffect } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../../firebase/config.js';
import './ListaEquipos.css';
export default function ListaEquipos({ seleccionarEquipo, equipoSeleccionado }) {
  const [equipos, setEquipos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  useEffect(() => {
    const consultarEquipos = async () => {
      try {
        const resultado = await getDocs(collection(db, 'Equipos'));
        setEquipos(resultado.docs.map(documento => ({ ...documento.data(), id: documento.id })));
      } catch (err) {
        setError('No se pudieron consultar los equipos: ' + err.message);
      } finally { setCargando(false); }
    };
    consultarEquipos();
  }, []);
  return <section>
    <h2>Catálogo de equipos</h2><p className="subtitulo">Selecciona un equipo disponible para solicitarlo.</p>
    {cargando && <p>Cargando equipos...</p>}
    {error && <p role="alert" className="error">{error}</p>}
    {!cargando && !error && equipos.length === 0 && <p>No hay equipos registrados.</p>}
    <div className="catalogo">{equipos.map(equipo => <article key={equipo.id} className={'tarjeta ' + (equipoSeleccionado?.id === equipo.id ? 'seleccionada' : '')}>
      <span className="categoria">{equipo.categoria}</span><h3>{equipo.nombre}</h3>
      <p className={equipo.estado === 'Disponible' ? 'disponible' : 'no-disponible'}>{equipo.estado}</p>
      <button disabled={equipo.estado !== 'Disponible'} onClick={() => seleccionarEquipo(equipo)}>{equipoSeleccionado?.id === equipo.id ? 'Seleccionado' : 'Seleccionar para préstamo'}</button>
    </article>)}</div>
  </section>;
}
