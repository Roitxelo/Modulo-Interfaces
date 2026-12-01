import BotonEstado from "./BotonEstado.jsx";

export default function Tarea({ tarea, onCambiar, onEliminar }) {
  return (
    <li className="list-group-item d-flex flex-wrap align-items-center gap-2">
      <span className="flex-grow-1">{tarea.texto}</span>
      <BotonEstado id={tarea.id} onCambiar={onCambiar} />
      <button className="btn btn-outline-danger btn-sm" onClick={() => onEliminar(tarea.id)}>
        Eliminar
      </button>
    </li>
  );
}
