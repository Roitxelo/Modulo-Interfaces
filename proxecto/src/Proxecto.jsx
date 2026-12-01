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

  function anadirTarea(evento) {
    evento.preventDefault();
    if (texto.trim() === "") return;

    setTareas([...tareas, { id: Date.now(), texto: texto.trim(), estado: "sinHacer" }]);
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
    <main className="container my-4" id="inicio">
      <h1 className="mb-4">ARREGLOS DEL MERCEDES</h1>

      <form className="mb-4" onSubmit={anadirTarea}>
        <label className="form-label w-100">
          Nueva tarea
          <input
            className="form-control"
            value={texto}
            onChange={(evento) => setTexto(evento.target.value)}
          />
        </label>
        <div>
          <button className="btn btn-primary">Añadir</button>
        </div>
      </form>

      <ListaTareas tareas={tareas} filtro={filtro} onCambiar={cambiarEstado} onEliminar={eliminarTarea} />
    </main>
  );
}
