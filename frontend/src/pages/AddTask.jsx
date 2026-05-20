import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createTask } from '../services/taskService';
import TaskForm from '../components/TaskForm';

function AddTask() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ titre: '', description: '', statut: 'À faire' });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.titre.trim()) {
      setError('Le titre est obligatoire.');
      return;
    }
    createTask(form).then(() => navigate('/'));
  };

  return (
    <div style={{ padding: '2rem', maxWidth: '500px', margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <span style={{ fontSize: '3rem' }}></span>
        <h1 style={{ margin: '0.5rem 0 0 0', fontSize: '2rem' }}>Ajouter une Tâche</h1>
      </div>
      <TaskForm
        form={form}
        onChange={handleChange}
        onSubmit={handleSubmit}
        error={error}
        buttonLabel=" Créer la tâche"
      />
    </div>
  );
}

export default AddTask;