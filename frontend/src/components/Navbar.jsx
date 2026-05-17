import { useNavigate } from "react-router-dom";

function Navbar() {

  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {

    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/");

  };

  return (
    <div className="bg-gray-900 text-white px-8 py-4 flex justify-between items-center border-b border-gray-700">

      <div>

        <h1 className="text-2xl font-bold text-blue-400">
          AtomQuest Portal
        </h1>

      </div>

      <div className="flex items-center gap-6">

        <div className="text-right">

          <p className="font-semibold">
            {user?.name}
          </p>

          <p className="text-sm text-gray-400">
            {user?.role}
          </p>

        </div>

        <button
          onClick={handleLogout}
          className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg"
        >
          Logout
        </button>

      </div>

    </div>
  );
}

export default Navbar;