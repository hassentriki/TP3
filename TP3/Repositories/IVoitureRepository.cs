using TP3.Models;

namespace TP3.Repositories
{
    public interface IVoitureRepository
    {
        Task<List<Voiture>> GetAllAsync();
        Task<Voiture?> GetByIdAsync(int id);
        Task<Voiture> AddAsync(Voiture voiture);
        Task<Voiture?> UpdateAsync(int id, Voiture voiture);
        Task<bool> DeleteAsync(int id);
    }
}
