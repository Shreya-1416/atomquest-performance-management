import { useEffect, useState } from "react";
import axios from "axios";
import Layout from "../components/Layout";

function QuarterlyCheckin() {

  const user = JSON.parse(localStorage.getItem("user"));

  const [goals, setGoals] = useState([]);

  useEffect(() => {

    fetchGoals();

  }, []);


  const fetchGoals = async () => {

    try {

      const response = await axios.get(
        `${import.meta.env.VITE_API_URL}/api/goals/employee/${user.id}`
      );

      setGoals(response.data);

    } catch (error) {

      console.log(error);

    }

  };


  const updateCheckin = async (goalId, goalData) => {

    try {

      await axios.put(
        `${import.meta.env.VITE_API_URL}/api/goals/checkin/${goalId}`,
        {
          actualAchievement: goalData.actualAchievement,
          status: goalData.status,
        }
      );

      alert("Check-in Updated");

      fetchGoals();

    } catch (error) {

      console.log(error);

      alert("Failed To Update Check-in");

    }

  };


  const handleChange = (
    index,
    field,
    value
  ) => {

    const updatedGoals = [...goals];

    updatedGoals[index][field] = value;

    setGoals(updatedGoals);

  };

  return (

    <Layout>

      <div className="text-white">

        <h1 className="text-4xl font-bold mb-8">
          Quarterly Check-in
        </h1>

        <div className="space-y-6">

          {goals.map((goal, index) => (

            <div
              key={goal._id}
              className="bg-gray-900 p-6 rounded-2xl border border-gray-700"
            >

              <div className="flex justify-between items-center mb-4">

                <h2 className="text-2xl font-bold">
                  {goal.title}
                </h2>

                <span
                  className={`px-4 py-1 rounded-full text-sm font-semibold ${
                    goal.status === "Completed"
                      ? "bg-green-600"
                      : goal.status === "On Track"
                      ? "bg-yellow-500 text-black"
                      : "bg-red-600"
                  }`}
                >
                  {goal.status}
                </span>

              </div>

              <div className="space-y-2 mb-6">

                <p>
                  <span className="font-semibold">
                    Target:
                  </span>{" "}
                  {goal.target}
                </p>

                <p>
                  <span className="font-semibold">
                    Weightage:
                  </span>{" "}
                  {goal.weightage}%
                </p>

                <p>
                  <span className="font-semibold">
                    Approval:
                  </span>{" "}
                  {goal.approved
                    ? "Approved"
                    : "Pending"}
                </p>

                <p>
                  <span className="font-semibold">
                    Manager Comment:
                  </span>{" "}
                  {goal.managerComment || "No Comments"}
                </p>

              </div>

              {/* ACHIEVEMENT INPUT */}

              <div className="mb-4">

                <label className="block mb-2 font-semibold">
                  Actual Achievement
                </label>

                <input
                  disabled={goal.locked}
                  type="text"
                  placeholder="Enter actual achievement"
                  value={goal.actualAchievement}
                  onChange={(e) =>
                    handleChange(
                      index,
                      "actualAchievement",
                      e.target.value
                    )
                  }
                  className={`w-full p-3 rounded-lg border ${
                    goal.locked
                      ? "bg-gray-700 border-gray-600 cursor-not-allowed"
                      : "bg-gray-800 border-gray-600"
                  }`}
                />

              </div>

              {/* STATUS SELECT */}

              <div className="mb-6">

                <label className="block mb-2 font-semibold">
                  Goal Status
                </label>

                <select
                  disabled={goal.locked}
                  value={goal.status}
                  onChange={(e) =>
                    handleChange(
                      index,
                      "status",
                      e.target.value
                    )
                  }
                  className={`w-full p-3 rounded-lg border ${
                    goal.locked
                      ? "bg-gray-700 border-gray-600 cursor-not-allowed"
                      : "bg-gray-800 border-gray-600"
                  }`}
                >

                  <option value="Not Started">
                    Not Started
                  </option>

                  <option value="On Track">
                    On Track
                  </option>

                  <option value="Completed">
                    Completed
                  </option>

                </select>

              </div>

              {/* SAVE BUTTON */}

              <button
                disabled={goal.locked}
                onClick={() =>
                  updateCheckin(goal._id, goal)
                }
                className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                  goal.locked
                    ? "bg-gray-600 cursor-not-allowed"
                    : "bg-blue-600 hover:bg-blue-700"
                }`}
              >
                Save Check-in
              </button>

              {/* LOCK MESSAGE */}

              {goal.locked && (

                <p className="text-red-400 mt-4 font-semibold">
                  Goal Locked By Manager Approval
                </p>

              )}

            </div>

          ))}

        </div>

      </div>

    </Layout>

  );
}

export default QuarterlyCheckin;