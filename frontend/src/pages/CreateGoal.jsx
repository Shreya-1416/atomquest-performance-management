import { useState } from "react";
import axios from "axios";
import Layout from "../components/Layout";

function CreateGoal() {

  const user = JSON.parse(localStorage.getItem("user"));

  const [goalData, setGoalData] = useState({
    thrustArea: "",
    title: "",
    description: "",
    uomType: "",
    target: "",
    weightage: "",
  });

  const handleChange = (e) => {

    setGoalData({
      ...goalData,
      [e.target.name]: e.target.value,
    });

  };


  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/goals/create`,
        {
          ...goalData,
          employeeId: user.id,
        }
      );

      alert("Goal Created Successfully");

      console.log(response.data);

      // RESET FORM

      setGoalData({
        thrustArea: "",
        title: "",
        description: "",
        uomType: "",
        target: "",
        weightage: "",
      });

    } catch (error) {

      console.log(error);

      alert(
        error.response?.data?.message ||
        "Failed To Create Goal"
      );

    }

  };

  return (

    <Layout>

      <div className="text-white">

        <h1 className="text-4xl font-bold mb-8">
          Create Goal
        </h1>

        <form
          onSubmit={handleSubmit}
          className="bg-gray-900 p-8 rounded-2xl max-w-2xl border border-gray-700"
        >

          <div className="mb-6">

            <label className="block mb-2 font-semibold">
              Thrust Area
            </label>

            <input
              type="text"
              name="thrustArea"
              placeholder="Enter thrust area"
              value={goalData.thrustArea}
              className="w-full p-3 rounded-lg bg-gray-800 border border-gray-600"
              onChange={handleChange}
            />

          </div>


          <div className="mb-6">

            <label className="block mb-2 font-semibold">
              Goal Title
            </label>

            <input
              type="text"
              name="title"
              placeholder="Enter goal title"
              value={goalData.title}
              className="w-full p-3 rounded-lg bg-gray-800 border border-gray-600"
              onChange={handleChange}
            />

          </div>


          <div className="mb-6">

            <label className="block mb-2 font-semibold">
              Description
            </label>

            <textarea
              name="description"
              placeholder="Enter description"
              value={goalData.description}
              className="w-full p-3 rounded-lg bg-gray-800 border border-gray-600"
              onChange={handleChange}
            />

          </div>


          <div className="mb-6">

            <label className="block mb-2 font-semibold">
              UoM Type
            </label>

            <select
              name="uomType"
              value={goalData.uomType}
              className="w-full p-3 rounded-lg bg-gray-800 border border-gray-600"
              onChange={handleChange}
            >
              <option value="">
                Select UoM Type
              </option>

              <option value="numeric">
                Numeric
              </option>

              <option value="percentage">
                Percentage
              </option>

              <option value="timeline">
                Timeline
              </option>

              <option value="zero">
                Zero Based
              </option>

            </select>

          </div>


          <div className="mb-6">

            <label className="block mb-2 font-semibold">
              Target
            </label>

            <input
              type="text"
              name="target"
              placeholder="Enter target"
              value={goalData.target}
              className="w-full p-3 rounded-lg bg-gray-800 border border-gray-600"
              onChange={handleChange}
            />

          </div>


          <div className="mb-8">

            <label className="block mb-2 font-semibold">
              Weightage (%)
            </label>

            <input
              type="number"
              name="weightage"
              placeholder="Enter weightage"
              value={goalData.weightage}
              className="w-full p-3 rounded-lg bg-gray-800 border border-gray-600"
              onChange={handleChange}
            />

          </div>


          <button
            className="bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-lg font-semibold transition-all duration-300"
          >
            Create Goal
          </button>

        </form>

      </div>

    </Layout>

  );
}

export default CreateGoal;