import {
  faCheckCircle,
  faCircle,
  faEdit,
} from "@fortawesome/free-regular-svg-icons";
import {
  faSearch,
  faTrash,
  faTriangleExclamation,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useContext, useEffect, useState } from "react";
import { deleteProductById, getProducts } from "../services/CRUDservice";
import { ProductServiceContext, useProductService } from "../contexts/ProductServiceContext";
import { useNavigate } from "react-router-dom";
import { GlobalContext} from "../contexts/GlobalContext";
import ProductSearch from "./ProductSearch";

function Products() {
  const navigate = useNavigate();

  const [query, setQuery] = useState("");

  const [stateProduct, setStateProduct] = useContext(GlobalContext);

  const productService = useProductService(ProductServiceContext);

  useEffect(() => {
    handleGetProducts(
      stateProduct.keyword,
      stateProduct.currentPage,
      stateProduct.currentSize
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleGetProducts = (keyword, page, size) => {
    getProducts(keyword, page, size)
      .then((response) => {
        const totalElements = response.headers["x-total-count"];
        console.log("totalElements", totalElements);
        let totalPages = Math.floor(totalElements / size);
        console.log("params", keyword, page, size);
        if (totalElements % size !== 0) ++totalPages;
        setStateProduct((prevState) => ({
          ...prevState,
          products: response.data,
          currentPage: page,
          currentSize: size,
          keyword: keyword,
          totalPages: totalPages,
        }));
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const handleDeleteProduct = (product) => {
    deleteProductById(product.id)
      .then(() => {
        setStateProduct((prevState) => ({
          ...prevState,
          products: prevState.products.filter((p) => p.id !== product.id),
        }));
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const handleCheckedProduct = (product) => {
    productService
      .patchProduct(product)
      .then(() => {
        setStateProduct((prevState) => ({
          ...prevState,
          products: prevState.products.map((p) =>
            p.id === product.id ? { ...p, checked: !p.checked } : p
          ),
        }));
      })
      .catch((err) => {
        console.log(err);
      });
  };

  function handleGoToPage(page) {
    handleGetProducts(stateProduct.keyword, page, stateProduct.currentSize);
  }

  const handleSearch = (e) => {
    e.preventDefault(); // verhindert Neuladen
    handleGetProducts(query, 1, stateProduct.currentSize); // neue Suche startet immer bei Seite 1
  };


 const handleAddToCart = (product) => {
  setStateProduct(prev => ({
    ...prev,
    cart: [...(prev.cart || []), product] // ✅ fallback auf leeres Array
  }));
};

  const handleRemoveFromCart = (productId) => {
    setStateProduct((prev) => ({
      ...prev,
      cart: prev.cart.filter((p) => p.id !== productId),
    }));
  };
  return (
    <div className="p-1 m-1">
      <div className="row">
        <div className="col-md-6">
          <div className="card">
            <div className="card-body">
              <ProductSearch handleSearch = {handleSearch} setQuery= {setQuery} query= {query}></ProductSearch>
            </div>
          </div>

          <div className="card">
            <div className="card-body">
              <table className="table">
                <thead>
                  <tr>
                    <td>ID</td>
                    <td>Name</td>
                    <td>Price</td>
                    <td>Checked</td>
                    <td>Action</td>
                    <td>Edit</td>
                    <td>Cart</td>
                  </tr>
                </thead>
                <tbody>
                  {stateProduct.products.map((product) => (
                    <tr key={product.id}>
                      <td>{product.id}</td>
                      <td>{product.name}</td>
                      <td>{product.price}</td>

                      <td>
                        <button
                          onClick={() => handleCheckedProduct(product)}
                          className="btn btn-outline-success"
                        >
                          <FontAwesomeIcon
                            icon={product.checked ? faCheckCircle : faCircle}
                          />
                        </button>
                      </td>

                      <td>
                        <button
                          onClick={() => handleDeleteProduct(product)}
                          className="btn btn-outline-danger"
                        >
                          <FontAwesomeIcon icon={faTrash} />
                        </button>
                      </td>

                      <td>
                        <button
                          onClick={() => navigate(`/editproduct/${product.id}`)}
                          className="btn btn-outline-warning"
                        >
                          <FontAwesomeIcon icon={faEdit} />
                        </button>
                      </td>

                      <td>
                        <button
                          className="btn btn-outline-primary btn-sm me-2"
                          onClick={() => handleAddToCart(product)}
                        >
                          + Warenkorb
                        </button>
                        <button
                          className="btn btn-outline-secondary btn-sm"
                          onClick={() => handleRemoveFromCart(product.id)}
                        >
                          – Entfernen
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <ul className="nav nav-pills">
                {new Array(stateProduct.totalPages)
                  .fill(0)
                  .map((val, index) => (
                    <li key={index}>
                      <button
                        onClick={() => handleGoToPage(index + 1)}
                        className={
                          index + 1 == stateProduct.currentPage
                            ? "btn btn-info ms-1"
                            : "btn btn-outline-info ms-1"
                        }
                      >
                        {index + 1}
                      </button>
                    </li>
                  ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Products;
