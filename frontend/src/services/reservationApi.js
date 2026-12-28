
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const reservationApi = axios.create({
  baseURL: `${API_URL}/api/reservations`,
  headers: {
    "Content-Type": "application/json",
  },
});

// Automatically attach the admin JWT token
reservationApi.interceptors.request.use((config) => {
  const token = sessionStorage.getItem("adminToken");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export const getAllReservations = async () => {
  const response = await reservationApi.get("/admin");
  return response.data;
};

export default reservationApi;
