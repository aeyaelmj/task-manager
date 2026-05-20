import { useState } from 'react';

function TaskItem({ task, onDelete, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState({
    titre: task.titre,
    description: task.description,
    statut: task.statut,
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    onUpdate(task.id, form);
    setIsEditing(false);
  };

  const statutColor = {
    'À faire': '#f59e0b',
    'En cours': '#3b82f6',
    'Terminé': '#10b981',
  };

  return (
    <div style={{
      border: '1px solid #e5e7eb',
      borderRadius: '8px',
      padding: '1rem',
      marginBottom: '1rem',
      borderLeft: `4px solid ${statutColor[task.statut] || '#ccc'}`
    }}>
      {isEditing ? (
        <div>
          <input name="titre" value={form.titre} onChange={handleChange}
            placeholder="Titre" style={{ display: 'block', marginBottom: '0.5rem', width: '100%' }} />
          <textarea name="description" value={form.description} onChange={handleChange}
            placeholder="Description" style={{ display: 'block', marginBottom: '0.5rem', width: '100%' }} />
          <select name="statut" value={form.statut} onChange={handleChange}
            style={{ display: 'block', marginBottom: '0.5rem' }}>
            <option>À faire</option>
            <option>En cours</option>
            <option>Terminé</option>
          </select>
          <button onClick={handleSave} style={{ marginRight: '0.5rem', background: '#10b981', color: 'white', padding: '0.3rem 0.8rem', border: 'none', borderRadius: '4px' }}>
             Enregistrer
          </button>
          <button onClick={() => setIsEditing(false)} style={{ background: '#6b7280', color: 'white', padding: '0.3rem 0.8rem', border: 'none', borderRadius: '4px' }}>
            Annuler
          </button>
        </div>
      ) : (
        <div>
          <h3 style={{ margin: 0 }}>{task.titre}</h3>
          <p style={{ color: '#6b7280' }}>{task.description || 'Pas de description'}</p>
          <span style={{
            background: statutColor[task.statut] || '#ccc',
            color: 'white', padding: '0.2rem 0.6rem',
            borderRadius: '999px', fontSize: '0.8rem'
          }}>
            {task.statut}
          </span>
          <div style={{ marginTop: '0.7rem' }}>
            <button onClick={() => setIsEditing(true)}
              style={{ marginRight: '0.5rem', background: '#3b82f6', color: 'white', padding: '0.3rem 0.8rem', border: 'none', borderRadius: '4px' }}>
               Modifier
            </button>
            <button onClick={() => onDelete(task.id)}
              style={{ background: '#ef4444', color: 'white', padding: '0.3rem 0.8rem', border: 'none', borderRadius: '4px' }}>
               Supprimer
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default TaskItem;