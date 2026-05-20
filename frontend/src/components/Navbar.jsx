import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav style={{ background: '#2563eb', padding: '1rem' }}>
      <Link to="/" style={{ color: 'white', marginRight: '1rem' }}> Accueil</Link>
      <Link to="/ajouter" style={{ color: 'white' }}> Ajouter une tâche</Link>
    </nav>
  );
}

export default Navbar;