import { createContext, useState } from "react";

export const GlobalContext = createContext();

export const useGlobalState = () => {
  const initialState = {
    products: [],
    cart: [], // ✅ hinzufügen!
    currentPage: 1,
    currentSize: 3,
    keyword: "",
    totalPages: 0,
  };

  const [globalState, setGlobalState] = useState(initialState);
  return [globalState, setGlobalState]; // ⬅️ wichtig: beide zurückgeben
};

