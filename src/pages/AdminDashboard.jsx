import React, { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";
import { AuthContext } from "../context/AuthContext";
import "../App.css";

const AdminDashboard = () => {
  const [students, setStudents] = useState([]);
  const [viewStudent, setViewStudent] = useState(null);
  const [editStudent, setEditStudent] = useState(null);

  const [newStudent, setNewStudent] = useState({
    name: "",
    email: "",
    department: "",
    password: ""
  });

  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();

  /* ================= FETCH STUDENTS ================= */
  useEffect(() => {
    api.get("/students")
      .then(res => setStudents(res.data))
      .catch(err => console.error(err));
  }, []);

  /* ================= ADD STUDENT ================= */
  const createStudent = () => {
    if (!newStudent.name || !newStudent.email || !newStudent.password) {
      alert("Name, Email, Password required");
      return;
    }

    api.post("/students", newStudent)
      .then(res => {
        setStudents([...students, res.data]);
        setNewStudent({ name: "", email: "", department: "", password: "" });
        alert("Student added");
      })
      .catch(() => alert("Create failed"));
  };

  /* ================= DELETE STUDENT ================= */
  const deleteStudent = (id) => {
    if (!window.confirm("Delete this student?")) return;

    api.delete(`/students/${id}`)
      .then(() => {
        setStudents(students.filter(s => s.id !== id));
      })
      .catch(() => alert("Delete failed"));
  };

  /* ================= UPDATE STUDENT ================= */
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
        alert("Student updated");
      })
      .catch(() => alert("Update failed"));
  };

  /* ================= LOGOUT ================= */
  const handleLogout = () => {
    logout();
    navigate("/", { replace: true });
  };

  return (
    <div className="student-page">

      <h1 className="title">Student Records</h1>

      {/* ADD STUDENT */}
      <div className="card">
        <h3>Add New Student</h3>

        <input
          placeholder="Name"
          value={newStudent.name}
          onChange={e => setNewStudent({ ...newStudent, name: e.target.value })}
        />

        <input
          placeholder="Email"
          value={newStudent.email}
          onChange={e => setNewStudent({ ...newStudent, email: e.target.value })}
        />

        <input
          placeholder="Department"
          value={newStudent.department}
          onChange={e => setNewStudent({ ...newStudent, department: e.target.value })}
        />

        <input
          type="password"
          placeholder="Password"
          value={newStudent.password}
          onChange={e => setNewStudent({ ...newStudent, password: e.target.value })}
        />

        <button className="btn-add" onClick={createStudent}>
          Save
        </button>
      </div>

      {/* STUDENT TABLE */}
      <table className="student-table">
        <thead>
          <tr>
            <th>SL NO</th>
            <th>NAME</th>
            <th>DEPT</th>
            <th>EMAIL</th>
            <th>ACTIONS</th>
          </tr>
        </thead>

        <tbody>
          {students.map((s, index) => (
            <tr key={s.id}>
              <td>{index + 1}</td>
              <td>{s.name}</td>
              <td>{s.department}</td>
              <td>{s.email}</td>
              <td className="actions">
                <button
                  className="btn-view"
                  onClick={() => {
                    setEditStudent(null);
                    setViewStudent(s);
                  }}
                >
                  View
                </button>

                <button
                  className="btn-edit"
                  onClick={() => {
                    setViewStudent(null);
                    setEditStudent(s);
                  }}
                >
                  Edit
                </button>

                <button
                  className="btn-delete"
                  onClick={() => deleteStudent(s.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* VIEW MODAL */}
      {viewStudent && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Student Details</h3>

            <p><b>Name:</b> {viewStudent.name}</p>
            <p><b>Email:</b> {viewStudent.email}</p>
            <p><b>Department:</b> {viewStudent.department}</p>

            <button
              className="btn-edit"
              onClick={() => setViewStudent(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* EDIT MODAL */}
      {editStudent && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Edit Student</h3>

            <input
              value={editStudent.name}
              onChange={e =>
                setEditStudent({ ...editStudent, name: e.target.value })
              }
            />

            <input
              value={editStudent.email}
              onChange={e =>
                setEditStudent({ ...editStudent, email: e.target.value })
              }
            />

            <input
              value={editStudent.department}
              onChange={e =>
                setEditStudent({ ...editStudent, department: e.target.value })
              }
            />

            <div className="modal-actions">
              <button className="btn-edit" onClick={updateStudent}>
                Update
              </button>

              <button
                className="btn-delete"
                onClick={() => setEditStudent(null)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* LOGOUT */}
      <button className="btn-logout" onClick={handleLogout}>
        Logout
      </button>

    </div>
  );
};

export default AdminDashboard;
