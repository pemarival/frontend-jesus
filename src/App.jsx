import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Home from './components/Home';
import UsuariosCRUD from './components/UsuariosCRUD';
import ProductosCRUD from './components/ProductosCRUD';
import PedidosCRUD from './components/PedidosCRUD';

function App() {
  return (
    <Router>
      <div className="app-wrapper">
        <Sidebar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/usuarios" element={<UsuariosCRUD />} />
            <Route path="/productos" element={<ProductosCRUD />} />
            <Route path="/pedidos" element={<PedidosCRUD />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;