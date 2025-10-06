import React, { useEffect, useState } from 'react';
import * as TaskServices from '../services/TaskServices';
import './tasks.css';

const emptyTask = { Título: '', Descripción: '', Estado: false };

export default function TasksView() {
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState(emptyTask);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadTasks = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await TaskServices.getTasks();
      setTasks(Array.isArray(data) ? data : []);
    } catch (err) {
      setError('No se pudieron cargar las tareas.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      if (editingId) {
        await TaskServices.updateTask(editingId, {
          Tittle: form['Título'],
          Description: form['Descripción'],
          Status: !!form['Estado'],
        });
        setEditingId(null);
      } else {
        await TaskServices.createTask({
          Tittle: form['Título'],
          Description: form['Descripción'],
          Status: !!form['Estado'],
        });
      }
      setForm(emptyTask);
      await loadTasks();
    } catch (err) {
      setError('Error guardando la tarea.');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (task) => {
    setEditingId(task.id || task._id || null);
    setForm({
      Tittle:  task.Título ,
      Description: task.Descripción ,
      Status:  task.Estado ,
    });
  };

  const handleDelete = async (id) => {
    if (!confirm('¿Eliminar esta tarea?')) return;
    setLoading(true);
    setError(null);
    try {
      await TaskServices.deleteTask(id);
      await loadTasks();
    } catch (err) {
      setError('Error eliminando la tarea.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="tasks-view">
      <div className="tasks-inner">
        <div className="card">
          <h2>Tareas</h2>
          <form className="task-form" onSubmit={handleSubmit}>
            <div className="field">
              <label>Título</label>
              <input name="Título" value={form['Título']} onChange={handleChange} required />
            </div>
            <div className="field">
              <label>Descripción</label>
              <textarea name="Descripción" value={form['Descripción']} onChange={handleChange} />
            </div>
            <div className="field checkbox">
              <label>
                <input type="checkbox" name="Estado" checked={form['Estado']} onChange={handleChange} /> Estado
              </label>
            </div>
            <div className="actions">
              <button type="submit" disabled={loading}>{editingId ? 'Actualizar' : 'Crear'}</button>
              <button type="button" className="secondary" onClick={() => { setForm(emptyTask); setEditingId(null); }} disabled={loading}>Limpiar</button>
            </div>
            {error && <div className="error">{error}</div>}
          </form>
        </div>

        <div className="card tasks-list">
          {loading && <div className="loading">Cargando...</div>}
          {!loading && (
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Título</th>
                  <th>Descripción</th>
                  <th>Estado</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {tasks.length === 0 && (
                  <tr><td colSpan="5">No hay tareas</td></tr>
                )}
                {tasks.map((t) => (
                  <tr key={t.id ?? t._id ?? t.ID ?? Math.random()}>
                    <td data-label="ID">{t.id ?? t._id ?? t.ID}</td>
                    <td data-label="Título">{t.Tittle ?? t.Tittle}</td>
                    <td data-label="Descripción">{t.Description ?? t.Descripción}</td>
                    <td data-label="Estado">
                      <span className={`status-badge ${(t.Status ?? t.Estado) ? 'active' : 'inactive'}`}>
                        {(t.status ?? t.Estado) ? 'Activo' : 'Inactivo'}
                      </span>
                    </td>
                    <td data-label="Acciones">
                      <div className="actions">
                        <button className="edit-btn" onClick={() => handleEdit(t)}>Editar</button>
                        <button className="delete-btn" onClick={() => handleDelete(t.id ?? t._id ?? t.ID)}>Eliminar</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
