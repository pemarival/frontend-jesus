import { useState, useEffect } from "react";
import api from "../api";

export default function Home() {
  const [counts, setCounts] = useState({
    usuarios: 0,
    productos: 0,
    pedidos: 0,
  });

  useEffect(() => {
    const fetchCounts = async () => {
      try {
        const [u, p, pe] = await Promise.all([
          api.get("/usuarios"),
          api.get("/productos"),
          api.get("/pedidos"),
        ]);

        setCounts({
          usuarios: u.data.length,
          productos: p.data.length,
          pedidos: pe.data.length,
        });
      } catch (error) {
        console.error(error);
      }
    };

    fetchCounts();
  }, []);

  return (
    <div className="dashboard">

      <div className="cards">

        <div className="card users">
          <h3>Usuarios</h3>
          <p>{counts.usuarios}</p>
        </div>

        <div className="card products">
          <h3>Productos</h3>
          <p>{counts.productos}</p>
        </div>

        <div className="card orders">
          <h3>Pedidos</h3>
          <p>{counts.pedidos}</p>
        </div>

      </div>

    </div>
  );
}