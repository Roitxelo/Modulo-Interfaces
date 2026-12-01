import { useState } from "react";
import { proxectosIniciais } from "./datos/proxectos.jsx";

const estados = [
  { id: "completada", nome: "COMPLETADAS", simbolo: "✓" },
  { id: "enProceso", nome: "EN PROCESO", simbolo: "◷" },
  { id: "sinHacer", nome: "SIN HACER", simbolo: "✕" },
];

export default function App() {
  const [proxectos, setProxectos] = useState(proxectosIniciais);
  const [proxectoSeleccionado, setProxectoSeleccionado] = useState("mercedes");
  const [textoBusca, setTextoBusca] = useState("");
  const [menuAberto, setMenuAberto] = useState(false);

  const proxecto = proxectos.find(
    (item) => item.id === proxectoSeleccionado
  );

  const resultados = proxectos.filter((item) =>
    item.nome.toLowerCase().includes(textoBusca.toLowerCase())
  );

  function cambiarEstado(proxectoId, tarefaId, novoEstado) {
    setProxectos((anteriores) =>
      anteriores.map((item) =>
        item.id === proxectoId
          ? {
              ...item,
              tarefas: item.tarefas.map((tarefa) =>
                tarefa.id === tarefaId
                  ? { ...tarefa, estado: novoEstado }
                  : tarefa
              ),
            }
          : item
      )
    );
  }

  function moverTarefa(proxectoId, tarefaId, direccion) {
    setProxectos((anteriores) =>
      anteriores.map((item) => {
        if (item.id !== proxectoId) return item;

        const actual = item.tarefas.find((t) => t.id === tarefaId);
        const grupo = item.tarefas
          .filter((t) => t.estado === actual.estado)
          .sort((a, b) => a.orde - b.orde);
        const indice = grupo.findIndex((t) => t.id === tarefaId);
        const vecina = grupo[indice + direccion];

        if (!vecina) return item;

        return {
          ...item,
          tarefas: item.tarefas.map((tarefa) => {
            if (tarefa.id === actual.id) {
              return { ...tarefa, orde: vecina.orde };
            }
            if (tarefa.id === vecina.id) {
              return { ...tarefa, orde: actual.orde };
            }
            return tarefa;
          }),
        };
      })
    );
  }

  return (
    <div className="app">
      <AppBar onMenu={() => setMenuAberto((valor) => !valor)} />

      <BuscadorProxectos valor={textoBusca} onChange={setTextoBusca} />

      {(menuAberto || textoBusca) && (
        <ListaProxectos
          proxectos={resultados}
          onSeleccionar={(id) => {
            setProxectoSeleccionado(id);
            setTextoBusca("");
            setMenuAberto(false);
          }}
        />
      )}

      {proxecto && (
        <Proxecto
          proxecto={proxecto}
          onCambiarEstado={cambiarEstado}
          onMover={moverTarefa}
        />
      )}

      <Footer />
    </div>
  );
}

function AppBar({ onMenu }) {
  return (
    <header className="app-bar">
      <button onClick={onMenu} aria-label="Abrir lista de proyectos">
        ☰
      </button>
      <strong>ORGANIZA.ME</strong>
      <button aria-label="Perfil">●</button>
    </header>
  );
}

function BuscadorProxectos({ valor, onChange }) {
  return (
    <div className="buscador">
      <label htmlFor="busca-proxectos">Buscar proyecto</label>
      <input
        id="busca-proxectos"
        value={valor}
        onChange={(evento) => onChange(evento.target.value)}
        placeholder="Búsqueda por proyecto"
      />
    </div>
  );
}

function ListaProxectos({ proxectos, onSeleccionar }) {
  return (
    <div className="lista-proxectos">
      {proxectos.length === 0 ? (
        <p>No se encontraron proyectos.</p>
      ) : (
        proxectos.map((proxecto) => (
          <button
            key={proxecto.id}
            onClick={() => onSeleccionar(proxecto.id)}
          >
            {proxecto.nome}
          </button>
        ))
      )}
    </div>
  );
}

