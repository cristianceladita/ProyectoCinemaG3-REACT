export const Apitrailers = () => {

    const fetchTrailes = async (id) => {
        const API_URL = "https://api.themoviedb.org/3";
  const API_KEY = "4f5f43495afcc67e9553f6c684a82f84";


        const { data } = await axios.get(`${API_URL}/movie/${id}`, {
          params: {
            api_key: API_KEY,
            append_to_response: "videos",
          },
        });
    
        // if (data.videos && data.videos.results) {
        //   const trailer = data.videos.results.find(
        //     (vid) => vid.name === "Official Trailer"
        //   );
        //  setTrailer(trailer ? trailer : data.videos.results[0]);
        }
   return data;
        //setMovie(data);
      };