
import React, { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";
import { AuthContext } from "../context/AuthContext";

const AdminDashboard = () => {
  const [students, setStudents] = useState([]);
  const [editStudent, setEditStudent] = useState(null);

  const [newStudent, setNewStudent] = useState({
    name: "",
    email: "",
    department: "",
    password: ""
  });

  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();

  // ================= LOGOUT =================
  const handleLogout = () => {
    logout();                              // clear token + auth
    navigate("/", { replace: true }); // redirect
  };

  // ================= FETCH ALL STUDENTS =================
  useEffect(() => {
    api.get("/students")
      .then(res => setStudents(res.data))
      .catch(err => console.error(err));
  }, []);

  // ================= CREATE STUDENT =================
  const createStudent = () => {
    if (!newStudent.name || !newStudent.email || !newStudent.password) {
      alert("Name, Email, Password required");
      return;
    }

    api.post("/students", newStudent)
      .then(res => {
        setStudents([...students, res.data]);
        setNewStudent({ name: "", email: "", department: "", password: "" });
        alert("User created");
      })
      .catch(() => alert("Create failed"));
  };

  // ================= DELETE STUDENT =================
  const deleteStudent = (id) => {
    if (!window.confirm("Delete this user?")) return;

    api.delete(`/students/${id}`)
      .then(() => {
        setStudents(students.filter(s => s.id !== id));
      })
      .catch(() => alert("Delete failed"));
  };

  // ================= UPDATE STUDENT =================
  const updateStudent = () => {
    api.put(`/students/${editStudent.id}`, {
      name: editStudent.name,
      email: editStudent.email,
      department: editStudent.department
    })
      .then(res => {
        setStudents(
          students.map(s => s.id === editStudent.id ? res.data : s)
        );
        setEditStudent(null);
        alert("User updated");
      })
      .catch(() => alert("Update failed"));
  };

  return (
    <div style={{ padding: "20px" }}>

      {/* HEADER */}
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <h1>Admin Dashboard</h1>
        <button onClick={handleLogout}>Logout</button>
      </div>

      {/* ========== CREATE USER ========== */}
      <div style={{ border: "1px solid #ccc", padding: "16px", width: "420px" }}>
        <h2>Create User</h2>

        <input
          placeholder="Name"
          value={newStudent.name}
          onChange={e => setNewStudent({ ...newStudent, name: e.target.value })}
        /><br /><br />

        <input
          placeholder="Email"
          value={newStudent.email}
          onChange={e => setNewStudent({ ...newStudent, email: e.target.value })}
        /><br /><br />

        <input
          placeholder="Department"
          value={newStudent.department}
          onChange={e => setNewStudent({ ...newStudent, department: e.target.value })}
        /><br /><br />

        <input
          type="password"
          placeholder="Password"
          value={newStudent.password}
          onChange={e => setNewStudent({ ...newStudent, password: e.target.value })}
        /><br /><br />

        <button onClick={createStudent}>Create User</button>
      </div>

      <br />

      {/* ========== USERS TABLE ========== */}
      <h2>All Students</h2>

      <table border="1" cellPadding="10" width="100%">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Department</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {students.map(s => (
            <tr key={s.id}>
              <td>{s.name}</td>
              <td>{s.email}</td>
              <td>{s.department}</td>
              <td>
                <button onClick={() => setEditStudent(s)}>Update</button>
                &nbsp;
                <button onClick={() => deleteStudent(s.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* ========== UPDATE FORM ========== */}
      {editStudent && (
        <div style={{ marginTop: "20px", border: "1px solid gray", padding: "16px", width: "400px" }}>
          <h3>Update User</h3>

          <input
            value={editStudent.name}
            onChange={e => setEditStudent({ ...editStudent, name: e.target.value })}
          /><br /><br />

          <input
            value={editStudent.email}
            onChange={e => setEditStudent({ ...editStudent, email: e.target.value })}
          /><br /><br />

          <input
            value={editStudent.department}
            onChange={e => setEditStudent({ ...editStudent, department: e.target.value })}
          /><br /><br />

          <button onClick={updateStudent}>Save</button>
          &nbsp;
          {/* <button onClick={() => setEditStudent(null)}>Cancel</button> */}
          <button onClick={handleLogout}>Logout</button>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
