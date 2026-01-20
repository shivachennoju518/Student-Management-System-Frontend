import React, { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";
import { AuthContext } from "../context/AuthContext";

const UserDashboard = () => {
  const [student, setStudent] = useState(null);

  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const role = localStorage.getItem("role")?.replace("ROLE_", "");

  // ================= FETCH MY PROFILE =================
  useEffect(() => {
    api.get("/students/me")
      .then(res => setStudent(res.data))
      .catch(err => console.error(err));
  }, []);

  // ================= UPDATE PROFILE =================
  const updateProfile = () => {
    api.put("/students/me", {
      name: student.name,
      department: student.department
    })
      .then(res => {
        setStudent(res.data);
        alert("Profile updated");
      })
      .catch(err => {
        console.error(err);
        alert("Update failed");
      });
  };

  // ================= LOGOUT =================
  const handleLogout = () => {
    logout();
    navigate("/", { replace: true });
  };

  if (!student) return <p>Loading...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>Dashboard</h1>
      <p>Welcome, <b>{student.name}</b></p>

      <div
        style={{
          border: "1px solid #ccc",
          padding: "20px",
          marginTop: "20px",
          width: "400px"
        }}
      >
        <h3>Profile</h3>

        <label>Name</label><br />
        <input
          value={student.name}
          onChange={e =>
            setStudent({ ...student, name: e.target.value })
          }
        />
        <br /><br />

        <label>Email</label><br />
        <input value={student.email} disabled />
        <br /><br />

        <label>Department</label><br />
        <input
          value={student.department}
          onChange={e =>
            setStudent({ ...student, department: e.target.value })
          }
        />
        <br /><br />

        <label>Role</label><br />
        <input value={role} disabled />
        <br /><br />

        <button onClick={updateProfile}>Update Profile</button>
        &nbsp;
        {/* <button onClick={handleLogout}>Logout</button> */}
        <button onClick={handleLogout}>Logout</button>
      </div>
    </div>
  );
};

export default UserDashboard;
