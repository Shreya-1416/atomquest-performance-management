import { useEffect, useState } from "react";
import axios from "axios";
import Layout from "../components/Layout";

function EmployeeGoals() {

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

  return (

    <Layout>

      <div className="text-white">

        <h1 className="text-4xl font-bold mb-8">
          My Goals
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {goals.map((goal) => (

            <div
              key={goal._id}
              className="bg-gray-900 p-6 rounded-2xl border border-gray-700"
            >

              <h2 className="text-2xl font-bold mb-2">
                {goal.title}
              </h2>

              <p className="text-gray-400 mb-4">
                {goal.description}
              </p>

              <div className="space-y-2">

                <p>
                  <span className="font-semibold">
                    Thrust Area:
                  </span>{" "}
                  {goal.thrustArea}
                </p>

                <p>
                  <span className="font-semibold">
                    UoM:
                  </span>{" "}
                  {goal.uomType}
                </p>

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
                    Achievement:
                  </span>{" "}
                  {goal.actualAchievement || "Not Updated"}
                </p>

                <p>
                  <span className="font-semibold">
                    Status:
                  </span>{" "}
                  {goal.status}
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

              {/* PROGRESS BAR */}

              <div className="mt-6">

                <div className="flex justify-between mb-2">

                  <span className="font-semibold">
                    Progress
                  </span>

                  <span>
                    {goal.status === "Completed"
                      ? "100%"
                      : goal.status === "On Track"
                      ? "60%"
                      : "0%"}
                  </span>

                </div>

                <div className="w-full bg-gray-700 rounded-full h-4">

                  <div
                    className={`h-4 rounded-full transition-all duration-500 ${
                      goal.status === "Completed"
                        ? "bg-green-500 w-full"
                        : goal.status === "On Track"
                        ? "bg-yellow-500 w-3/5"
                        : "bg-red-500 w-0"
                    }`}
                  ></div>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </Layout>

  );
}

export default EmployeeGoals;