import React, { useState } from "react";
import * as productService from "../services/CRUDservice";

function NewProduct() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState(0);
  const [checked, setChecked] = useState(false);

  const handleSaveProduct = (event) => {
    event.preventDefault(); // WICHTIG!
    console.log("handleSaveProduct is called");

    const newProduct = { name, price, checked };

      productService.postProduct(newProduct)
      .then((resp) => {
        console.log("Saving successful", resp.data);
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
            <form onSubmit={handleSaveProduct}>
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

export default NewProduct;
