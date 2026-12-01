export default function NavBar({ filtro, onFiltro }) {
  return (
    <nav className="nav justify-content-center gap-2">
      <button className={filtro === "todos" ? "btn btn-primary" : "btn btn-outline-primary"} onClick={() => onFiltro("todos")}>Todas</button>
      <button className={filtro === "sinHacer" ? "btn btn-primary" : "btn btn-outline-primary"} onClick={() => onFiltro("sinHacer")}>Sin hacer</button>
      <button className={filtro === "enProceso" ? "btn btn-primary" : "btn btn-outline-primary"} onClick={() => onFiltro("enProceso")}>En proceso</button>
      <button className={filtro === "completada" ? "btn btn-primary" : "btn btn-outline-primary"} onClick={() => onFiltro("completada")}>Completadas</button>
    </nav>
  );
}
