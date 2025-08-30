using Microsoft.EntityFrameworkCore.Migrations;
using Npgsql.EntityFrameworkCore.PostgreSQL.Metadata;

#nullable disable

namespace Timetablegenerator.Migrations
{
    /// <inheritdoc />
    public partial class InitialCreateKeyless : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "Admins",
                columns: table => new
                {
                    department_id = table.Column<string>(type: "character varying(20)", maxLength: 20, nullable: false),
                    department_name = table.Column<string>(type: "character varying(100)", maxLength: 100, nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Admins", x => x.department_id);
                });

            migrationBuilder.CreateTable(
                name: "ClassTimetables",
                columns: table => new
                {
                    Id = table.Column<int>(type: "integer", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    department_id = table.Column<string>(type: "text", nullable: false),
                    Year = table.Column<string>(type: "text", nullable: false),
                    Semester = table.Column<string>(type: "text", nullable: false),
                    Section = table.Column<string>(type: "text", nullable: false),
                    Day = table.Column<string>(type: "text", nullable: false),
                    Hour = table.Column<int>(type: "integer", nullable: true),
                    SubjectShortform = table.Column<string>(type: "text", nullable: false),
                    subject_code = table.Column<string>(type: "text", nullable: false),
                    SubjectName = table.Column<string>(type: "text", nullable: false),
                    StaffName = table.Column<string>(type: "text", nullable: false),
                    staff_code = table.Column<string>(type: "text", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_ClassTimetables", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "LabTimetables",
                columns: table => new
                {
                    Id = table.Column<int>(type: "integer", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    lab_id = table.Column<string>(type: "text", nullable: false),
                    subject_code = table.Column<string>(type: "text", nullable: false),
                    SubjectName = table.Column<string>(type: "text", nullable: false),
                    StaffName = table.Column<string>(type: "text", nullable: false),
                    staff_code = table.Column<string>(type: "text", nullable: false),
                    Department = table.Column<string>(type: "text", nullable: false),
                    Year = table.Column<string>(type: "text", nullable: false),
                    Semester = table.Column<string>(type: "text", nullable: false),
                    Section = table.Column<string>(type: "text", nullable: false),
                    Day = table.Column<string>(type: "text", nullable: false),
                    Hour = table.Column<int>(type: "integer", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_LabTimetables", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "LibraryTimetables",
                columns: table => new
                {
                    Id = table.Column<int>(type: "integer", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    StaffName = table.Column<string>(type: "text", nullable: false),
                    Department = table.Column<string>(type: "text", nullable: false),
                    Year = table.Column<string>(type: "text", nullable: false),
                    Semester = table.Column<string>(type: "text", nullable: false),
                    Section = table.Column<string>(type: "text", nullable: false),
                    Day = table.Column<string>(type: "text", nullable: false),
                    Hour = table.Column<int>(type: "integer", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_LibraryTimetables", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "PendingTimetableDatas",
                columns: table => new
                {
                    Id = table.Column<int>(type: "integer", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    staff_id = table.Column<string>(type: "text", nullable: false),
                    subject_id = table.Column<string>(type: "text", nullable: false),
                    lab_id = table.Column<string>(type: "text", nullable: false),
                    Staffname = table.Column<string>(type: "text", nullable: false),
                    StaffDepartment = table.Column<string>(type: "text", nullable: false),
                    SubjectShrtForm = table.Column<string>(type: "text", nullable: false),
                    Credit = table.Column<int>(type: "integer", nullable: true),
                    Subtype = table.Column<string>(type: "text", nullable: false),
                    Department = table.Column<string>(type: "text", nullable: false),
                    Year = table.Column<string>(type: "text", nullable: false),
                    Sem = table.Column<string>(type: "text", nullable: false),
                    LabDepartment = table.Column<string>(type: "text", nullable: false),
                    Section = table.Column<string>(type: "text", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_PendingTimetableDatas", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "LabDatas",
                columns: table => new
                {
                    lab_id = table.Column<string>(type: "character varying(20)", maxLength: 20, nullable: false),
                    lab_name = table.Column<string>(type: "character varying(100)", maxLength: 100, nullable: false),
                    lab_capacity = table.Column<int>(type: "integer", nullable: true),
                    departmentid = table.Column<string>(type: "character varying(20)", maxLength: 20, nullable: false),
                    Block = table.Column<string>(type: "text", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_LabDatas", x => x.lab_id);
                    table.ForeignKey(
                        name: "FK_LabDatas_Admins_departmentid",
                        column: x => x.departmentid,
                        principalTable: "Admins",
                        principalColumn: "department_id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "Logins",
                columns: table => new
                {
                    username = table.Column<string>(type: "character varying(20)", maxLength: 20, nullable: false),
                    password = table.Column<string>(type: "character varying(100)", maxLength: 100, nullable: false),
                    role = table.Column<string>(type: "character varying(20)", maxLength: 20, nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Logins", x => x.username);
                    table.ForeignKey(
                        name: "FK_Logins_Admins_username",
                        column: x => x.username,
                        principalTable: "Admins",
                        principalColumn: "department_id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "StaffDatas",
                columns: table => new
                {
                    staffid = table.Column<string>(type: "character varying(20)", maxLength: 20, nullable: false),
                    staffname = table.Column<string>(type: "character varying(100)", maxLength: 100, nullable: false),
                    PrefSub1 = table.Column<string>(type: "character varying(20)", maxLength: 20, nullable: false),
                    PrefSub2 = table.Column<string>(type: "character varying(20)", maxLength: 20, nullable: false),
                    PrefSub3 = table.Column<string>(type: "character varying(20)", maxLength: 20, nullable: false),
                    departmentid = table.Column<string>(type: "character varying(20)", maxLength: 20, nullable: false),
                    Block = table.Column<string>(type: "text", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_StaffDatas", x => x.staffid);
                    table.ForeignKey(
                        name: "FK_StaffDatas_Admins_departmentid",
                        column: x => x.departmentid,
                        principalTable: "Admins",
                        principalColumn: "department_id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "SubjectDatas",
                columns: table => new
                {
                    subject_code = table.Column<string>(type: "character varying(20)", maxLength: 20, nullable: false),
                    subject_shortform = table.Column<string>(type: "character varying(20)", maxLength: 20, nullable: false),
                    subject_name = table.Column<string>(type: "character varying(100)", maxLength: 100, nullable: false),
                    Credit = table.Column<int>(type: "integer", nullable: true),
                    Year = table.Column<string>(type: "text", nullable: false),
                    Sem = table.Column<string>(type: "text", nullable: false),
                    subject_type = table.Column<string>(type: "character varying(20)", maxLength: 20, nullable: false),
                    department_id = table.Column<string>(type: "character varying(20)", maxLength: 20, nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_SubjectDatas", x => x.subject_code);
                    table.ForeignKey(
                        name: "FK_SubjectDatas_Admins_department_id",
                        column: x => x.department_id,
                        principalTable: "Admins",
                        principalColumn: "department_id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "IX_LabDatas_departmentid",
                table: "LabDatas",
                column: "departmentid");

            migrationBuilder.CreateIndex(
                name: "IX_StaffDatas_departmentid",
                table: "StaffDatas",
                column: "departmentid");

            migrationBuilder.CreateIndex(
                name: "IX_SubjectDatas_department_id",
                table: "SubjectDatas",
                column: "department_id");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "ClassTimetables");

            migrationBuilder.DropTable(
                name: "LabDatas");

            migrationBuilder.DropTable(
                name: "LabTimetables");

            migrationBuilder.DropTable(
                name: "LibraryTimetables");

            migrationBuilder.DropTable(
                name: "Logins");

            migrationBuilder.DropTable(
                name: "PendingTimetableDatas");

            migrationBuilder.DropTable(
                name: "StaffDatas");

            migrationBuilder.DropTable(
                name: "SubjectDatas");

            migrationBuilder.DropTable(
                name: "Admins");
        }
    }
}
