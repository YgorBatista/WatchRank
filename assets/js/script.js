import { fetchGenres, fetchMoviesData, fetchSeriesData } from './API.js';

async function init() {
    await fetchGenres();

    const movies = await fetchMoviesData();
    const series = await fetchSeriesData();

    console.log('Filmes:', movies);
    console.log('Séries:', series);

    mountMoviesPosters(movies);
    mountSeriesPosters(series);
}

function mountMoviesPosters(movies) {
    const popularMoviesContainer = document.querySelector('#popular-movies');

    popularMoviesContainer.innerHTML = '';

    movies.forEach(movie => {
        const movieElement = document.createElement('div');
        movieElement.classList.add('movie');

        const moviePoster = document.createElement('img');
        moviePoster.src = `https://image.tmdb.org/t/p/w200${movie.poster}`;
        moviePoster.classList.add('movie-poster');

        movieElement.appendChild(moviePoster);

        popularMoviesContainer.appendChild(movieElement);
    });
}

function mountSeriesPosters(series) {
    const popularSeriesContainer = document.querySelector('#popular-series');

    popularSeriesContainer.innerHTML = '';

    series.forEach(serie => {
        const serieElement = document.createElement('div');
        serieElement.classList.add('serie');

        const seriePoster = document.createElement('img');
        seriePoster.src = `https://image.tmdb.org/t/p/w200${serie.poster}`;
        seriePoster.classList.add('serie-poster');

        serieElement.appendChild(seriePoster);

        popularSeriesContainer.appendChild(serieElement);
    });
}
init();
