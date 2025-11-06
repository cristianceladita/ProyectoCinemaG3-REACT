import { Route, Routes, BrowserRouter } from "react-router-dom";
import MoviesApp from './pages/MoviesApp'
import Header from './components/Header'
import Footer from './components/Footer'
import ModalLogin from './components/ModalLogin'
import ModalRegistro from './components/ModalRegistro'
import MovieDetails from "./pages/MovieDetails";

// import React from 'react'

function App() {
    
  return (

    <BrowserRouter>
    < Header />
    < Routes>
       <Route path = '/' element= {<MoviesApp />} />
       <Route path = '/promociones' element= { <h1>Promociones</h1>} />
       <Route path = "/movie/details/:id" element= {< MovieDetails />} />
       <Route path = '/salas' element= {<h1>Contacto</h1>} />
       <Route path = '*' element= {<h1>Not Found</h1>} />
    </Routes >
   < ModalLogin />
   < ModalRegistro />
    < Footer />
  </BrowserRouter >



  )
}

export default App
