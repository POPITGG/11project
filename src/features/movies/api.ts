import axios from "axios";
import { Movie } from "./types";

const API_KEY = "033dfa765d198331cd54976ccea2f799";

export const fetchPopularMovies = async (): Promise<Movie[]> => {
  const res = await axios.get(
    `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}`
  );
  return res.data.results;
};
