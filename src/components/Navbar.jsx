import { NavLink } from "react-router-dom";

export default function Navbar() {
  const linkClass = ({ isActive }) =>
    isActive ? "text-white bg-blue-700 px-3 py-2 rounded" : "text-white px-3 py-2";

  return (
    <nav className="bg-blue-600 text-white p-4 flex gap-4">
      <NavLink to="/" className={linkClass}>Dashboard</NavLink>
      <NavLink to="/employees" className={linkClass}>Employees</NavLink>
      <NavLink to="/attendance" className={linkClass}>Attendance</NavLink>
    </nav>
  );
}
