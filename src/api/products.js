import { api } from "./client";

export const productsApi = {
  list: () => api.get("/Products").then(r => r.data),
  get: (id) => api.get(`/Products/${id}`).then(r => r.data),
  create: (data) => api.post("/Products", data).then(r => r.data),
  update: (id, data) => api.put(`/Products/${id}`, data).then(r => r.data),
  remove: (id) => api.delete(`/Products/${id}`).then(r => r.data),
};
