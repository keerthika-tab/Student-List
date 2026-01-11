import React from "react";
import { useStudentContext } from "../StudentContext";

const FavouriteList = () => {
  const { favorites, removeFromFavorites } = useStudentContext();

  if (favorites.length === 0) {
    return <p className="empty-msg">No favourite students added yet.</p>;
  }

  return (
    <div className="container">
      <h2>Favourite Students</h2>
      <ul>
        {favorites.map((student) => (
          <li key={student.id} className="student-item">
            <div className="student-info">
              <span className="student-name">{student.name}</span>
              <span className="student-roll">Roll No: {student.rollNo}</span>
            </div>
            <button
              className="remove-btn"
              onClick={() => removeFromFavorites(student.id)}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default FavouriteList;