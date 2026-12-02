import { useState } from 'react';
import { products } from './Productos';
import BarraBusca from './BarraBusca';
import ListaProductos from './ListaProductos';

export default function App() {
  const [textoBusca, setTextoBusca] = useState('');
  console.log(products.lenght)
  const produtosFiltrados = products.filter((produto) => produto.toLowerCase().includes(textoBusca.toLowerCase()) 
  | produto.details.specifications.color.toLowerCase().includes()
  | produto.details.specifications.connection.toLowerCase().includes);

  return (
    <div>
      <h1>Buscador de produtos</h1>
      <BarraBusca textoBusca={textoBusca} onCambioBusca={setTextoBusca} />
      <ListaProductos produtos={produtosFiltrados} textoBusca={textoBusca} />
    </div>
  );
}