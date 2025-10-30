import axios from "axios";

const api = axios.create({
  baseURL: "https://backend.mykaptaan.com",
  headers: {
    "Content-Type": "application/json",
  },
  // timeout: 10000,
});

export default api;
