import { NavLink } from 'react-router-dom';

export default function Sidebar() {
    return (
        <aside className="sidebar">
            <h1 className="sidebar-title">Admin Panel</h1>
            <nav className="sidebar-nav">
                <NavLink to="/" end className={({ isActive }) => isActive ? 'active' : ''}>
                    <span className="nav-icon">⚡</span> Inicio
                </NavLink>
                <NavLink to="/usuarios" className={({ isActive }) => isActive ? 'active' : ''}>
                    <span className="nav-icon">👤</span> Usuarios
                </NavLink>
                <NavLink to="/productos" className={({ isActive }) => isActive ? 'active' : ''}>
                    <span className="nav-icon">🛍️</span> Productos
                </NavLink>
                <NavLink to="/pedidos" className={({ isActive }) => isActive ? 'active' : ''}>
                    <span className="nav-icon">🎯</span> Pedidos
                </NavLink>
            </nav>

        </aside>
    );
}