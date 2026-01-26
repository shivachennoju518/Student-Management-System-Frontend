import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import DashboardRouter from "./pages/DashboardRouter";
import ProtectedRoute from "./routes/ProtectedRoute";

function App() {
  return (
    <Routes>
     
<Route path="/" element={<Login />} />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DashboardRouter />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default App;
