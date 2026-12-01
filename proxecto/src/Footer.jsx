import NavBar from "./NavBar.jsx";

export default function Footer({ filtro, onFiltro }) {
  return (
    <footer className="bg-body-tertiary mt-4 py-3">
      <NavBar filtro={filtro} onFiltro={onFiltro} />
    </footer>
  );
}
