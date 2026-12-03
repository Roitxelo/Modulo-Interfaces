import { useState } from "react";
import ListaTareas from "./ListaTareas.jsx";

const tareasIniciales = [
  { id: 1, texto: "PON RETROVISOR", estado: "sinHacer" },
  { id: 2, texto: "CAMBIAR BUJÍAS", estado: "sinHacer" },
  { id: 3, texto: "REVISAR ACEITE", estado: "enProceso" },
  { id: 4, texto: "COMPROBAR FRENOS", estado: "enProceso" },
  { id: 5, texto: "REVISAR BATERÍA", estado: "enProceso" },
  { id: 6, texto: "CAMBIAR FILTRO", estado: "enProceso" },
  { id: 7, texto: "COMPROBAR LUCES", estado: "enProceso" },
];

const siguiente = {
  sinHacer: "enProceso",
  enProceso: "completada",
  completada: "sinHacer",
};

export default function Proxecto({ filtro }) {
  const [tareas, setTareas] = useState(tareasIniciales);
  const [texto, setTexto] = useState("");

  function anadirTarea() {

    const nuevaTarea = {
      id: Date.now(),
      texto: texto.trim(),
      estado: "sinHacer"
    };

    setTareas([...tareas, nuevaTarea]);
    setTexto("");
  }

  function cambiarEstado(id) {
    setTareas(tareas.map((tarea) =>
      tarea.id === id ? { ...tarea, estado: siguiente[tarea.estado] } : tarea
    ));
  }

  function eliminarTarea(id) {
    setTareas(tareas.filter((tarea) => tarea.id !== id));
  }

  return (
<<<<<<< HEAD
    <main className="container my-4" id="inicio">
      <h1 className="mb-4">ARREGLOS DEL MERCEDES</h1>

      <div className="mb-4">
        <label className="form-label w-100">
          Nueva tarea
        <input className="form-control" value={texto} onChange={(e) => setTexto(evento.target.value)}/>
        </label>

        <button type="button" className="btn btn-primary" onClick={anadirTarea}>Añadir</button>
      </div>

=======
    
>>>>>>> 8788b8c (proxecto actualizado. faltan Proxecto.jsx e SeccionEstado.)
      <ListaTareas tareas={tareas} filtro={filtro} onCambiar={cambiarEstado} onEliminar={eliminarTarea} />
  );
}
