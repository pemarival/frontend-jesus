import { useState, useEffect } from 'react';
import api from '../api';

export default function UsuariosCRUD() {
  const [usuarios, setUsuarios] = useState([]);
  const [form, setForm] = useState({ nombre: '', email: '', password: '' });
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const fetchUsuarios = async () => {
    try {
      const res = await api.get('/usuarios');
      setUsuarios(res.data);
      setError('');
    } catch {
      setError('❌ Error al cargar usuarios. Verifica que el backend esté corriendo.');
    }
  };

  useEffect(() => { fetchUsuarios(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await api.put(`/usuarios/${editId}`, form);
        setSuccess('✅ Usuario actualizado correctamente');
      } else {
        await api.post('/usuarios', form);
        setSuccess('✅ Usuario creado correctamente');
      }
      setForm({ nombre: '', email: '', password: '' });
      setEditId(null);
      fetchUsuarios();
      setTimeout(() => setSuccess(''), 3000);
    } catch {
      setError('❌ Error al guardar el usuario.');
    }
  };

  const handleEdit = (user) => {
    setForm({ nombre: user.nombre, email: user.email, password: user.password });
    setEditId(user.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('¿Seguro que deseas eliminar este usuario?')) return;
    try {
      await api.delete(`/usuarios/${id}`);
      setSuccess('✅ Usuario eliminado');
      fetchUsuarios();
      setTimeout(() => setSuccess(''), 3000);
    } catch {
      setError('❌ Error al eliminar el usuario.');
    }
  };

  return (
    <div>
      <div className="page-header">
        <h1>👥 Gestión de Usuarios</h1>
        <p>Crea, edita y elimina usuarios del sistema</p>
      </div>

      {/* Form Card */}
      <div className="card" style={{ marginBottom: '24px' }}>
        <div className="section-header">
          <h2>{editId ? '✏️ Editar Usuario' : '➕ Nuevo Usuario'}</h2>
        </div>

        {error && <div className="alert alert-error">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label>Nombre</label>
              <input
                required
                placeholder="Ej: Juan Pérez"
                value={form.nombre}
                onChange={e => setForm({ ...form, nombre: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input
                required
                type="email"
                placeholder="correo@email.com"
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Contraseña</label>
              <input
                required
                type="password"
                placeholder="••••••••"
                value={form.password}
                onChange={e => setForm({ ...form, password: e.target.value })}
              />
            </div>
          </div>
          <div className="form-actions">
            <button type="submit" className="btn btn-primary">
              {editId ? '💾 Actualizar' : '➕ Crear Usuario'}
            </button>
            {editId && (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => { setEditId(null); setForm({ nombre: '', email: '', password: '' }); }}
              >
                Cancelar
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Table Card */}
      <div className="card">
        <div className="section-header">
          <h2>Lista de Usuarios</h2>
          <span className="count-badge">{usuarios.length} total</span>
        </div>

        {usuarios.length === 0 ? (
          <div className="empty-state">
            <div style={{ fontSize: '2rem' }}>👥</div>
            <p>No hay usuarios registrados aún. ¡Crea el primero!</p>
          </div>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Nombre</th>
                  <th>Email</th>
                  <th>Fecha Registro</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {usuarios.map(u => (
                  <tr key={u.id}>
                    <td><span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>#{u.id}</span></td>
                    <td><strong>{u.nombre}</strong></td>
                    <td>{u.email}</td>
                    <td style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                      {u.fechaCreacion ? new Date(u.fechaCreacion).toLocaleDateString('es-CO') : '—'}
                    </td>
                    <td>
                      <div className="actions">
                        <button className="btn btn-edit btn-sm" onClick={() => handleEdit(u)}>✏️ Editar</button>
                        <button className="btn btn-danger btn-sm" onClick={() => handleDelete(u.id)}>🗑️ Eliminar</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}