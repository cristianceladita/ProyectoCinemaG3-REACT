import { useState } from "react";
import Boletomodal from "../boleto/Boletomodal";

const MovieCart = () => {

const  [options,setOptions] = useState({options:'', hour:''})

const handleOnchange=(event)=>{
setOptions({...options, [event.target.name]:event.target.value} )


}  
console.log(options)

  return (
    <div className="text-light text-center">
<div className="inputselect pb-4 d-flex gap-2 justify-content-center flex-wrap">
<input type="radio" className="btn-check" name="options" id="option1" autocomplete="off" onChange={handleOnchange} value={"Lunes, 18-set-23"} />
<label className="btn btn-dark" htmlFor="option1">LUNES<br/>18-Set-23</label>

<input type="radio" className="btn-check btnactive" name="options" id="option2" autocomplete="off" onChange={handleOnchange} value={"Martes, 19-set-23"} />
<label className="btn btn-dark " htmlFor="option2">MARTES<br/>19-Set-23</label>

<input type="radio" className="btn-check" name="options" id="option3" autocomplete="off" onChange={handleOnchange} value={"Miercoles, 20-set-23"} />
<label className="btn btn-dark" htmlFor="option3">MIERCOLES<br/>20-Set-23</label>

<input type="radio" className="btn-check" name="options" id="option4" autocomplete="off" onChange={handleOnchange} value={"Sabado, 23-set-23"}/>
<label className="btn btn-dark" htmlFor="option4">SABADO<br/>23-Set-23</label>
<input type="radio" className="btn-check" name="options" id="option5" autocomplete="off" onChange={handleOnchange} value={"Domingo, 24-set-23"}/>
<label className="btn btn-dark" htmlFor="option5">DOMINGO<br/>24-Set-23</label>
      </div>
      <p className="text-light text-center cart-text ">HORARIOS</p>
      <div className="inputselect pb-4 d-flex gap-2 justify-content-center flex-wrap">
<input type="radio" className="btn-check" name="hour" id="hour1" autocomplete="off" onChange={handleOnchange} value={"10:00am"} />
<label className="btn btn-dark" htmlFor="hour1">10:00am</label>
<input type="radio" className="btn-check" name="hour" id="hour2" autocomplete="off" onChange={handleOnchange} value={"10:00am"}  />
<label className="btn btn-dark" htmlFor="hour2">03:00pm</label>
<input type="radio" className="btn-check" name="hour" id="hour3" autocomplete="off" onChange={handleOnchange} value={"10:00am"} />
<label className="btn btn-dark" htmlFor="hour3">05:00pm</label>
<input type="radio" className="btn-check" name="hour" id="hour4" autocomplete="off" onChange={handleOnchange} value={"10:00am"} />
<label className="btn btn-dark" htmlFor="hour4">07:00pm</label>
<input type="radio" className="btn-check" name="hour" id="hour5" autocomplete="off"onChange={handleOnchange} value={"09:00pm"}  />
<label className="btn btn-dark" htmlFor="hour5">9:00pm</label>
      </div>    
           <select
          className="form-select inputselect px-4 "
          aria-label="Default select example"
        >
          <option selected>SELECCIONE SALA</option>
          <option value="1">Cinema Plaza Norte</option>
          <option value="2">Cinema San Miguel </option>
          <option value="3">Cinema Centro Civico</option>
          <option value="4">Cinema La Molina</option>
          <option value="5">Cinema Risso</option>
          <option value="6">Cinema Jockey Plaza</option>

        </select>
        <div className="py-2">
                 
          <button 
                    className="btn btn-dark dark3 mt-2 w-100"
                 data-bs-toggle="modal"
            data-bs-target="#asientos"
                       
                    
                    >Selecciona tus asientos</button>
        </div>

     
      <button
        className="btn btn-cart"
        type="button"
        data-bs-toggle="offcanvas"
        data-bs-target="#offcanvasBottom"
        aria-controls="offcanvasBottom"
        onClick={() => handleAddToCart(movie)}
      >
        Comprar Entrada
      </button>
      <Boletomodal/>
    </div>
  );
};

export default MovieCart;
