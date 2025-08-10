import axios from "axios";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_BASE_URL_API,
});

// Request interceptor → Kirim token otomatis
api.interceptors.request.use(
  (config) => {
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("token");
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => {
    console.error("Request interceptor error:", error);
    return Promise.reject(error);
  }
);

// Response interceptor → Simpan token kalau ada di response
api.interceptors.response.use(
  (response) => {
    if (typeof window !== "undefined") {
      if (response.data?.token) {
        localStorage.setItem("token", response.data.token);
      }
    }
    return response;
  },
  (error) => {
    console.error("Response interceptor error:", error);
    return Promise.reject(error);
  }
);

export default api;
