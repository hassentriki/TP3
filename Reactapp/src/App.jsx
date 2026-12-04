import { useEffect, useState } from 'react';
import {
  getVoitures,
  addVoiture,
  updateVoiture,
  deleteVoiture,
} from './services/voitureService';
import VoitureForm from './components/VoitureForm';
import VoitureList from './components/VoitureList';

export default function App() {
  const [voitures, setVoitures] = useState([]);
  const [selectedVoiture, setSelectedVoiture] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const loadVoitures = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await getVoitures();
      setVoitures(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadVoitures();
  }, []);

  const handleSave = async (voitureData) => {
    try {
      setError('');
      if (selectedVoiture) {
        await updateVoiture(selectedVoiture.id, voitureData);
        setSelectedVoiture(null);
      } else {
        await addVoiture(voitureData);
      }
      await loadVoitures();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    try {
      setError('');
      await deleteVoiture(id);
      if (selectedVoiture && selectedVoiture.id === id) {
        setSelectedVoiture(null);
      }
      await loadVoitures();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="container">
      <h1>Voiture Management</h1>
      {error && <div className="error-banner">{error}</div>}
      <VoitureForm
        selectedVoiture={selectedVoiture}
        onSave={handleSave}
        onCancel={() => setSelectedVoiture(null)}
      />
      {loading ? (
        <p>Loading...</p>
      ) : (
        <VoitureList
          voitures={voitures}
          onEdit={setSelectedVoiture}
          onDelete={handleDelete}
        />
      )}
    </div>
  );
}
