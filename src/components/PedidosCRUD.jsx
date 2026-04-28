import { useState, useEffect } from 'react';
import api from '../api';

const ESTADO_CONFIG = {
  PENDIENTE: { bg: '#fff7ed', color: '#9a3412', label: '⏳ Pendiente' },
  PAGADO: { bg: '#f0fdf4', color: '#166534', label: '✅ Pagado' },
  ENVIADO: { bg: '#eff6ff', color: '#1e40af', label: '🚚 Enviado' },
  ENTREGADO: { bg: '#f5f3ff', color: '#5b21b6', label: '📬 Entregado' },
};

export default function PedidosCRUD() {
  const [pedidos, setPedidos] = useState([]);
  const [usuarios, setUsuarios] = useState([]);
  const [form, setForm] = useState({ total: '', estado: '', usuario_id: '' });
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const fetchData = async () => {
    try {
      const [resPedidos, resUsuarios] = await Promise.all([
        api.get('/pedidos'), api.get('/usuarios')
      ]);
      setPedidos(resPedidos.data);
      setUsuarios(resUsuarios.data);
      setError('');
    } catch {
      setError('❌ Error al cargar datos. Verifica que el backend esté corriendo.');
    }
  };

  useEffect(() => { fetchData(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const usuarioSeleccionado = usuarios.find(u => u.id === parseInt(form.usuario_id));
      if (!usuarioSeleccionado) { setError('Debes seleccionar un usuario válido'); return; }
      const payload = { total: parseFloat(form.total), estado: form.estado, usuario: usuarioSeleccionado };
      if (editId) {
        await api.put(`/pedidos/${editId}`, payload);
        setSuccess('✅ Pedido actualizado correctamente');
      } else {
        await api.post('/pedidos', payload);
        setSuccess('✅ Pedido creado correctamente');
      }
      setForm({ total: '', estado: '', usuario_id: '' });
      setEditId(null);
      fetchData();
      setTimeout(() => setSuccess(''), 3000);
    } catch {
      setError('❌ Error al guardar el pedido.');
    }
  };

  const handleEdit = (ped) => {
    setForm({ total: ped.total, estado: ped.estado, usuario_id: ped.usuario ? ped.usuario.id : '' });
    setEditId(ped.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('¿Seguro que deseas eliminar este pedido?')) return;
    try {
      await api.delete(`/pedidos/${id}`);
      setSuccess('✅ Pedido eliminado');
      fetchData();
      setTimeout(() => setSuccess(''), 3000);
    } catch {
      setError('❌ Error al eliminar el pedido.');
    }
  };

  return (
    <div>
      <div className="page-header">
        <h1>🧾 Gestión de Pedidos</h1>
        <p>Administra los pedidos y su estado</p>
      </div>

      <div className="card" style={{ marginBottom: '24px' }}>
        <div className="section-header">
          <h2>{editId ? '✏️ Editar Pedido' : '➕ Nuevo Pedido'}</h2>
        </div>

        {error && <div className="alert alert-error">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label>Usuario</label>
              <select required value={form.usuario_id}
                onChange={e => setForm({ ...form, usuario_id: e.target.value })}>
                <option value="">-- Seleccionar Usuario --</option>
                {usuarios.map(u => (
                  <option key={u.id} value={u.id}>{u.nombre} ({u.email})</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Total ($)</label>
              <input required type="number" step="0.01" placeholder="0.00"
                value={form.total} onChange={e => setForm({ ...form, total: e.target.value })} />
            </div>
            <div className="form-group">
              <label>Estado</label>
              <select required value={form.estado}
                onChange={e => setForm({ ...form, estado: e.target.value })}>
                <option value="">-- Seleccionar Estado --</option>
                <option value="PENDIENTE">⏳ Pendiente</option>
                <option value="PAGADO">✅ Pagado</option>
                <option value="ENVIADO">🚚 Enviado</option>
                <option value="ENTREGADO">📬 Entregado</option>
              </select>
            </div>
          </div>
          <div className="form-actions">
            <button type="submit" className="btn btn-primary">
              {editId ? '💾 Actualizar' : '➕ Crear Pedido'}
            </button>
            {editId && (
              <button type="button" className="btn btn-secondary"
                onClick={() => { setEditId(null); setForm({ total: '', estado: '', usuario_id: '' }); }}>
                Cancelar
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="card">
        <div className="section-header">
          <h2>Lista de Pedidos</h2>
          <span className="count-badge">{pedidos.length} total</span>
        </div>

        {pedidos.length === 0 ? (
          <div className="empty-state">
            <div style={{ fontSize: '2rem' }}>🧾</div>
            <p>No hay pedidos registrados aún. ¡Crea el primero!</p>
          </div>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>ID</th><th>Fecha</th><th>Cliente</th><th>Total</th><th>Estado</th><th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {pedidos.map(p => {
                  const est = ESTADO_CONFIG[p.estado] || { bg: '#f1f5f9', color: '#475569', label: p.estado };
                  return (
                    <tr key={p.id}>
                      <td><span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>#{p.id}</span></td>
                      <td style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                        {p.fecha ? new Date(p.fecha).toLocaleDateString('es-CO') : '—'}
                      </td>
                      <td><strong>{p.usuario ? p.usuario.nombre : 'N/A'}</strong></td>
                      <td><strong style={{ color: 'var(--teal)' }}>${Number(p.total).toLocaleString()}</strong></td>
                      <td>
                        <span style={{
                          background: est.bg, color: est.color,
                          padding: '3px 10px', borderRadius: '100px', fontSize: '0.78rem', fontWeight: 600
                        }}>
                          {est.label}
                        </span>
                      </td>
                      <td>
                        <div className="actions">
                          <button className="btn btn-edit btn-sm" onClick={() => handleEdit(p)}>✏️ Editar</button>
                          <button className="btn btn-danger btn-sm" onClick={() => handleDelete(p.id)}>🗑️ Eliminar</button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}