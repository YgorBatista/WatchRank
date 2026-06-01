// cria os elementos dos filmes e séries populares na home, usando os dados da API

// anima a entrada dos elementos na tela usando GSAP
import { fetchGenres, fetchMoviesData, fetchSeriesData } from './api.js';

const homeTitle = document.querySelector('#home-lists h1');
const homeDescription = document.querySelector('#home-lists p');
const popularMoviesContainer = document.querySelector('#popular-movies');
const popularSeriesContainer = document.querySelector('#popular-series');

gsap.from(homeTitle, { opacity: 0, y: 40, duration: 0.8, ease: 'power2.out' });
gsap.from(homeDescription, { opacity: 0, y: 10, duration: 0.8, delay: 1, ease: 'power2.out' });

// inicia a pagina. primeiro espera o generos para que possam ser usados, depois busca os filmes e series e monta os elementos na tela
async function init() {
    await fetchGenres();

    const movies = await fetchMoviesData();
    const series = await fetchSeriesData();
    mountMoviesPosters(movies);
    mountSeriesPosters(series);
}

// armazena IMG
const BASE_IMG_URL = 'https://image.tmdb.org/t/p/w300';
const FALLBACK_IMG = '/assets/img/no-image.png';

// tendo como base as variaveis acima, cria a url completa para o poster, ou retorna a imagem de fallback caso o poster seja nulo
function getPostUrl(posterPath) {
    return posterPath ? `${BASE_IMG_URL}${posterPath}` : FALLBACK_IMG;
}
// exibir a lista de filmes ba home, usando GSAP
function mountMoviesPosters(movies) {
    popularMoviesContainer.innerHTML = '';

    movies.forEach(movie => {
        // elemento para redirecionar para a pagina do filme
        const movieElement = document.createElement('a');
        movieElement.id = movie.id;
        movieElement.href = `movie-page.html?type=movie&id=${movie.id}`;
        movieElement.classList.add('movie');

        // elemento para exibir a imagem do poster do filme
        const moviePoster = document.createElement('img');
        moviePoster.src = getPostUrl(movie.poster);
        moviePoster.classList.add('movie-poster');
        movieElement.appendChild(moviePoster);
        popularMoviesContainer.appendChild(movieElement);
    });
    // killTweensof para evitar que a animação aconteça toda vez que a função for chamada
    gsap.killTweensOf('.movie');
    gsap.from('.movie', { opacity: 0, y: 40, scale: 0.95, duration: 0.6, stagger: 0.08, ease: 'power2.out' });
}
// exibir a lista de series na home, usando GSAP
function mountSeriesPosters(series) {
    popularSeriesContainer.innerHTML = '';

    series.forEach(serie => {
        // elemento para redirecionar para a pagina da serie
        const serieElement = document.createElement('a');
        serieElement.id = serie.id;
        serieElement.href = `serie-page.html?type=serie&id=${serie.id}`;
        serieElement.classList.add('serie');

        // elemento para exibir a imagem do poster da serie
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
