import React from "react";
import Image from "next/image";
import Link from "next/link";
import { GetMovies } from "../../utils/getmovies";
const MoviePage = async () => {
  const data = await GetMovies("https://api.themoviedb.org/3/movie/popular");
  const Movies = data.results
  return (
    <section className="grid mt-[15vh] grid-cols-4 gap-8">
      {Movies.map((movie, index) => (
        <Link
          href={`/movies/${movie.id}`}
          className="w-full rounded-xl"
          key={index}
        >
          <div className="relative w-full h-70">
            <Image
              fill
              src={`https://image.tmdb.org/t/p/w500/${movie.poster_path}`}
              alt={movie.title}
              className="object-cover"
            />
          </div>
          <h1 className="text-2xl font-poppins text-white">{movie.title}</h1>
        </Link>
      ))}
    </section>
  );
};

export default MoviePage;
