import React, { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";
import { AuthContext } from "../context/AuthContext";
import "../App.css";

const UserDashboard = () => {
  const [student, setStudent] = useState(null);

  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const role = localStorage.getItem("role")?.replace("ROLE_", "");

  // FETCH PROFILE
  useEffect(() => {
    api.get("/students/me")
      .then(res => setStudent(res.data))
      .catch(err => console.error(err));
  }, []);

  // UPDATE PROFILE
  const updateProfile = () => {
    api.put("/students/me", {
      name: student.name,
      department: student.department
    })
      .then(res => {
        setStudent(res.data);
        alert("Profile updated");
      })
      .catch(() => alert("Update failed"));
  };

  // LOGOUT
  const handleLogout = () => {
    logout();
    navigate("/", { replace: true });
  };

  if (!student) return <p className="loading">Loading...</p>;

  return (
    <div className="student-page">

      <h1 className="title">User Dashboard</h1>
      <p className="welcome">
        Welcome, <b>{student.name}</b>
      </p>

      <div className="card">
        <h3>My Profile</h3>

        <label>Name</label>
        <input
          value={student.name}
          onChange={e =>
            setStudent({ ...student, name: e.target.value })
          }
        />

        <label>Email</label>
        <input value={student.email} disabled />

        <label>Department</label>
        <input
          value={student.department}
          onChange={e =>
            setStudent({ ...student, department: e.target.value })
          }
        />

        <label>Role</label>
        <input value={role} disabled />

        <button className="btn-edit" onClick={updateProfile}>
          Update Profile
        </button>

        <button className="btn-logout" onClick={handleLogout}>
          Logout
        </button>
      </div>

    </div>
  );
};

export default UserDashboard;
