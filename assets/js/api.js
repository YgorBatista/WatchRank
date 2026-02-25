const API_KEY = '405b16bbbc6e52ae63d3a127e1cdb860';
const BaseURL = 'https://api.themoviedb.org/3';

let genresList = [];

export async function fetchGenres() {
    const response = await fetch(`${BaseURL}/genre/movie/list?api_key=${API_KEY}&language=pt-BR`);
    const data = await response.json();
    genresList = data.genres;
    return genresList;
}

export function getGenre(ids) {
    return ids.map(id => genresList.find(g => g.id === id)?.name).filter(Boolean);
}

// retorna os dados dos filmes para a HOME
export async function fetchMoviesData() {
    const response = await fetch(`${BaseURL}/movie/popular?api_key=${API_KEY}&language=pt-BR`);
    const data = await response.json();

    return data.results.map(movie => ({
        id: movie.id,
        poster: movie.poster_path,
        title: movie.title,
        genres: getGenre(movie.genre_ids),
        rating: movie.vote_average,
        overview: movie.overview,
        releaseDate: movie.release_date
    }));
}

// retorna os dados das series para a HOME
export async function fetchSeriesData() {
    const response = await fetch(`${BaseURL}/tv/popular?api_key=${API_KEY}&language=pt-BR`);
    const data = await response.json();

    return data.results.map(serie => ({
        id: serie.id,
        title: serie.name,
        poster: serie.poster_path,
        genres: getGenre(serie.genre_ids),
        overview: serie.overview,
        releaseDate: serie.first_air_date
    }));
}

// retorna os dados individuais do filme para POST
export async function fetchMovieById(id) {
    const response = await fetch(`${BaseURL}/movie/${id}?api_key=${API_KEY}&language=pt-BR`);
    const movie = await response.json();
    return {
        id: movie.id,
        title: movie.title,
        poster: movie.poster_path,
        genres: movie.genres,
        overview: movie.overview,
        rating: movie.vote_average,
        releaseDate: movie.release_date
    };
}

// retorna os dados individuais da serie para POST
export async function fetchSerieById(id) {
    const response = await fetch(`${BaseURL}/tv/${id}?api_key=${API_KEY}&language=pt-BR`);
    const serie = await response.json();
    return {
        id: serie.id,
        title: serie.name,
        poster: serie.poster_path,
        genres: serie.genres,
        overview: serie.overview,
        rating: serie.vote_average,
        releaseDate: serie.first_air_date,
        seasons: serie.seasons
    };
}

// retorna episódios de uma temporada específica
export async function fetchSeasonEpisodes(serieId, seasonNumber) {
    const response = await fetch(`${BaseURL}/tv/${serieId}/season/${seasonNumber}?api_key=${API_KEY}&language=pt-BR`);
    const data = await response.json();
    return data.episodes || [];
}

// retorna o q foi pesquisado no input

export function SearchUrl({ query, type = 'multi', page = 1 }) {
    const endpoint = type === 'movie' ? 'search/movie' : type === 'tv' ? 'search/tv' : 'search/multi';

    return `${BaseURL}/${endpoint}?api_key=${API_KEY}&query=${encodeURIComponent(query)}&language=pt-BR&page=${page}`;
}
