import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:8081/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// Service APIs

export const getServices = () => {
  return API.get("/services");
};

export const getServiceById = (id) => {
  return API.get(`/services/${id}`);
};

export const addService = (data) => {
  return API.post("/services", data);
};

export const updateService = (id, data) => {
  return API.put(`/services/${id}`, data);
};

export const deleteService = (id) => {
  return API.delete(`/services/${id}`);
};

// Booking APIs

export const getBookings = () => {
  return API.get("/bookings");
};

export const createBooking = (data) => {
  return API.post("/bookings", data);
};

export const cancelBooking = (id) => {
  return API.delete(`/bookings/${id}`);
};

export const updateBookingStatus = (id, status) => {
  return API.put(`/bookings/${id}/status`, { status });
};