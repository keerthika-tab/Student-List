import React, { useState } from "react";
import { useStudentContext } from "../StudentContext";

const StudentList = () => {
  const { students, favorites, addToFavorites, addStudent } = useStudentContext();

  // Local state for the add student form
  const [name, setName] = useState("");
  const [rollNo, setRollNo] = useState("");

  // Form submission handler
  const handleAddStudent = (e) => {
    e.preventDefault();
    if (!name.trim() || !rollNo.trim()) return;

    addStudent({ name, rollNo }); // Add student to global state

    setName("");
    setRollNo("");
  };

  return (
    <div className="container">
      <h2>All Students</h2>

      {/* Add Student Form */}
      <form onSubmit={handleAddStudent} style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Student Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          style={{ padding: "8px", marginRight: "10px", borderRadius: "4px" }}
        />
        <input
          type="text"
          placeholder="Roll No"
          value={rollNo}
          onChange={(e) => setRollNo(e.target.value)}
          required
          style={{ padding: "8px", marginRight: "10px", borderRadius: "4px" }}
        />
        <button type="submit" className="add-btn">
          Add Student
        </button>
      </form>

      {/* Student List */}
      {students.length === 0 ? (
        <p className="empty-msg">No students found.</p>
      ) : (
        <ul>
          {students.map((student) => {
            const isFavorite = favorites.some((fav) => fav.id === student.id);
            return (
              <li key={student.id} className="student-item">
                <div className="student-info">
                  <span className="student-name">{student.name}</span>
                  <span className="student-roll">Roll No: {student.rollNo}</span>
                </div>
                <button
                  className="add-btn"
                  onClick={() => addToFavorites(student)}
                  disabled={isFavorite}
                >
                  {isFavorite ? "Added" : "Add to Favourite"}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};

export default StudentList;