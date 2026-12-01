export default function BotonEstado({ id, onCambiar }) {
  return (
    <button className="btn btn-outline-primary btn-sm" onClick={() => onCambiar(id)}>
      Cambiar estado
    </button>
  );
}
