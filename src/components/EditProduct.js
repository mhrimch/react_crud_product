import React, { useEffect, useState } from "react";
import * as productService from "../services/CRUDservice";
import { useParams } from "react-router-dom";

function EditProduct() {
  const {id} = useParams();
  const [name, setName] = useState("");
  const [price, setPrice] = useState(0);
  const [checked, setChecked] = useState(false);

  useEffect(()=>{
    productService.getProductById(id)
    .then(resp =>{
      setName(resp.data.name);
      setPrice(resp.data.price);
      setChecked(resp.data.checked);
    }
  ).
    catch(err => console.log(err))
  }, [])

  const handleUpdateProduct = (event) => {
    event.preventDefault(); // WICHTIG!
    const newProduct = { id, name, price, checked };
      productService.updateProduct(newProduct)
      .then((resp) => {
        // Optional: Felder zurücksetzen nach dem Speichern
        setName("");
        setPrice(0);
        setChecked(false);
      })
      .catch((err) => console.error("Saving failed:", err));
  };

  return (
    <div className="row p-1">
      <div className="col-md-6">
        <div className="card">
          <div className="card-body">
            <form onSubmit={handleUpdateProduct}>
              <div className="mb-3">
                <label className="form-label">Name:</label>
                <input
                  onChange={(e) => setName(e.target.value)}
                  value={name}
                  className="form-control"
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Price:</label>
                <input
                  type="number"
                  className="form-control"
                  value={price}
                  onChange={(e) => setPrice(Number(e.target.value))}
                  required
                  min="0"
                />
              </div>

              <div className="form-check mb-3">
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="flexCheckChecked"
                  checked={checked}
                  onChange={(e) => setChecked(e.target.checked)}
                />
                <label className="form-check-label" htmlFor="flexCheckChecked">
                  Available?
                </label>
              </div>

              <button type="submit" className="btn btn-success">
                Submit
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EditProduct;
