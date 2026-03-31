import React from "react";
import { useEffect, useState } from "react";
import { fetchPopularMovies } from "./api";
import MovieCard from "./MovieCard";
import { Movie } from "./types";

export default function MoviesList() {
  const [movies, setMovies] = useState<Movie[]>([]);

  useEffect(() => {
    fetchPopularMovies().then(setMovies);
  }, []);

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
}