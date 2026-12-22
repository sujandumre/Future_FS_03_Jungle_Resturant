
import axios from "axios";

const API_URL = `${import.meta.env.VITE_API_URL}/api/bills`;

const getAuthHeaders = () => {
  const token = sessionStorage.getItem("adminToken");

  return {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
};

export const createBill = async (billData) => {
  const response = await axios.post(
    API_URL,
    billData,
    getAuthHeaders()
  );

  return response.data;
};

export const getBills = async () => {
  const response = await axios.get(
    API_URL,
    getAuthHeaders()
  );

  return response.data;
};

export const getBillById = async (id) => {
  const response = await axios.get(
    `${API_URL}/${id}`,
    getAuthHeaders()
  );

  return response.data;
};
// Update bill payment status
export const updateBillPaymentStatus = async (id, paymentStatus) => {
  const response = await axios.put(
    `${API_URL}/${id}/payment-status`,
    { paymentStatus },
    getAuthHeaders()
  );

  return response.data;
};

export default {
  createBill,
  getBills,
  getBillById,
  updateBillPaymentStatus,
};
