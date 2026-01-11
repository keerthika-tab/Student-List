import React, { createContext, useState, useContext } from "react";
import studentData from "./data"; // Make sure data.jsx exists

// Create the Context
const StudentContext = createContext(null);

// Create the Provider component
export const StudentProvider = ({ children }) => {
  // Students list (now editable)
  const [students, setStudents] = useState(studentData);

  // Favourites list
  const [favorites, setFavorites] = useState([]);

  // Add a student to favourites
  const addToFavorites = (student) => {
    if (!favorites.some((fav) => fav.id === student.id)) {
      setFavorites((prev) => [...prev, student]);
    }
  };

  // Remove a student from favourites
  const removeFromFavorites = (id) => {
    setFavorites((prev) => prev.filter((student) => student.id !== id));
  };

  // Add a new student to the students list
  const addStudent = (student) => {
    const newId = students.length > 0 ? students[students.length - 1].id + 1 : 1;
    setStudents([...students, { ...student, id: newId }]);
  };

  return (
    <StudentContext.Provider
      value={{
        students,
        favorites,
        addToFavorites,
        removeFromFavorites,
        addStudent, // <-- now accessible in components
      }}
    >
      {children}
    </StudentContext.Provider>
  );
};

// Custom hook to use the context
export const useStudentContext = () => {
  const context = useContext(StudentContext);
  if (!context)
    throw new Error("useStudentContext must be used within a StudentProvider");
  return context;
};