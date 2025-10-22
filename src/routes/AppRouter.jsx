import React from "react";
import { Routes, Route } from "react-router-dom";
import HomePage from "../pages/HomePage";
import LoginPage from "../pages/LoginPage";
import RegisterPage from "../pages/RegisterPage";
import AppointmentsPage from "../pages/AppointmentsPage";
import ServicesPage from "../pages/ServicesPage";
import BarbersPage from "../pages/BarbersPage";
import BookAppointmentPage from "../pages/BookAppointmentPage";

const AppRouter = () => {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/appointments" element={<AppointmentsPage />} />
      <Route path="/book-appointment" element={<BookAppointmentPage />} />
      <Route path="/services" element={<ServicesPage />} />
      <Route path="/barbers" element={<BarbersPage />} />
    </Routes>
  );
};

export default AppRouter;
