export default function ListaProductos({ products, textoBusca }) {
  if (products.length === 0) {
    return <p>Non se atoparon resultados para: {textoBusca}</p>;
  }

  return (
    <ul>
      {products.map((produto) => (
        <li key={produto}>{produto}</li>
      ))}
    </ul>
  );
}