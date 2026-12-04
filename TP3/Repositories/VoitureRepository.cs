using Microsoft.EntityFrameworkCore;
using TP3.Data;
using TP3.Models;

namespace TP3.Repositories
{
    public class VoitureRepository : IVoitureRepository
    {
        private readonly AppDbContext _context;

        public VoitureRepository(AppDbContext context)
        {
            _context = context;
        }

        public async Task<List<Voiture>> GetAllAsync()
        {
            return await _context.Voitures.ToListAsync();
        }

        public async Task<Voiture?> GetByIdAsync(int id)
        {
            return await _context.Voitures.FindAsync(id);
        }

        public async Task<Voiture> AddAsync(Voiture voiture)
        {
            voiture.Id = 0;
            _context.Voitures.Add(voiture);
            await _context.SaveChangesAsync();
            return voiture;
        }

        public async Task<Voiture?> UpdateAsync(int id, Voiture voiture)
        {
            var existingVoiture = await _context.Voitures.FindAsync(id);
            if (existingVoiture == null)
            {
                return null;
            }

            existingVoiture.Name = voiture.Name;
            existingVoiture.Model = voiture.Model;

            await _context.SaveChangesAsync();
            return existingVoiture;
        }

        public async Task<bool> DeleteAsync(int id)
        {
            var voiture = await _context.Voitures.FindAsync(id);
            if (voiture == null)
            {
                return false;
            }

            _context.Voitures.Remove(voiture);
            await _context.SaveChangesAsync();
            return true;
        }
    }
}
