using Microsoft.EntityFrameworkCore;
using TimetableGenerator;

namespace Timetablegenerator.Connection
{
  
        public class AppDbContext : DbContext
        {
            public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }
            public DbSet<Admin> Admins { get; set; }
            public DbSet<Login> Logins { get; set; }
            public DbSet<SubjectData> SubjectDatas { get; set; }
            public DbSet<StaffData> StaffDatas { get; set; }
            public DbSet<LabData> LabDatas { get; set; }
            public DbSet<PendingTimetableData> PendingTimetableDatas { get; set; }
            public DbSet<ClassTimetable> ClassTimetables { get; set; }
            public DbSet<LabTimetable> LabTimetables { get; set; }
            public DbSet<LibraryTimetable> LibraryTimetables { get; set; }
            protected override void OnModelCreating(ModelBuilder modelBuilder)
            {
                base.OnModelCreating(modelBuilder);

                // Configure primary keys where appropriate (based on your existing [Key] attributes)
                modelBuilder.Entity<Admin>()
                    .HasKey(a => a.DepartmentId);

                modelBuilder.Entity<Login>()
                    .HasKey(l => l.Username);

                modelBuilder.Entity<SubjectData>()
                    .HasKey(s => s.SubjectCode);

                modelBuilder.Entity<StaffData>()
                    .HasKey(s => s.StaffId);

                modelBuilder.Entity<LabData>()
                    .HasKey(l => l.LabId);

                modelBuilder.Entity<PendingTimetableData>()
                    .HasKey(p => p.Id);

                modelBuilder.Entity<ClassTimetable>()
                    .HasKey(c => c.Id);

                modelBuilder.Entity<LabTimetable>()
                    .HasKey(l => l.Id);

                modelBuilder.Entity<LibraryTimetable>()
                    .HasKey(l => l.Id);

                // Configure relationships
                modelBuilder.Entity<Admin>()
                    .HasOne(a => a.Login)
                    .WithOne(l => l.Admin)
                    .HasForeignKey<Login>(l => l.Username)
                    .OnDelete(DeleteBehavior.Cascade);

                // Additional relationships based on your navigation properties can be configured here

                // For any entities intended as keyless (read-only), uncomment below and configure accordingly
                // modelBuilder.Entity<YourKeylessEntity>().HasNoKey();
            }

        }
    }

