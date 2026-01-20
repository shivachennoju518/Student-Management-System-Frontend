
import AdminDashboard from "./AdminDashboard";
import UserDashboard from "./UserDashboard";

const DashboardRouter = () => {
  const role = localStorage.getItem("role")?.replace("ROLE_", "");

  return role === "ADMIN" ? <AdminDashboard /> : <UserDashboard />;
};

export default DashboardRouter;
