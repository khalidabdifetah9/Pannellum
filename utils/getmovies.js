export async function GetMovies(url) {
  const response = await fetch(url, {
    headers: {
      Authorization: `Bearer ${process.env.TMDB_ACCESS_TOKEN}`,
      accept: "application/json",
    },
  });

  const data = await response.json();

  return data;
}

GetMovies();
