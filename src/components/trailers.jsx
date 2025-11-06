import React from 'react'

const Trailers = (id) => {
//const [trailers , setTrailers] = useState([])
const fetchMovieVideo = async (id) => {
    
    const URL_VIDEO = 'https://api.themoviedb.org/3/movie/'
        const reponse = await fetch(`${URL_VIDEO}${id}/videos?language=en-US&api_key=fcce835c96d12e0fcb23e6a67acdc5c4`);
        const data = await reponse.json();
        console.log(data.results)
    
        // if (data.videos && data.videos.results) {
        //   const trailer = data.videos.results.find(
        //     (vid) => vid.name === "Official Trailer"
        //   );
        //   setTrailers(trailer ? trailer : data.videos.results[0]);
        // }
        //return data
       // setTrailers(data);
      };
    

      


  return (
    
<h2>Videos</h2>

  )
}

export default Trailers