const API_BASE_URL = 'https://localhost:7268/api/Voiture';

export async function getVoitures() {
  const response = await fetch(`${API_BASE_URL}/GetVoitures`);
  if (!response.ok) {
    throw new Error('Failed to fetch voitures');
  }
  return response.json();
}

export async function getVoitureById(id) {
  const response = await fetch(`${API_BASE_URL}/GetVoituresById/${id}`);
  if (!response.ok) {
    throw new Error(`Failed to fetch voiture ${id}`);
  }
  return response.json();
}

export async function addVoiture(voiture) {
  const response = await fetch(`${API_BASE_URL}/AddVoiture`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(voiture),
  });
  if (!response.ok) {
    throw new Error('Failed to add voiture');
  }
  return response.json();
}

export async function updateVoiture(id, voiture) {
  const response = await fetch(`${API_BASE_URL}/UpdateVoiture/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(voiture),
  });
  if (!response.ok) {
    throw new Error(`Failed to update voiture ${id}`);
  }
  return response.json();
}

export async function deleteVoiture(id) {
  const response = await fetch(`${API_BASE_URL}/DeleteVoiture/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) {
    throw new Error(`Failed to delete voiture ${id}`);
  }
}
