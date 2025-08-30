import React, { useRef, useState, useEffect } from "react";
import html2pdf from "html2pdf.js";
import { ToastContainer, toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import "../styles/tablestaff.css";

interface TimetableRecord {
  SubjectId: string;
  SubjectCode: string;
  Year: string;
  Section: string;
  Day: string;
  Hour: number;
  Department: string;
}

const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];
const periods = [1, 2, 3, 4, 5, 6, 7];

const StaffTable: React.FC = () => {
  const tableRef = useRef<HTMLDivElement>(null);
  const [staffIdInput, setStaffIdInput] = useState("");
  const [staffData, setStaffData] = useState<TimetableRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [staffId, setStaffId] = useState("");
  const [staffName, setStaffName] = useState("");
  const [staffList, setStaffList] = useState<{ staffId: string; staffName: string }[]>([]);
  const [department, setDepartment] = useState("");
  const [allDepartments, setAllDepartments] = useState<string[]>([]);

  useEffect(() => {
    const loggedUser = localStorage.getItem("loggedUser") || "";
    setDepartment(loggedUser);
    if (loggedUser.toLowerCase() === "admin") {
      fetch("https://localhost:7244/api/Login/departments")
        .then((res) => res.json())
        .then((data) => setAllDepartments(data))
        .catch(() => toast.error("Error loading departments"));
    } else {
      fetchStaffList(loggedUser);
    }
  }, []);

  const fetchStaffList = async (dept: string) => {
    try {
      const res = await fetch(
        `https://localhost:7244/api/StaffSubject/staff?departmentId=${encodeURIComponent(dept)}`
      );
      if (!res.ok) {
        throw new Error("Failed to fetch staff list");
      }
      const data = await res.json();
      setStaffList(data);
    } catch (error) {
      console.error("Error fetching staff list:", error);
      toast.error("Failed to load staff list");
      setStaffList([]);
    }
  };

  const handleDepartmentChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedDept = e.target.value;
    setDepartment(selectedDept);
    setStaffList([]);
    setStaffIdInput("");
    fetchStaffList(selectedDept);
  };

  const handleExportPDF = () => {
    if (!tableRef.current) return;
    html2pdf()
      .set({
        filename: "staff-timetable.pdf",
        image: { type: "jpeg", quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { unit: "in", format: "a4", orientation: "portrait" },
      })
      .from(tableRef.current)
      .save();
    toast.success("📄 Timetable exported as PDF");
  };

  const handleFetchStaffTimetable = async () => {
    if (!staffIdInput.trim()) {
      toast.warn("⚠️ Please select a staff member");
      return;
    }

    setLoading(true);
    setStaffData([]);
    setStaffId("");
    setStaffName("");

    try {
      const resp = await fetch(
        `https://localhost:7244/api/CrossDepartmentAssignments/getStaffTimetableById?staffId=${encodeURIComponent(
          staffIdInput.trim()
        )}`
      );

      if (!resp.ok) {
        const errorData = await resp.json();
        throw new Error(errorData?.message || "Failed to fetch timetable");
      }

      const data = await resp.json();

      if (!data || !Array.isArray(data.records)) {
        throw new Error("Invalid data format received");
      }

      const mapped = data.records.map((r: any) => ({
        SubjectId: r.subjectId || r.SubjectId || "N/A",
        SubjectCode: r.subjectCode || r.SubjectCode || "",
        Year: r.year || "",
        Section: r.section || "",
        Day: r.day || "",
        Hour: Number(r.hour) || 0,
        Department: r.department || "",
      }));

      setStaffId(data.staffId);
      setStaffName(data.staffName);
      setStaffData(mapped);
      toast.success("✅ Timetable loaded successfully");
    } catch (e: any) {
      console.error("Error fetching timetable:", e);
      toast.error(`❌ ${e.message || "Failed to load timetable"}`);
    } finally {
      setLoading(false);
    }
  };

  const buildSlotMap = () => {
    const map: Record<string, Record<number, string>> = {};

    for (const r of staffData) {
      if (!r.Day || typeof r.Day !== "string" || typeof r.Hour !== "number") continue;
      const day = r.Day.charAt(0).toUpperCase() + r.Day.slice(1).toLowerCase();
      if (!map[day]) map[day] = {};
      const display = r.SubjectCode
        ? `${r.SubjectCode} (${r.Department}, ${r.Year}-${r.Section})`
        : `${r.SubjectId} (${r.Department}, ${r.Year}-${r.Section})`;
      map[day][r.Hour] = display;
    }
    return map;
  };

  const slotMap = buildSlotMap();

  return (
    <div className="staff-table-container">
      <ToastContainer position="top-right" autoClose={3000} hideProgressBar />

      <div className="staff-controls">
        {localStorage.getItem("loggedUser")?.toLowerCase() === "admin" && (
          <select value={department} onChange={handleDepartmentChange}>
            <option value="">Select Department</option>
            {allDepartments.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>
        )}

        <select value={staffIdInput} onChange={(e) => setStaffIdInput(e.target.value)}>
          <option value="">Select Staff</option>
          {staffList.map((s) => (
            <option key={s.staffId} value={s.staffId}>
              {s.staffName} ({s.staffId})
            </option>
          ))}
        </select>

        <button onClick={handleFetchStaffTimetable} disabled={loading || !staffIdInput}>
          {loading ? "⌛ Loading..." : "📥 View Staff Timetable"}
        </button>
      </div>

      {staffData.length > 0 && (
        <div className="staff-name-heading">
          <h3>
            👨‍🏫 Staff Name: <span style={{ color: "#2a6" }}>{staffName}</span>
          </h3>
        </div>
      )}

      {staffData.length > 0 && (
        <div ref={tableRef}>
          <table className="staff-timetable">
            <thead>
              <tr>
                <th>Day</th>
                {periods.map((p) => (
                  <th key={p}>Period {p}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {days.map((day) => (
                <tr key={day}>
                  <td className="staff-day-header">{day}</td>
                  {periods.map((hour) => (
                    <td key={hour}>{slotMap[day]?.[hour] || "---"}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {staffData.length > 0 && (
        <div className="staff-button-group">
          <button className="staff-export-btn" onClick={handleExportPDF}>
            📤 Export to PDF
          </button>
        </div>
      )}
    </div>
  );
};

export default StaffTable;
