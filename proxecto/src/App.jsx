import { useState } from "react";
import AppBar from "./AppBar.jsx";
import Proxecto from "./Proxecto.jsx";
import Footer from "./Footer.jsx";

export default function App() {
  const [filtro, setFiltro] = useState("todos");

  return (
    <>
      <AppBar />
      <Proxecto filtro={filtro} />
      <Footer filtro={filtro} onFiltro={setFiltro} />
    </>
  );
}
