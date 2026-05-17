import Layout from "../components/Layout";

function Analytics() {

  return (

    <Layout>

      <div className="text-white">

        <h1 className="text-4xl font-bold mb-8">
          Analytics Dashboard
        </h1>

        {/* STATS */}

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">

          <div className="bg-gray-900 p-6 rounded-2xl border border-gray-700">

            <h2 className="text-3xl font-bold text-blue-400">
              3
            </h2>

            <p>Total Users</p>

          </div>

          <div className="bg-gray-900 p-6 rounded-2xl border border-gray-700">

            <h2 className="text-3xl font-bold text-green-400">
              3
            </h2>

            <p>Total Goals</p>

          </div>

          <div className="bg-gray-900 p-6 rounded-2xl border border-gray-700">

            <h2 className="text-3xl font-bold text-yellow-400">
              1
            </h2>

            <p>Approved Goals</p>

          </div>

          <div className="bg-gray-900 p-6 rounded-2xl border border-gray-700">

            <h2 className="text-3xl font-bold text-red-400">
              2
            </h2>

            <p>Pending Goals</p>

          </div>

        </div>

        {/* ANALYTICS SUMMARY */}

<div className="bg-gray-900 p-8 rounded-2xl border border-gray-700">

  <h2 className="text-2xl font-bold mb-6">
    System Insights
  </h2>

  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

    <div className="bg-gray-800 p-5 rounded-xl">

      <h3 className="text-lg font-semibold text-blue-400 mb-2">
        Employee Performance
      </h3>

      <p className="text-gray-300">
        Most employees are currently in the
        On Track performance category.
      </p>

    </div>


    <div className="bg-gray-800 p-5 rounded-xl">

      <h3 className="text-lg font-semibold text-green-400 mb-2">
        Goal Completion
      </h3>

      <p className="text-gray-300">
        Approved goals are progressing
        successfully through quarterly reviews.
      </p>

    </div>


    <div className="bg-gray-800 p-5 rounded-xl">

      <h3 className="text-lg font-semibold text-yellow-400 mb-2">
        Approval Workflow
      </h3>

      <p className="text-gray-300">
        Manager approval lifecycle is active
        with pending goal evaluations.
      </p>

    </div>


    <div className="bg-gray-800 p-5 rounded-xl">

      <h3 className="text-lg font-semibold text-red-400 mb-2">
        System Monitoring
      </h3>

      <p className="text-gray-300">
        Admin monitoring and goal unlocking
        controls are functioning normally.
      </p>

    </div>

  </div>

</div>

      </div>

    </Layout>

  );
}

export default Analytics;