import React from "react";
import { Movie } from "./types";

export default function MovieCard({ movie }: { movie: Movie }) {
  return (
    <div className="bg-gray-800 p-2 rounded">
      <img
        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        alt={movie.title}
      />
      <h2 className="text-white text-sm mt-2">{movie.title}</h2>
    </div>
  );
}