import { useState, useEffect } from 'react';
import { getAllTasks, deleteTask, updateTask } from '../services/taskService';
import TaskList from '../components/TaskList';

function Home() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    getAllTasks().then(res => setTasks(res.data));
  }, []);

  const handleDelete = (id) => {
    deleteTask(id).then(() => setTasks(tasks.filter(t => t.id !== id)));
  };

  const handleUpdate = (id, updatedTask) => {
    updateTask(id, updatedTask).then(res => {
      setTasks(tasks.map(t => t.id === id ? res.data : t));
    });
  };

  return (
    <div style={{ padding: '2rem' }}>
      <h1>Liste des Tâches</h1>
      <TaskList
        tasks={tasks}
        onDelete={handleDelete}
        onUpdate={handleUpdate}
      />
    </div>
  );
}

export default Home;