// import React from 'react'
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import play from "../images/icon_playcinema.png";
import MovieListCart from "../cart/MovieListCart";
import MovieCart from "../cart/MovieCart";



const MovieDetails = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState();


  const fecthMovies = async () => {

    try{
    const response = await fetch(
      `https://api.themoviedb.org/3/movie/${id}?language=en-US&api_key=fcce835c96d12e0fcb23e6a67acdc5c4`
    );

    const data = await response.json()
    return data
  } catch(error){console.log(error.message)}
  };
  
  useEffect(() => {
    fecthMovies(id)
    .then((data) => setMovie(data))
  }, []);

  console.log(movie)


// const genList = movie.genres.map(gen => gen.name)

  return (

    <>
    
      {movie && (
        <div>
        <div className="container-fluid gx-0">
        
        <div
          className="container-fluid  bg-moviedetail d-flex gx-0 "
          style={{
            backgroundImage: `url(https://image.tmdb.org/t/p/original/${movie.backdrop_path})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="movie-single container-fluid gx-0">
            <div className="container d-flex justify-content-center align-items-center gap-5 text-light baner">
              <div className=" sbanerimg d-flex align-content-center">
                <img
                  className="imgbanerposter"
                  src={`https://image.tmdb.org/t/p/original/${movie.poster_path}`}
                />
              </div>
              <div className="banercontent d-flex flex-column text-center align-content-center">
                <h3 className="detail_title">{movie.title}</h3>
                <p className="slogan">{movie.tagline}</p>
                <span className="play  ">
                  <a href="">
                    {" "}
                    <img className="ico-play" src={play} />
                  </a>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="row py-4 ">
          <div className="col-sm-4">
            <div className="detailmovie">
              <span>TITULO</span>
              <h3>{movie.original_title}</h3>
              <hr />
              <span>DESCRIPCION</span>
              <p>{movie.overview}</p>
              <hr />
              <span>IDIOMA ORIGINAL</span>
              <p>{movie.original_language}</p>
              <hr />
              <span>GENERO</span>
              {movie.genres.map(genr=>(
                <p className="generos" >{genr.name}</p>
              ))

              }
              
   
              <div></div>
            </div>
          </div>
          <div className="col-sm-8">
            <div className="ticketmovie">
              <MovieCart />
              {/* <div className="dayscine d-flex gap-2 justify-content-center flex-wrap
    ">
      <div className="dcine">
      <span className="day">MARTES</span>
      <span>18 JUL 2023</span>
      </div>
      <div className="dcine">
      <span className="day">MIERCOLES</span>
      <span>18 JUL 2023</span>
      </div>
      <div className="dcine">
      <span className="day">VIERNES</span>
      <span>18 JUL 2023</span>
     
            </div>
      <div className="dcine">
      <span className="day">SABADO</span>
      <span>18 JUL 2023</span>
      
      
      </div>
      <div className="dcine">
      <span className="day">DOMINGO</span>
      <span>18 JUL 2023</span>
      
      
      </div>

    </div> */}
              {/* <div className="select py-4">
    <select class="form-select select-cine px-4"  aria-label="Default select example">
  <option selected>SELECCIONE SALA</option>
  <option value="1">One</option>
  <option value="2">Two</option>
  <option value="3">Three</option>
</select>
    </div> */}

           
              
            </div>
          </div>
        </div>
      </div>
      <MovieListCart />
      </div>
      )}
      
    </>
  );
};

export default MovieDetails;
