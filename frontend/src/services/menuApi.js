
import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_URL.replace(/\/+$/, "");
const API_URL = `${BASE_URL}/api/menu`;

// Get all menu items
export const getMenuItems = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

// Get menu item by ID
export const getMenuItemById = async (id) => {
  const response = await axios.get(`${API_URL}/${id}`);
  return response.data;
};

// Create menu item
export const createMenuItem = async (menuData) => {
  const token = sessionStorage.getItem("adminToken");

  const response = await axios.post(API_URL, menuData, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

// Update menu item
export const updateMenuItem = async (id, menuData) => {
  const token = sessionStorage.getItem("adminToken");

  const response = await axios.put(`${API_URL}/${id}`, menuData, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

// Delete menu item
export const deleteMenuItem = async (id) => {
  const token = sessionStorage.getItem("adminToken");

  const response = await axios.delete(`${API_URL}/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

export default {
  getMenuItems,
  getMenuItemById,
  createMenuItem,
  updateMenuItem,
  deleteMenuItem,
};
