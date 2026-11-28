using Microsoft.EntityFrameworkCore;

namespace NorthwindTradersAPI.DAL
{
    public class NorthwindDbContext : DbContext
    {
        public NorthwindDbContext(
            DbContextOptions<NorthwindDbContext> options)
            : base(options)
        {
        }

        public DbSet<Product> Products { get; set; }
        internal async Task SaveChangesAsync()
        {
            throw new NotImplementedException();
        }
    }
}