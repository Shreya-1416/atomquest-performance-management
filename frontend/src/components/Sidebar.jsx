import { Link } from "react-router-dom";

function Sidebar() {

  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="w-64 min-h-screen bg-gray-900 text-white p-6 border-r border-gray-700">

      <h2 className="text-2xl font-bold mb-8 text-blue-400">
        Dashboard
      </h2>

      <div className="space-y-4">

        {user?.role === "employee" && (
          <>
            <Link
              to="/employee"
              className="block hover:text-blue-400"
            >
              Employee Dashboard
            </Link>

            <Link
              to="/create-goal"
              className="block hover:text-blue-400"
            >
              Create Goal
            </Link>

            <Link
              to="/my-goals"
              className="block hover:text-blue-400"
            >
              My Goals
            </Link>

            <Link
              to="/quarterly-checkin"
              className="block hover:text-blue-400"
            >
              Quarterly Check-in
            </Link>
          </>
        )}

        {user?.role === "manager" && (
          <>
            <Link
              to="/manager"
              className="block hover:text-blue-400"
            >
              Manager Dashboard
            </Link>

            <Link
              to="/manager-goals"
              className="block hover:text-blue-400"
            >
              Goal Approvals
            </Link>
          </>
        )}

        {user?.role === "admin" && (
          <>
            <Link
              to="/admin"
              className="block hover:text-blue-400"
            >
              Admin Dashboard
            </Link>

            <Link
              to="/admin-panel"
              className="block hover:text-blue-400"
            >
              Admin Panel
            </Link>
          </>
        )}

      </div>

    </div>
  );
}

export default Sidebar;