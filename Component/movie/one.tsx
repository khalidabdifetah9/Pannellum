import React from "react";
import Image from "next/image";
import { GetMovies } from "../../utils/getmovies";

const OneMovie = async ({id}) => {
  const res = await GetMovies(`https://api.themoviedb.org/3/movie/${id}`);
  console.log(res.backdrop_path);
  if (!res.success) {
    return <p className="mt-[30vh] text-center ">{res.status_message}</p>;
  }
  console.log("got to find someone");
  return (
    <section className="mt-[12vh] flex space-x-15">
      <div className="w-full h-160 relative">
        <Image
          fill
          src={`https://image.tmdb.org/t/p/w500/${res.backdrop_path}`}
          alt={res.title}
          className="object-cover"
        />
      </div>
      <div>
        <h1 className="text-2xl font-poppins text-white">{res.title}</h1>
      </div>
    </section>
  );
};

export default OneMovie;
