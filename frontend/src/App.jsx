import React from "react";
import { BrowserRouter as Router, Routes, Route, NavLink } from "react-router-dom";
import UserInfo from "./components/UserInfo";
import StudentInfo from "./components/StudentInfo";

const App = () => {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        {/* 🔹 Navbar */}
        <nav className="bg-white shadow-md py-4 px-6 flex justify-between items-center">
          <h1 className="text-xl font-semibold text-green-700">Dashboard</h1>
          <div className="space-x-6">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `font-medium transition duration-200 ${
                  isActive ? "text-green-700 border-b-2 border-green-700" : "text-gray-600 hover:text-green-700"
                }`
              }
            >
              User Info
            </NavLink>
            <NavLink
              to="/students"
              className={({ isActive }) =>
                `font-medium transition duration-200 ${
                  isActive ? "text-green-700 border-b-2 border-green-700" : "text-gray-600 hover:text-green-700"
                }`
              }
            >
              Student Info
            </NavLink>
          </div>
        </nav>

        {/* 🔹 Page Content */}
        <div className="p-6">
          <Routes>
            <Route path="/" element={<UserInfo />} />
            <Route path="/students" element={<StudentInfo />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
};

export default App;
