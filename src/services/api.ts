// import axios from "axios";

// const api = axios.create({
//     baseURL: "http://localhost:8081/api",
// });

// api.interceptors.request.use((config) => {
//     const token = localStorage.getItem("token");
//     if (token) config.headers.Authorization = `Bearer ${token}`;
//     return config;
// });

// export default api;
// src/services/api.ts
import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:8081/api", //process.env.REACT_APP_API_URL ||
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if (token && config.headers) config.headers.Authorization = `Bearer ${token}`;
    return config;
});

export default api;
