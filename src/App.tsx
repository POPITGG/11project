import React from "react";
import MoviesList from "./features/movies/MoviesList";

function App() {
  return (
    <div className="bg-gray-900 min-h-screen">
      <h1 className="text-white text-3xl p-4">🎬 Movie Explorer</h1>
      <MoviesList />
    </div>
  );
}

export default App;