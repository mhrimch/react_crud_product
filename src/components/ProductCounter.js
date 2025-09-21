import { useContext } from "react";
import { GlobalContext } from "../contexts/GlobalContext";

function ProductCounter() {
  const [state, setState] = useContext(GlobalContext);

  return (
    <button type="button" className="btn btn-primary position-relative">
      Caddy
      <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
        {state.products.length}
      </span>
    </button>
  );
}

export default ProductCounter;