function Proxecto({ proxecto, onCambiarEstado, onMover }) {
  return (
    <main id="proyecto" className="proxecto">
      <h1>{proxecto.nome}</h1>
      <ListaTarefas
        proxecto={proxecto}
        onCambiarEstado={onCambiarEstado}
        onMover={onMover}
      />
    </main>
  );
}

function ListaTarefas({ proxecto, onCambiarEstado, onMover }) {
  const [filtro, setFiltro] = useState("todos");
  const [abertas, setAbertas] = useState({
    completada: true,
    enProceso: false,
    sinHacer: true,
  });

  return (
    <div className="lista-tarefas">
      <div className="filtros" aria-label="Filtrar tareas">
        {estados.map((estado) => (
          <button
            key={estado.id}
            aria-pressed={filtro === estado.id}
            onClick={() =>
              setFiltro(filtro === estado.id ? "todos" : estado.id)
            }
          >
            {estado.nome}
          </button>
        ))}
      </div>

      {estados
        .filter((estado) => filtro === "todos" || filtro === estado.id)
        .map((estado) => {
          const tarefas = proxecto.tarefas
            .filter((tarefa) => tarefa.estado === estado.id)
            .sort((a, b) => a.orde - b.orde);

          return (
            <SeccionEstado
              key={estado.id}
              estado={estado}
              tarefas={tarefas}
              aberta={abertas[estado.id]}
              onAlternar={() =>
                setAbertas((valor) => ({
                  ...valor,
                  [estado.id]: !valor[estado.id],
                }))
              }
              proxectoId={proxecto.id}
              onCambiarEstado={onCambiarEstado}
              onMover={onMover}
            />
          );
        })}
    </div>
  );
}

function SeccionEstado({
  estado,
  tarefas,
  aberta,
  onAlternar,
  proxectoId,
  onCambiarEstado,
  onMover,
}) {
  return (
    <section className="seccion-estado">
      <button
        className="cabecera-estado"
        onClick={onAlternar}
        aria-expanded={aberta}
      >
        <span aria-hidden="true">{aberta ? "⌄" : "⌃"}</span>
        <span>{estado.nome}</span>
        <span>{tarefas.length}</span>
        <span aria-hidden="true">{estado.simbolo}</span>
      </button>

      {aberta &&
        (tarefas.length === 0 ? (
          <p className="mensaxe-baleira">
            Todavía no tienes tareas {estado.nome.toLowerCase()}.
          </p>
        ) : (
          tarefas.map((tarefa) => (
            <Tarefa
              key={tarefa.id}
              tarefa={tarefa}
              proxectoId={proxectoId}
              onCambiarEstado={onCambiarEstado}
              onMover={onMover}
            />
          ))
        ))}
    </section>
  );
}

function Tarefa({ tarefa, proxectoId, onCambiarEstado, onMover }) {
  return (
    <div className="tarefa">
      <span className="tarefa-texto">{tarefa.texto}</span>

      <div className="mover">
        <button
          aria-label={`Subir ${tarefa.texto}`}
          onClick={() => onMover(proxectoId, tarefa.id, -1)}
        >
          ↑
        </button>
        <button
          aria-label={`Bajar ${tarefa.texto}`}
          onClick={() => onMover(proxectoId, tarefa.id, 1)}
        >
          ↓
        </button>
      </div>

      <div className="botons-estado" aria-label={`Estado de ${tarefa.texto}`}>
        {estados.map((estado) => (
          <button
            key={estado.id}
            className={`estado-${estado.id}`}
            aria-label={`Marcar ${tarefa.texto} como ${estado.nome}`}
            aria-pressed={tarefa.estado === estado.id}
            onClick={() =>
              onCambiarEstado(proxectoId, tarefa.id, estado.id)
            }
          />
        ))}
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <nav aria-label="Navegación principal">
        <span aria-current="page">▱ Proyectos</span>
        <span>✉ Mensajes</span>
        <span>◷ Tiempo</span>
      </nav>
    </footer>
  );
}