import { useEffect, useState } from 'react';

export default function VoitureForm({ selectedVoiture, onSave, onCancel }) {
  const [name, setName] = useState('');
  const [model, setModel] = useState('');

  useEffect(() => {
    if (selectedVoiture) {
      setName(selectedVoiture.name || '');
      setModel(selectedVoiture.model || '');
    } else {
      setName('');
      setModel('');
    }
  }, [selectedVoiture]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !model.trim()) return;
    onSave({ name: name.trim(), model: model.trim() });
    if (!selectedVoiture) {
      setName('');
      setModel('');
    }
  };

  return (
    <form className="voiture-form" onSubmit={handleSubmit}>
      <h2>{selectedVoiture ? 'Edit Voiture' : 'Add Voiture'}</h2>
      <div className="form-group">
        <label htmlFor="name">Name</label>
        <input
          id="name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Toyota"
          required
        />
      </div>
      <div className="form-group">
        <label htmlFor="model">Model</label>
        <input
          id="model"
          type="text"
          value={model}
          onChange={(e) => setModel(e.target.value)}
          placeholder="e.g. Corolla"
          required
        />
      </div>
      <div className="form-actions">
        <button type="submit" className="btn-primary">
          {selectedVoiture ? 'Update' : 'Add'}
        </button>
        {selectedVoiture && (
          <button type="button" className="btn-secondary" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
