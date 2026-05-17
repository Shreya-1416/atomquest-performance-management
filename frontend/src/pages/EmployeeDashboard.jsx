import { Link } from "react-router-dom";
import Layout from "../components/Layout";

function EmployeeDashboard() {

  const user = JSON.parse(localStorage.getItem("user"));

  return (

    <Layout>

      <div className="text-white">

        <h1 className="text-4xl font-bold mb-8">
          Employee Dashboard
        </h1>

        {/* ACTION BUTTONS */}

        <div className="flex flex-wrap gap-4 mb-10">

          <Link
            to="/create-goal"
            className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl font-semibold transition-all duration-300"
          >
            Create Goal
          </Link>

          <Link
            to="/my-goals"
            className="bg-green-600 hover:bg-green-700 px-6 py-3 rounded-xl font-semibold transition-all duration-300"
          >
            View My Goals
          </Link>

          <Link
            to="/quarterly-checkin"
            className="bg-purple-600 hover:bg-purple-700 px-6 py-3 rounded-xl font-semibold transition-all duration-300"
          >
            Quarterly Check-in
          </Link>

        </div>

        {/* STATS CARDS */}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">

          <div className="bg-gray-900 p-6 rounded-2xl border border-gray-700">

            <h2 className="text-3xl font-bold text-blue-400 mb-2">
              8
            </h2>

            <p className="text-gray-300">
              Total Goals Allowed
            </p>

          </div>


          <div className="bg-gray-900 p-6 rounded-2xl border border-gray-700">

            <h2 className="text-3xl font-bold text-green-400 mb-2">
              Quarterly
            </h2>

            <p className="text-gray-300">
              Check-in System Active
            </p>

          </div>


          <div className="bg-gray-900 p-6 rounded-2xl border border-gray-700">

            <h2 className="text-3xl font-bold text-yellow-400 mb-2">
              100%
            </h2>

            <p className="text-gray-300">
              Weightage Validation Enabled
            </p>

          </div>

        </div>

        {/* USER PROFILE */}

        <div className="bg-gray-900 p-8 rounded-2xl border border-gray-700 max-w-2xl">

          <h2 className="text-2xl font-bold mb-6">
            Employee Profile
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

export default EmployeeDashboard;