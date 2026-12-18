// Tesla Mart API client
import axios from "axios";

function resolveBaseURL() {
  const configured = import.meta.env.VITE_API_URL?.trim();
  if (!configured) return "/api";

  const clean = configured.replace(/\/+$/, "");
  return /\/api$/i.test(clean) ? clean : `${clean}/api`;
}

const api = axios.create({
  baseURL: resolveBaseURL(),
  withCredentials: false,
  timeout: 15000,
});

// Attach JWT token to every request if present
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("tm_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Drop invalid/expired sessions so the app falls back to the signed-out state
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("tm_token");
      window.dispatchEvent(new Event("tm:unauthorized"));
    }
    return Promise.reject(error);
  }
);

// ─── Auth ─────────────────────────────────────────────
export const authAPI = {
  register: (data) => api.post("/auth/register", data),
  login:    (data) => api.post("/auth/login", data),
  me:       ()     => api.get("/auth/me"),
};

// ─── Products ────────────────────────────────────────
export const productsAPI = {
  list:       (params) => api.get("/products", { params }),
  get:        (slug)   => api.get(`/products/${slug}`),
  categories: ()       => api.get("/products/categories"),
};

// ─── Cart ────────────────────────────────────────────
export const cartAPI = {
  get:    ()                         => api.get("/cart"),
  add:    (productId, quantity = 1)  => api.post("/cart", { productId, quantity }),
  update: (itemId, quantity)         => api.put(`/cart/${itemId}`, { quantity }),
  remove: (itemId)                   => api.delete(`/cart/${itemId}`),
  clear:  ()                         => api.delete("/cart"),
};

// ─── Orders ──────────────────────────────────────────
export const ordersAPI = {
  place: (data)  => api.post("/orders", data),
  list:  ()      => api.get("/orders"),
  get:   (id)    => api.get(`/orders/${id}`),
};

export const adminAPI = {
  login: (credentials) => api.post("/admin/login", credentials),
  cars: () => api.get("/admin/cars"),
  createCar: (car) => api.post("/admin/cars", car),
  updateCar: (id, car) => api.put(`/admin/cars/${id}`, car),
  deleteCar: (id) => api.delete(`/admin/cars/${id}`),
  cloudinarySignature: () => api.post("/admin/cloudinary/signature"),
};

export default api;
