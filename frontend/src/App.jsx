import { Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import EmployeeDashboard from "./pages/EmployeeDashboard";
import ManagerDashboard from "./pages/ManagerDashboard";
import AdminDashboard from "./pages/AdminDashboard";

import CreateGoal from "./pages/CreateGoal";
import EmployeeGoals from "./pages/EmployeeGoals";
import ManagerGoals from "./pages/ManagerGoals";
import QuarterlyCheckin from "./pages/QuarterlyCheckin";
import AdminPanel from "./pages/AdminPanel";
import Analytics from "./pages/Analytics";

function App() {

  return (
    <Routes>

      <Route path="/" element={<Login />} />

      <Route
        path="/employee"
        element={<EmployeeDashboard />}
      />

      <Route
        path="/manager"
        element={<ManagerDashboard />}
      />

      <Route
        path="/admin"
        element={<AdminDashboard />}
      />

      <Route
        path="/create-goal"
        element={<CreateGoal />}
      />

      <Route
        path="/my-goals"
        element={<EmployeeGoals />}
      />

      <Route
        path="/manager-goals"
        element={<ManagerGoals />}
      />

      <Route
        path="/quarterly-checkin"
        element={<QuarterlyCheckin />}
      />

      <Route
        path="/admin-panel"
        element={<AdminPanel />}
      />

      <Route
        path="/analytics"
        element={<Analytics />}
      />
    </Routes>
  );
}

export default App;