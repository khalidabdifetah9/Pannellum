export async function GetMovies(){
    const res = fetch('https://api.themoviedb.org/3/movie/11')
    console.log(res)
}

GetMovies();