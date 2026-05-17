import { Link } from "react-router-dom";
import Layout from "../components/Layout";

function AdminDashboard() {

  const user = JSON.parse(localStorage.getItem("user"));

  return (

    <Layout>

      <div className="text-white">

        <h1 className="text-4xl font-bold mb-8">
          Admin Dashboard
        </h1>

        {/* ACTION BUTTONS */}

        <div className="flex flex-wrap gap-4 mb-10">

          <Link
            to="/admin-panel"
            className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl font-semibold transition-all duration-300"
          >
            Open Admin Panel
          </Link>

          <Link
            to="/analytics"
            className="bg-green-600 hover:bg-green-700 px-6 py-3 rounded-xl font-semibold transition-all duration-300"
          >
            View Analytics
          </Link>

        </div>

        {/* ADMIN STATS */}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">

          <div className="bg-gray-900 p-6 rounded-2xl border border-gray-700">

            <h2 className="text-3xl font-bold text-blue-400 mb-2">
              Admin
            </h2>

            <p className="text-gray-300">
              System Monitoring Active
            </p>

          </div>


          <div className="bg-gray-900 p-6 rounded-2xl border border-gray-700">

            <h2 className="text-3xl font-bold text-green-400 mb-2">
              Goals
            </h2>

            <p className="text-gray-300">
              Unlock Workflow Enabled
            </p>

          </div>


          <div className="bg-gray-900 p-6 rounded-2xl border border-gray-700">

            <h2 className="text-3xl font-bold text-yellow-400 mb-2">
              Reports
            </h2>

            <p className="text-gray-300">
              Analytics Dashboard Ready
            </p>

          </div>

        </div>

        {/* ADMIN PROFILE */}

        <div className="bg-gray-900 p-8 rounded-2xl border border-gray-700 max-w-2xl">

          <h2 className="text-2xl font-bold mb-6">
            Admin Profile
          </h2>

          <div className="space-y-4">

            <p>
              <span className="font-semibold text-blue-400">
                Name:
              </span>{" "}
              {user?.name}
            </p>

            <p>
              <span className="font-semibold text-blue-400">
                Email:
              </span>{" "}
              {user?.email}
            </p>

            <p>
              <span className="font-semibold text-blue-400">
                Role:
              </span>{" "}
              {user?.role}
            </p>

          </div>

        </div>

      </div>

    </Layout>

  );
}

export default AdminDashboard;