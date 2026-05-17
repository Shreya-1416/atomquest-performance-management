import { useEffect, useState } from "react";
import axios from "axios";
import Layout from "../components/Layout";

function ManagerGoals() {

  const [goals, setGoals] = useState([]);
  const [comment, setComment] = useState("");

  useEffect(() => {

    fetchGoals();

  }, []);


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


  const approveGoal = async (goalId) => {

    try {

      // SAVE MANAGER COMMENT

      await axios.put(
        `${import.meta.env.VITE_API_URL}/api/goals/checkin/${goalId}`,
        {
          managerComment: comment,
        }
      );

      // APPROVE GOAL

      await axios.put(
        `${import.meta.env.VITE_API_URL}/api/goals/approve/${goalId}`
      );

      alert("Goal Approved Successfully");

      setComment("");

      fetchGoals();

    } catch (error) {

      console.log(error);

      alert("Failed To Approve Goal");

    }

  };

  return (

    <Layout>

      <div className="text-white">

        <h1 className="text-4xl font-bold mb-8">
          Manager Goal Approvals
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {goals.map((goal) => (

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
                    goal.approved
                      ? "bg-green-600"
                      : "bg-yellow-500 text-black"
                  }`}
                >
                  {goal.approved
                    ? "Approved"
                    : "Pending"}
                </span>

              </div>

              <p className="text-gray-400 mb-4">
                {goal.description}
              </p>

              <div className="space-y-3 mb-6">

                <p>
                  <span className="font-semibold text-blue-400">
                    Thrust Area:
                  </span>{" "}
                  {goal.thrustArea}
                </p>

                <p>
                  <span className="font-semibold text-blue-400">
                    Target:
                  </span>{" "}
                  {goal.target}
                </p>

                <p>
                  <span className="font-semibold text-blue-400">
                    Weightage:
                  </span>{" "}
                  {goal.weightage}%
                </p>

                <p>
                  <span className="font-semibold text-blue-400">
                    Status:
                  </span>{" "}
                  {goal.status}
                </p>

                <p>
                  <span className="font-semibold text-blue-400">
                    Achievement:
                  </span>{" "}
                  {goal.actualAchievement || "Not Updated"}
                </p>

              </div>

              {/* MANAGER COMMENT */}

              {!goal.approved && (

                <textarea
                  placeholder="Write manager comment..."
                  value={comment}
                  onChange={(e) =>
                    setComment(e.target.value)
                  }
                  className="w-full p-3 mb-4 rounded-lg bg-gray-800 border border-gray-600"
                />

              )}

              {/* DISPLAY COMMENT */}

              {goal.managerComment && (

                <div className="bg-gray-800 p-4 rounded-lg mb-4 border border-gray-700">

                  <p className="font-semibold text-green-400 mb-1">
                    Manager Comment
                  </p>

                  <p className="text-gray-300">
                    {goal.managerComment}
                  </p>

                </div>

              )}

              {/* APPROVE BUTTON */}

              {!goal.approved && (

                <button
                  onClick={() =>
                    approveGoal(goal._id)
                  }
                  className="bg-green-600 hover:bg-green-700 px-6 py-3 rounded-lg font-semibold transition-all duration-300"
                >
                  Approve Goal
                </button>

              )}

            </div>

          ))}

        </div>

      </div>

    </Layout>

  );
}

export default ManagerGoals;