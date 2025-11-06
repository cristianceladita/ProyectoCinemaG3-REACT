
const MovieListCart = () => {


  return (
       <div className="cart">
       
    <div
      className="offcanvas offcanvas-bottom"
      id="offcanvasBottom"
      aria-labelledby="offcanvasBottomLabel"
    >
      <div className="offcanvas-header cart-slide">
        <h5
          className="offcanvas-title text-center cart-header"
          id="offcanvasBottomLabel"
        >
          HAZ AGREGADO A <span className="namcine">CINEPLANET ANGAMOS</span>
        </h5>
        <button
          type="button"
          className="btn-close"
          data-bs-dismiss="offcanvas"
          aria-label="Close"
        ></button>
      </div>
      <div className="offcanvas-body small d-flex">
        <div
          className="container d-flex gap-8 justify-content-between
  "
        >
          <div className="enter-cart d-flex flex-wrap gap-4 py-2 ">
            <span className="numenter d-flex align-items-start">3</span>
            <div className="detailenter  ">
              <h2 className="titleenter">peli</h2>
              <p className="descenter">
                sdaasdasdnas daskdaskd <br />
                sdaasdasdnas daskdaskd
              </p>
            </div>
          </div>
          <div className="btns-cart d-flex flex-column gap-2">
            <button className="btn btn-dark btn-orange2">Ir a Pagar</button>
            <button className="btn btn-dark btn-orange3 "
            data-bs-dismiss="offcanvas"
            aria-label="Close"
            >Cancelar</button>
          </div>
        </div>
      </div>
    </div>
  </div>
  )
}

export default MovieListCart