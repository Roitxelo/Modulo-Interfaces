import Tarea from "./Tarea.jsx";

export default function SeccionEstado({ id, titulo, tareas, onCambiar, onEliminar }) {
  return (
    <section className="card mb-3" id={id}>
      <div className="card-header">{titulo} ({tareas.length})</div>
      <div className="card-body">
        {tareas.length === 0 ? (
          <p className="mb-0">No hay tareas en esta sección.</p>
        ) : (
          <ul className="list-group">
            {tareas.map((tarea) => (
              <Tarea key={tarea.id} tarea={tarea} onCambiar={onCambiar} onEliminar={onEliminar}
              />
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
