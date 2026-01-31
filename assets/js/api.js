const APIKey = '405b16bbbc6e52ae63d3a127e1cdb860';
const BaseURL = 'https://api.themoviedb.org/3';

let genresList = [];

export async function fetchGenres() {
    const response = await fetch(`${BaseURL}/genre/movie/list?api_key=${APIKey}&language=pt-BR`);
    const data = await response.json();
    genresList = data.genres;
    return genresList;
}

export function getGenre(ids) {
    return ids.map(id => genresList.find(g => g.id === id)?.name).filter(Boolean);
}

export async function fetchMoviesData() {
    const response = await fetch(`${BaseURL}/movie/popular?api_key=${APIKey}&language=pt-BR`);
    const data = await response.json();

    return data.results.map(movie => ({
        poster: movie.poster_path,
        title: movie.title,
        genres: getGenre(movie.genre_ids),
        rating: movie.vote_average,
        overview: movie.overview,
        releaseDate: movie.release_date
    }));
}

export async function fetchSeriesData() {
    const response = await fetch(`${BaseURL}/tv/popular?api_key=${APIKey}&language=pt-BR`);
    const data = await response.json();

    return data.results.map(serie => ({
        title: serie.name,
        poster: serie.poster_path,
        genres: getGenre(serie.genre_ids),
        overview: serie.overview,
        rating: serie.vote_average,
        releaseDate: serie.first_air_date
    }));
}
