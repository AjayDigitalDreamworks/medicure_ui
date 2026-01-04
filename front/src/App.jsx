// App.jsx
import React from "react";
import { Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import PatientDashboard from "./dashbaord/patient/Dashboard";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/patient/dashboard" element={<PatientDashboard />} />
      {/* <Route path="/admin/*" element={<AdminDashboard />} /> */}
    </Routes>
  );
};

export default App;
