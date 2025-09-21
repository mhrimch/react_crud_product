// App.js
import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useLocation,
} from "react-router-dom";
import "./App.css";
import Home from "./components/Home";
import Products from "./components/Products";
import NewProduct from "./components/NewProduct";
import TestArea from "./components/TestArea";
import "bootstrap/dist/css/bootstrap.min.css";

import { ProductServiceContext } from "./contexts/ProductServiceContext";
import { productService } from "./services/productService";
import EditProduct from "./components/EditProduct";
import { GlobalContext, useGlobalState } from "./contexts/GlobalContext";
import ProductCounter from "./components/ProductCounter";

// 👉 Das ist die "echte" App mit Navigation und Routing
function App() {
  const location = useLocation();
  console.log("location", location);
  const currentRoute = location.pathname.slice(1);

  return (
    <>
      <nav className="m-1 p-1 border border-info navbar navbar-expand-lg">
        <ul className="nav nav-pills">
          <li>
            <Link
              className={
                currentRoute === "home"
                  ? "btn btn-info ms-1"
                  : "btn btn-outline-info ms-1"
              }
              to="/home"
            >
              HOME
            </Link>
          </li>
          <li>
            <Link
              className={
                currentRoute === "products"
                  ? "btn btn-info ms-1"
                  : "btn btn-outline-info ms-1"
              }
              to="/products"
            >
              Products
            </Link>
          </li>
          <li>
            <Link
              className={
                currentRoute === "newproduct"
                  ? "btn btn-info ms-1"
                  : "btn btn-outline-info ms-1"
              }
              to="/newproduct"
            >
              New Product
            </Link>
          </li>
          <li>
            <Link
              className={
                currentRoute === "testarea"
                  ? "btn btn-info ms-1 "
                  : "btn btn-outline-info ms-1 " +"visually-hidden"
              }
              to="/testarea"
            >
              TestArea
            </Link>
          </li>
        </ul>
        <ul className="nav navbar-nav">
          <ProductCounter></ProductCounter>
        </ul>
      </nav>
      <Routes>
        <Route path="/home" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/newproduct" element={<NewProduct />} />
        <Route path="/editproduct/:id" element={<EditProduct />} />
        <Route path="/testarea" element={<TestArea />} />
      </Routes>
    </>
  );
}

// 👉 Jetzt setzen wir BrowserRouter UND ProductServiceContext.Provider außen herum
export default function WrappedApp() {
  const [globalState, setGlobalState] = useGlobalState();
  return (
    <GlobalContext.Provider value={[globalState, setGlobalState]}>
      <ProductServiceContext.Provider value={productService}>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </ProductServiceContext.Provider>
    </GlobalContext.Provider>
  );
}
