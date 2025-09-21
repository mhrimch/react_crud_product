// services/productService.js
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:9000"
});

export const productService = {
  getProducts: () => api.get("/products"),
  getProductById: (id) => api.get(`/products/${id}`),
  deleteProductById: (id) => api.delete(`/products/${id}`),
  patchProduct: (product) =>
    api.patch(`/products/${product.id}`, { checked: !product.checked }),
};
