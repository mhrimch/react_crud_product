// contexts/ProductServiceContext.js
import { createContext, useContext } from "react";
import { productService } from "../services/productService";

// Context erstellen
export const ProductServiceContext = createContext(productService);

// Custom Hook zur einfachen Verwendung
//export const useProductService = () => useContext(ProductServiceContext);
export const useProductService = () => useContext(ProductServiceContext);
