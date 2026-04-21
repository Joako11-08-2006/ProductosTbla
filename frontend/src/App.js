import { useEffect, useState } from "react";
import "./App.css";

const API = "http://localhost:3000/api/productos";

function App() {
  const [productos, setProductos] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [categoria, setCategoria] = useState("");
  const [order, setOrder] = useState("");
  const [page, setPage] = useState(1);

  const obtenerProductos = async () => {
    let url = `${API}?page=${page}&limit=6`;

    if (busqueda) url += `&nombre=${busqueda}`;
    if (categoria) url += `&categoria=${categoria}`;
    if (order) url += `&order=${order}`;

    const res = await fetch(url);
    const data = await res.json();
    setProductos(data.data);
  };

  useEffect(() => {
    obtenerProductos();
  }, [busqueda, categoria, order, page]);

  return (
    <div className="container">
      <h1>🛒 Tienda Tech</h1>

      {/* FILTROS */}
      <div className="filtros">
        <input
          placeholder="Buscar producto..."
          onChange={(e) => setBusqueda(e.target.value)}
        />

        <select onChange={(e) => setCategoria(e.target.value)}>
          <option value="">Todas</option>
          <option value="1">Categoría 1</option>
          <option value="2">Categoría 2</option>
          <option value="3">Categoría 3</option>
          <option value="4">Categoría 4</option>
          <option value="5">Categoría 5</option>
        </select>

        <select onChange={(e) => setOrder(e.target.value)}>
          <option value="">Ordenar</option>
          <option value="asc">Precio ↑</option>
          <option value="desc">Precio ↓</option>
        </select>
      </div>

      {/* PRODUCTOS */}
      <div className="grid">
        {productos.map((p) => (
          <div className="card" key={p._id}>
            <h3>{p.nombre}</h3>
            <p>💰 S/ {p.precio}</p>
            <p>📦 Stock: {p.stock}</p>
            <p>🏷️ Cat: {p.categoria}</p>
          </div>
        ))}
      </div>

      {/* PAGINACIÓN */}
      <div className="paginacion">
        <button onClick={() => setPage(page - 1)} disabled={page === 1}>
          ⬅️
        </button>
        <span>Página {page}</span>
        <button onClick={() => setPage(page + 1)}>➡️</button>
      </div>
    </div>
  );
}

export default App;