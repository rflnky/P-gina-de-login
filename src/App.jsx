import { Routes, Route, Navigate } from "react-router-dom";
import Login from "../src/pages/Login.jsx";
import Register from "../src/pages/Register.jsx"; // crie se for usar

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="*" element={<div>404</div>} />
    </Routes>
  );
}
