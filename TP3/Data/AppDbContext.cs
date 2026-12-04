using Microsoft.EntityFrameworkCore;
using TP3.Models;

namespace TP3.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {
        }

        public DbSet<Voiture> Voitures { get; set; }
    }
}
