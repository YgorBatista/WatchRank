// cria os elementos dos filmes e séries populares na home, usando os dados da API

import { fetchGenres, fetchMoviesData, fetchSeriesData } from './api.js';

const homeTitle = document.querySelector('#home-lists h1');
const homeDescription = document.querySelector('#home-lists p');
const popularMoviesContainer = document.querySelector('#popular-movies');
const popularSeriesContainer = document.querySelector('#popular-series');

gsap.from(homeTitle, { opacity: 0, y: 40, duration: 1, ease: 'power2.out' });
gsap.from(homeDescription, { opacity: 0, y: 20, duration: 1, delay: 0.5, ease: 'power2.out' });

async function init() {
    await fetchGenres();

    const movies = await fetchMoviesData();
    const series = await fetchSeriesData();
    mountMoviesPosters(movies);
    mountSeriesPosters(series);
}
const BASE_IMG_URL = 'https://image.tmdb.org/t/p/w300';
const FALLBACK_IMG = '/assets/img/no-image.png';

function getPostUrl(posterPath) {
    return posterPath ? `${BASE_IMG_URL}${posterPath}` : FALLBACK_IMG;
}

function mountMoviesPosters(movies) {
    popularMoviesContainer.innerHTML = '';

    movies.forEach(movie => {
        const movieElement = document.createElement('a');
        movieElement.id = movie.id;
        movieElement.href = `movie-page.html?type=movie&id=${movie.id}`;
        movieElement.classList.add('movie');

        const moviePoster = document.createElement('img');
        moviePoster.src = getPostUrl(movie.poster);
        moviePoster.classList.add('movie-poster');

        movieElement.appendChild(moviePoster);

        popularMoviesContainer.appendChild(movieElement);
    });

    gsap.killTweensOf('.movie');
    gsap.from('.movie', { opacity: 0, y: 40, scale: 0.95, duration: 0.6, stagger: 0.08, ease: 'power2.out' });
}

function mountSeriesPosters(series) {
    popularSeriesContainer.innerHTML = '';

    series.forEach(serie => {
        const serieElement = document.createElement('a');
        serieElement.id = serie.id;
        serieElement.href = `serie-page.html?type=serie&id=${serie.id}`;
        serieElement.classList.add('serie');

        const seriePoster = document.createElement('img');
        seriePoster.src = getPostUrl(serie.poster);
        seriePoster.classList.add('serie-poster');

        serieElement.appendChild(seriePoster);

        popularSeriesContainer.appendChild(serieElement);
    });
    gsap.killTweensOf('.serie');
    gsap.from('.serie', { opacity: 0, y: 40, scale: 0.95, duration: 0.6, stagger: 0.08, delay: 0.3, ease: 'power2.out' });
}
init();
