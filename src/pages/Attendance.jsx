import React, { useEffect, useState } from "react";
import api from "../api/Api"; // axios instance

export default function Attendance() {
  const [employees, setEmployees] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [form, setForm] = useState({ empId: "", date: "", status: "Present" });
  const [error, setError] = useState("");

  // Fetch employees
  const fetchEmployees = async () => {
    try {
      const res = await api.get("/employees/");
      setEmployees(res.data);
    } catch (err) {
      console.error("Error fetching employees:", err);
    }
  };

  // Fetch attendance
  const fetchAttendance = async () => {
    try {
      const res = await api.get("/attendance/");
      setAttendance(res.data);
    } catch (err) {
      console.error("Error fetching attendance:", err);
    }
  };

  useEffect(() => {
    fetchEmployees();
    fetchAttendance();
  }, []);

  // Submit attendance
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/attendance/", form);
      setForm({ empId: "", date: "", status: "Present" });
      fetchAttendance();
    } catch (err) {
      setError(err.response?.data?.message || "Error submitting attendance");
    }
  };

  // Delete attendance
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure to delete this record?")) return;
    try {
      await api.delete(`/attendance/${id}/`);
      fetchAttendance();
    } catch (err) {
      alert("Error deleting attendance");
    }
  };


  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">Attendance</h1>

      {/* Mark Attendance Form */}
      <form onSubmit={handleSubmit} className="bg-white p-4 rounded shadow mb-6 flex gap-2 items-end">
        <select value={form.empId} onChange={e => setForm({...form, empId: e.target.value})} className="border p-2" required>
          <option value="">Select Employee</option>
          {employees.map(emp => <option key={emp.empId} value={emp.empId}>{emp.name}</option>)}
        </select>
        <input type="date" value={form.date} onChange={e => setForm({...form, date: e.target.value})} className="border p-2" required/>
        <select value={form.status} onChange={e => setForm({...form, status: e.target.value})} className="border p-2">
          <option value="Present">Present</option>
          <option value="Absent">Absent</option>
        </select>
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">Mark</button>
      </form>

      {/* Attendance List */}
      <table className="w-full bg-white rounded shadow">
        <thead className="bg-gray-200">
          <tr>
            <th className="p-2">Employee</th>
            <th className="p-2">Date</th>
            <th className="p-2">Status</th>
          </tr>
        </thead>
        <tbody>
          {attendance.map((att, idx) => (
            <tr key={idx} className="border-t hover:bg-gray-100">
              <td className="p-2">{att.empName}</td>
              <td className="p-2">{att.date}</td>
              <td className={`p-2 font-bold ${att.status === "Present" ? "text-green-600" : "text-red-600"}`}>{att.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
