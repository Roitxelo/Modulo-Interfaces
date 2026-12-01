import SeccionEstado from "./SeccionEstado.jsx";

const estados = [
  { id: "sinHacer", titulo: "Sin hacer" },
  { id: "enProceso", titulo: "En proceso" },
  { id: "completada", titulo: "Completadas" },
];

export default function ListaTareas({ tareas, filtro, onCambiar, onEliminar }) {
  return estados.filter((estado) => filtro === "todos" || filtro === estado.id).map((estado) => (
    <SeccionEstado key={estado.id} id={estado.id} titulo={estado.titulo} tareas={tareas.filter((tarea) => tarea.estado === estado.id)}
      onCambiar={onCambiar} onEliminar={onEliminar}
    />
  ));
}
