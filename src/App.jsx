import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import StudentList from "./pages/StudentList";
import FavouriteList from "./pages/FavouriteList";

function App() {
  return (
    <div>
      <nav>
        <Link to="/">All Students</Link>
        <Link to="/favourites">Favourite Students</Link>
      </nav>

      <Routes>
        <Route path="/" element={<StudentList />} />
        <Route path="/favourites" element={<FavouriteList />} />
      </Routes>
    </div>
  );
}

export default App;