import { useEffect, useState } from "react";
import axios from "axios";
import Layout from "../components/Layout";

function AdminPanel() {

  const [users, setUsers] = useState([]);
  const [goals, setGoals] = useState([]);

  useEffect(() => {

    fetchUsers();
    fetchGoals();

  }, []);


  const fetchUsers = async () => {

    try {

      const response = await axios.get(
        `${import.meta.env.VITE_API_URL}/api/users`
      );

      setUsers(response.data);

    } catch (error) {

      console.log(error);

    }

  };


  const fetchGoals = async () => {

    try {

      const response = await axios.get(
        `${import.meta.env.VITE_API_URL}/api/goals`
      );

      setGoals(response.data);

    } catch (error) {

      console.log(error);

    }

  };


  const unlockGoal = async (goalId) => {

    try {

      await axios.put(
        `${import.meta.env.VITE_API_URL}/api/goals/unlock/${goalId}`
      );

      alert("Goal Unlocked Successfully");

      fetchGoals();

    } catch (error) {

      console.log(error);

      alert("Failed To Unlock Goal");

    }

  };

  return (

    <Layout>

      <div className="text-white">

        <h1 className="text-4xl font-bold mb-8">
          Admin Panel
        </h1>

        {/* STATS */}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">

          <div className="bg-gray-900 p-6 rounded-2xl border border-gray-700">

            <h2 className="text-3xl font-bold text-blue-400 mb-2">
              {users.length}
            </h2>

            <p className="text-gray-300">
              Total Users
            </p>

          </div>


          <div className="bg-gray-900 p-6 rounded-2xl border border-gray-700">

            <h2 className="text-3xl font-bold text-green-400 mb-2">
              {goals.length}
            </h2>

            <p className="text-gray-300">
              Total Goals
            </p>

          </div>


          <div className="bg-gray-900 p-6 rounded-2xl border border-gray-700">

            <h2 className="text-3xl font-bold text-yellow-400 mb-2">
              {
                goals.filter(
                  (goal) => goal.approved
                ).length
              }
            </h2>

            <p className="text-gray-300">
              Approved Goals
            </p>

          </div>

        </div>

        {/* USERS SECTION */}

        <div className="mb-12">

          <h2 className="text-3xl font-bold mb-6">
            All Users
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {users.map((user) => (

              <div
                key={user._id}
                className="bg-gray-900 p-6 rounded-2xl border border-gray-700"
              >

                <div className="space-y-3">

                  <p>
                    <span className="font-semibold text-blue-400">
                      Name:
                    </span>{" "}
                    {user.name}
                  </p>

                  <p>
                    <span className="font-semibold text-blue-400">
                      Email:
                    </span>{" "}
                    {user.email}
                  </p>

                  <p>
                    <span className="font-semibold text-blue-400">
                      Role:
                    </span>{" "}
                    {user.role}
                  </p>

                </div>

              </div>

            ))}

          </div>

        </div>

        {/* GOAL MONITORING */}

        <div>

          <h2 className="text-3xl font-bold mb-6">
            Goal Monitoring
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {goals.map((goal) => (

              <div
                key={goal._id}
                className="bg-gray-900 p-6 rounded-2xl border border-gray-700"
              >

                <div className="space-y-3 mb-5">

                  <p>
                    <span className="font-semibold text-blue-400">
                      Goal:
                    </span>{" "}
                    {goal.title}
                  </p>

                  <p>
                    <span className="font-semibold text-blue-400">
                      Status:
                    </span>{" "}
                    {goal.status}
                  </p>

                  <p>
                    <span className="font-semibold text-blue-400">
                      Approval:
                    </span>{" "}
                    {goal.approved
                      ? "Approved"
                      : "Pending"}
                  </p>

                  <p>
                    <span className="font-semibold text-blue-400">
                      Locked:
                    </span>{" "}
                    {goal.locked
                      ? "Yes"
                      : "No"}
                  </p>

                </div>

                {goal.approved && (

                  <button
                    onClick={() =>
                      unlockGoal(goal._id)
                    }
                    className="bg-red-600 hover:bg-red-700 px-5 py-3 rounded-lg font-semibold transition-all duration-300"
                  >
                    Unlock Goal
                  </button>

                )}

              </div>

            ))}

          </div>

        </div>

      </div>

    </Layout>

  );
}

export default AdminPanel;