export default function VoitureList({ voitures, onEdit, onDelete }) {
  if (voitures.length === 0) {
    return <p className="empty-state">No voitures found.</p>;
  }

  return (
    <table className="voiture-table">
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Model</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {voitures.map((voiture) => (
          <tr key={voiture.id}>
            <td>{voiture.id}</td>
            <td>{voiture.name}</td>
            <td>{voiture.model}</td>
            <td className="actions-cell">
              <button className="btn-edit" onClick={() => onEdit(voiture)}>
                Edit
              </button>
              <button className="btn-delete" onClick={() => onDelete(voiture.id)}>
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
