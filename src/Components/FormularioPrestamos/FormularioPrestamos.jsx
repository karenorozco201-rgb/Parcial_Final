import { useState } from 'react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db } from '../../firebase/config.js';
import './FormularioPrestamos.css';
export default function FormularioPrestamos({ equipo, limpiarEquipo }) {
  const [nombreEstudiante, setNombreEstudiante] = useState('');
  const [codigoEstudiante, setCodigoEstudiante] = useState('');
  const [guardando, setGuardando] = useState(false);
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (guardando || !equipo || equipo.estado !== 'Disponible' || !nombreEstudiante.trim() || !codigoEstudiante.trim()) return;
    setGuardando(true);
    try {
      await addDoc(collection(db, 'Prestamos'), {
        equiposId: equipo.id,
        equipoNombre: equipo.nombre,
        nombreEstudiante: nombreEstudiante.trim(),
        codigoEstudiante: codigoEstudiante.trim(),
        fecha: serverTimestamp()
      });
      alert('Solicitud de préstamo registrada correctamente.');
      setNombreEstudiante(''); setCodigoEstudiante(''); limpiarEquipo();
    } catch (err) { alert('No se pudo registrar la solicitud: ' + err.message); }
    finally { setGuardando(false); }
  };
  return <section className="panel-formulario"><h2>Solicitud de préstamo</h2><p className="subtitulo">Completa los datos del estudiante.</p>
    <form onSubmit={handleSubmit}>
      <label htmlFor="equipo">Equipo seleccionado</label><input id="equipo" readOnly value={equipo?.nombre || ''} placeholder="Selecciona un equipo del catálogo" />
      <label htmlFor="nombre">Nombre del estudiante</label><input id="nombre" value={nombreEstudiante} onChange={e => setNombreEstudiante(e.target.value)} required maxLength={120} placeholder="Nombre completo" />
      <label htmlFor="codigo">Código del estudiante</label><input id="codigo" value={codigoEstudiante} onChange={e => setCodigoEstudiante(e.target.value)} required maxLength={40} placeholder="Código estudiantil" />
      <button type="submit" disabled={!equipo || guardando || !nombreEstudiante.trim() || !codigoEstudiante.trim()}>{guardando ? 'Registrando...' : 'Registrar solicitud'}</button>
    </form>
  </section>;
}
