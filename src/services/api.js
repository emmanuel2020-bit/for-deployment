import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

if (!API_URL) {
  const message =
    "VITE_API_URL is not defined. Please create a .env file in the barber-appointment-app/client/barberappointment/ directory and add VITE_API_URL=http://localhost:5000/api";
  alert(message);
}

const api = axios.create({
  baseURL: API_URL,
});

api.interceptors.request.use((config) => {
  const user = JSON.parse(localStorage.getItem("user"));
  if (user && user.token) {
    config.headers.Authorization = `Bearer ${user.token}`;
  }
  return config;
});

// Auth
export const register = (userData) => api.post("/auth/register", userData);
export const login = (userData) => api.post("/auth/login", userData);

// Services
export const getServices = () => api.get("/services");

// Barbers
export const getBarbers = () => api.get("/barbers");

// Appointments
export const bookAppointment = (appointmentData) =>
  api.post("/appointments", appointmentData);
export const getAppointments = () => api.get("/appointments");
export const updateAppointmentStatus = (id, status) =>
  api.patch(`/appointments/${id}/status`, { status });

// Barber Profile
export const getMyBarberProfile = () => api.get("/barbers/profile/me");
export const updateMyBarberProfile = (profileData) =>
  api.put("/barbers/profile/me", profileData);

// Admin
export const getAllUsers = () => api.get("/admin/users");
export const updateBarberStatus = (id, status) =>
  api.patch(`/admin/barbers/${id}/status`, { status });
export const deleteBarber = (id) => api.delete(`/admin/barbers/${id}`);

export default api;
