import { useState, useEffect } from 'react';
import api from '../api';

export default function ProductosCRUD() {
  const [productos, setProductos] = useState([]);
  const [form, setForm] = useState({ nombre: '', descripcion: '', precio: '', stock: '' });
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const fetchProductos = async () => {
    try {
      const res = await api.get('/productos');
      setProductos(res.data);
      setError('');
    } catch {
      setError('❌ Error al cargar productos. Verifica que el backend esté corriendo.');
    }
  };

  useEffect(() => { fetchProductos(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = { ...form, precio: parseFloat(form.precio), stock: parseInt(form.stock) };
      if (editId) {
        await api.put(`/productos/${editId}`, payload);
        setSuccess('✅ Producto actualizado correctamente');
      } else {
        await api.post('/productos', payload);
        setSuccess('✅ Producto creado correctamente');
      }
      setForm({ nombre: '', descripcion: '', precio: '', stock: '' });
      setEditId(null);
      fetchProductos();
      setTimeout(() => setSuccess(''), 3000);
    } catch {
      setError('❌ Error al guardar el producto.');
    }
  };

  const handleEdit = (prod) => {
    setForm({ nombre: prod.nombre, descripcion: prod.descripcion, precio: prod.precio, stock: prod.stock });
    setEditId(prod.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('¿Seguro que deseas eliminar este producto?')) return;
    try {
      await api.delete(`/productos/${id}`);
      setSuccess('✅ Producto eliminado');
      fetchProductos();
      setTimeout(() => setSuccess(''), 3000);
    } catch {
      setError('❌ Error al eliminar el producto.');
    }
  };

  return (
    <div>
      <div className="page-header">
        <h1>📦 Gestión de Productos</h1>
        <p>Administra el catálogo de productos</p>
      </div>

      <div className="card" style={{ marginBottom: '24px' }}>
        <div className="section-header">
          <h2>{editId ? '✏️ Editar Producto' : '➕ Nuevo Producto'}</h2>
        </div>

        {error && <div className="alert alert-error">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label>Nombre</label>
              <input required placeholder="Ej: Laptop Gaming" value={form.nombre}
                onChange={e => setForm({ ...form, nombre: e.target.value })} />
            </div>
            <div className="form-group">
              <label>Descripción</label>
              <input required placeholder="Descripción del producto" value={form.descripcion}
                onChange={e => setForm({ ...form, descripcion: e.target.value })} />
            </div>
            <div className="form-group">
              <label>Precio ($)</label>
              <input required type="number" step="0.01" placeholder="0.00" value={form.precio}
                onChange={e => setForm({ ...form, precio: e.target.value })} />
            </div>
            <div className="form-group">
              <label>Stock</label>
              <input required type="number" placeholder="0" value={form.stock}
                onChange={e => setForm({ ...form, stock: e.target.value })} />
            </div>
          </div>
          <div className="form-actions">
            <button type="submit" className="btn btn-primary">
              {editId ? '💾 Actualizar' : '➕ Crear Producto'}
            </button>
            {editId && (
              <button type="button" className="btn btn-secondary"
                onClick={() => { setEditId(null); setForm({ nombre: '', descripcion: '', precio: '', stock: '' }); }}>
                Cancelar
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="card">
        <div className="section-header">
          <h2>Catálogo de Productos</h2>
          <span className="count-badge">{productos.length} total</span>
        </div>

        {productos.length === 0 ? (
          <div className="empty-state">
            <div style={{ fontSize: '2rem' }}>📦</div>
            <p>No hay productos registrados aún. ¡Agrega el primero!</p>
          </div>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>ID</th><th>Nombre</th><th>Descripción</th><th>Precio</th><th>Stock</th><th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {productos.map(p => (
                  <tr key={p.id}>
                    <td><span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>#{p.id}</span></td>
                    <td><strong>{p.nombre}</strong></td>
                    <td style={{ color: 'var(--text-muted)' }}>{p.descripcion}</td>
                    <td><strong style={{ color: 'var(--teal)' }}>${Number(p.precio).toLocaleString()}</strong></td>
                    <td>
                      <span style={{
                        background: p.stock > 0 ? '#f0fdf4' : '#fef2f2',
                        color: p.stock > 0 ? '#166534' : '#991b1b',
                        padding: '2px 10px', borderRadius: '100px', fontSize: '0.78rem', fontWeight: 600
                      }}>
                        {p.stock} uds
                      </span>
                    </td>
                    <td>
                      <div className="actions">
                        <button className="btn btn-edit btn-sm" onClick={() => handleEdit(p)}>✏️ Editar</button>
                        <button className="btn btn-danger btn-sm" onClick={() => handleDelete(p.id)}>🗑️ Eliminar</button>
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