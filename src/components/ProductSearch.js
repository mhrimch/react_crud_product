import { faSearch, faTriangleExclamation } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'


function ProductSearch({handleSearch, setQuery, query} ) {
  return (
    <form onSubmit={handleSearch}>
                <div className="row g-2">
                  <div className="col-auto">
                    <input
                      className="form-control"
                      onChange={(e) => setQuery(e.target.value)}
                      value={query}
                    />
                  </div>
                  <div className="col-auto">
                    <button className="btn btn-success">
                      <FontAwesomeIcon icon={faSearch}></FontAwesomeIcon>
                    </button>

                    <button className="btn btn-danger ms-5">
                      <FontAwesomeIcon icon={faTriangleExclamation} />
                    </button>
                  </div>
                </div>
              </form>
  )
}

export default ProductSearch