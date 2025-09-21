import axios from "axios";

export const productsApi = axios.create({
  baseURL: "http://localhost:9000",
});

export function getProducts(keyword, page, size) {
    console.log(keyword, page, size)
  return productsApi.get(`/products?name_like=${keyword}&_page=${page}&_limit=${size}`);
}

export function getProductById(id) {
  return productsApi.get(`/products/${id}`);
}

export function postProduct(product) {
    console.log("postProduct is called")
  return productsApi.post("/products", product);
}

export function updateProduct(product) {
  return productsApi.put(`/products/${product.id}`, product); 
}

export function patchProduct(product) {
  return productsApi.patch(`/products/${product.id}`, { checked: !product.checked });
}

export function deleteProductById(id) {
  return productsApi.delete(`/products/${id}`);
}

export function deleteAllProducts() {
  return productsApi.delete(`/products/`);
}

