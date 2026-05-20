function TaskForm({ form, onChange, onSubmit, error, buttonLabel }) {
  return (
    <form onSubmit={onSubmit} style={{ maxWidth: '500px', margin: '0 auto' }}>
      {error && (
        <p style={{ color: 'red', textAlign: 'center', marginBottom: '1rem' }}>{error}</p>
      )}

      <div style={{ marginBottom: '1rem' }}>
        <label style={{ fontWeight: 'bold', display: 'block', marginBottom: '0.3rem' }}>
          Titre *
        </label>
        <input
          name="titre"
          value={form.titre}
          onChange={onChange}
          
          style={{
            width: '100%',
            padding: '0.6rem',
            borderRadius: '6px',
            border: '1px solid #ccc',
            fontSize: '1rem',
            boxSizing: 'border-box'
          }}
        />
      </div>

      <div style={{ marginBottom: '1rem' }}>
        <label style={{ fontWeight: 'bold', display: 'block', marginBottom: '0.3rem' }}>
          Description
        </label>
        <textarea
          name="description"
          value={form.description}
          onChange={onChange}
          rows={3}
          
          style={{
            width: '100%',
            padding: '0.6rem',
            borderRadius: '6px',
            border: '1px solid #ccc',
            fontSize: '1rem',
            boxSizing: 'border-box',
            resize: 'vertical'
          }}
        />
      </div>

      <div style={{ marginBottom: '1.5rem' }}>
        <label style={{ fontWeight: 'bold', display: 'block', marginBottom: '0.3rem' }}>
          Statut
        </label>
        <select
          name="statut"
          value={form.statut}
          onChange={onChange}
          style={{
            width: '100%',
            padding: '0.6rem',
            borderRadius: '6px',
            border: '1px solid #ccc',
            fontSize: '1rem',
            boxSizing: 'border-box'
          }}
        >
          <option>À faire</option>
          <option>En cours</option>
          <option>Terminé</option>
        </select>
      </div>

      <div style={{ textAlign: 'center' }}>
        <button
          type="submit"
          style={{
            background: '#2563eb',
            color: 'white',
            padding: '0.7rem 2rem',
            border: 'none',
            borderRadius: '6px',
            fontSize: '1rem',
            cursor: 'pointer'
          }}
        >
          {buttonLabel || 'Enregistrer'}
        </button>
      </div>
    </form>
  );
}

export default TaskForm;