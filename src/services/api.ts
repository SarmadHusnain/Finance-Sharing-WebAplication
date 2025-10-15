import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5291/api", // your backend port
});

export default api;
