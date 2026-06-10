using Microsoft.EntityFrameworkCore;
using VideoAutomation.Api.Domain.Entities;

namespace VideoAutomation.Api.Infrastructure.Data;

public class ApplicationDbContext(DbContextOptions<ApplicationDbContext> options) : DbContext(options)
{
    public DbSet<VideoClip> VideoClips => Set<VideoClip>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.Entity<VideoClip>(entity =>
        {
            entity.Property(e => e.ViewCount).HasDefaultValue(0);
            entity.Property(e => e.Status)
                  .HasConversion<string>()
                  .HasMaxLength(32);

            entity.Property(e => e.CreatedAtUtc)
                  .HasDefaultValueSql("NOW() AT TIME ZONE 'UTC'");
        });
    }
}
