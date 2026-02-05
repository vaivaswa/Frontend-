import { useEffect, useState } from "react";
import api from "../api/Api"; 

export default function Employees() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ empId: "", full_name: "", email: "", department: "" });
  const [error, setError] = useState("");
  const [editId, setEditId] = useState(null); 

  // Fetch employees
  const fetchEmployees = async () => {
    try {
      setLoading(true);
      const response = await api.get("/employees/"); // backend endpoint
      setEmployees(response.data);
    } catch (err) {
      console.error("Error fetching employees:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchEmployees(); }, []);

  // Handle Add / Update employee
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        // Update employee
        await api.put(`/employees/${editId}/`, form);
        setEditId(null);
      } else {
        // Add new employee
        await api.post("/employees/", form);
      }
      setForm({ empId: "", full_name: "", email: "", department: "" });
      fetchEmployees();
    } catch (err) {
      setError(err.response?.data?.message || "Error adding/updating employee");
    }
  };

  // Delete employee
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this employee?")) return;
    try {
      await api.delete(`/employees/${id}/`);
      fetchEmployees();
    } catch (err) {
      alert("Error deleting employee");
    }
  };

  // Edit employee
  const handleEdit = (emp) => {
    setEditId(emp.id);
    setForm({
      empId: emp.empId || "",
      full_name: emp.full_name || "",
      email: emp.email || "",
      department: emp.department || "",
    });
  };

  return (
    <div className="p-4">
      <h1 className="text-3xl font-bold mb-4">Employees</h1>

      {/* Form */}
      <form onSubmit={handleSubmit} className="bg-white p-4 rounded shadow mb-6">
        {error && <p className="text-red-500 mb-2">{error}</p>}

        <div className="flex gap-4 mb-2">
          <input
            type="text"
            placeholder="Employee ID"
            value={form.empId}
            onChange={(e) => setForm({ ...form, empId: e.target.value })}
            required
            className="border p-2 flex-1"
            disabled={editId !== null} // cannot change ID while editing
          />
          <input
            type="text"
            placeholder="Full Name"
            value={form.full_name}
            onChange={(e) => setForm({ ...form, full_name: e.target.value })}
            required
            className="border p-2 flex-1"
          />
        </div>

        <div className="flex gap-4 mb-2">
          <input
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
            className="border p-2 flex-1"
          />
          <input
            type="text"
            placeholder="Department"
            value={form.department}
            onChange={(e) => setForm({ ...form, department: e.target.value })}
            required
            className="border p-2 flex-1"
          />
        </div>

        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
          {editId ? "Update" : "Add"} Employee
        </button>

        {editId && (
          <button
            type="button"
            onClick={() => { setEditId(null); setForm({ empId: "", full_name: "", email: "", department: "" }); }}
            className="ml-2 bg-gray-500 text-white px-4 py-2 rounded"
          >
            Cancel
          </button>
        )}
      </form>

      {/* Employee List */}
      {loading ? (
        <p>Loading...</p>
      ) : employees.length === 0 ? (
        <p>No employees yet</p>
      ) : (
        <table className="w-full bg-white rounded shadow">
          <thead className="bg-gray-200">
            <tr>
              <th className="p-2">ID</th>
              <th className="p-2">Name</th>
              <th className="p-2">Email</th>
              <th className="p-2">Department</th>
              <th className="p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((emp) => (
              <tr key={emp.id} className="border-t hover:bg-gray-100">
                <td className="p-2">{emp.empId}</td>
                <td className="p-2">{emp.full_name}</td>
                <td className="p-2">{emp.email}</td>
                <td className="p-2">{emp.department}</td>
                <td className="p-2 flex gap-2">
                  <button
                    onClick={() => handleEdit(emp)}
                    className="bg-yellow-500 text-white px-2 py-1 rounded"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(emp.id)}
                    className="bg-red-600 text-white px-2 py-1 rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
