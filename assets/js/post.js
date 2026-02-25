// Script para exibir detalhes do filme ou série selecionada, usando os dados da API

import { fetchMovieById, fetchSerieById, fetchSeasonEpisodes, getGenre } from './api.js';
import { openModal } from './ep-modal.js';

const titleMovie = document.querySelector('#titleMovie');
const overviewMovie = document.querySelector('#overviewMovie');
const ratingMovie = document.querySelector('#ratingMovie');
const releaseDateMovie = document.querySelector('#releaseDateMovie');
const posterMovie = document.querySelector('#posterMovie');
const genresMovie = document.querySelector('#genresMovie');
const infoSerie = document.querySelector('.info-text');
const titleSerie = document.querySelector('#titleSerie');
const overviewSerie = document.querySelector('#overviewSerie');
const releaseDateSerie = document.querySelector('#releaseDateSerie');
const ratingSerie = document.querySelector('#ratingSerie');
const posterSerie = document.querySelector('#posterSerie');

const container = document.querySelector('#seasons-container');
const genres = document.querySelector('#genres');

const BASE_IMG_URL = 'https://image.tmdb.org/t/p/w300';
const FALLBACK_IMG = '/assets/img/no-image.png';

function getPostUrl(posterPath) {
    return posterPath ? ` ${BASE_IMG_URL}${posterPath}` : FALLBACK_IMG;
}
async function initPost() {
    // CODIGO PARA EXIBIR O FILME SELECIONADO
    //

    // Função para renderizar filme

    function renderMovie(movie) {
        titleMovie.textContent = movie.title;
        overviewMovie.textContent = movie.overview || 'Sinopse não disponível.';
        ratingMovie.textContent = `Avaliação: ${Number(movie.rating).toFixed(1)}`;
        releaseDateMovie.textContent = `Data de lançamento: ${movie.releaseDate}`;

        // Exibir poster
        posterMovie.innerHTML = '';

        const posterImg = document.createElement('img');
        posterImg.src = getPostUrl(movie.poster);
        posterMovie.appendChild(posterImg);

        // Exibir gêneros
        if (movie.genres?.length) {
            genresMovie.textContent = movie.genres.map(g => g.name).join(', ');
        }
    }
    gsap.from('#posterMovie', { opacity: 0, y: -50, duration: 1, ease: 'power2.out' });
    gsap.from('.movie-info', { opacity: 0, y: 50, duration: 1, delay: 0.4, ease: 'power2.out' });
    gsap.from('.rating-release', { opacity: 0, y: 50, duration: 1, delay: 0.6, ease: 'power2.out' });

    //  CODIGO PARA RENDERIZAR A SERIE SELECIONADA
    //  Função para renderizar série

    function renderSerie(serie) {
        titleSerie.textContent = serie.title;
        overviewSerie.textContent = serie.overview;
        overviewSerie;
        ratingSerie.textContent = `Avaliação: ${Number(serie.rating).toFixed(1)}`;
        releaseDateSerie.textContent = `Estreia: ${String(serie.releaseDate).slice(0, 4)}`;

        // Exibir poster serie
        posterSerie.innerHTML = '';

        const posterImg = document.createElement('img');
        posterImg.src = getPostUrl(serie.poster);

        posterSerie.appendChild(posterImg);

        // Exibir gêneros
        if (serie.genres?.length) {
            genres.textContent = serie.genres.map(g => g.name).join(', ');
        }

        // Renderizar temporadas
        if (serie.seasons && serie.seasons.length > 0) {
            renderSeasons(serie.seasons, serie.id);
        }

        gsap.from(posterSerie, { opacity: 0, y: -50, duration: 1, ease: 'power2.out' });
        gsap.from(infoSerie, { opacity: 0, y: 50, duration: 1, delay: 0.4, ease: 'power2.out' });
        gsap.from(container, { opacity: 0, y: -10, duration: 1, delay: 0.7, ease: 'power2.out' });
    }

    async function renderSeasons(seasons, serieId) {
        container.innerHTML = '';

        // Filtrar temporadas reais (ignorar especiais - season 0)
        const realSeasons = seasons.filter(s => s.season_number > 0);

        // for descritivo para melhorar o entendimento do loop, ao inves de usar:
        // for (let i =0; i < realseason.length; i++)

        for (const season of realSeasons) {
            // Buscar episódios da temporada
            const episodes = await fetchSeasonEpisodes(serieId, season.season_number);

            // exibir título da temporada
            const seasonTitle = document.createElement('h3');
            seasonTitle.textContent = `Temporada ${String(season.season_number).padStart(2, '0')}`;
            container.appendChild(seasonTitle);
            gsap.from(seasonTitle, { opacity: 0, duration: 1, delay: 1, ease: 'power.out' });

            // Criar container dos episódios
            const episodesDiv = document.createElement('div');
            episodesDiv.classList.add('ep-wrap');

            // caracteristica dos botoes ep
            episodes.forEach(ep => {
                const epLink = document.createElement('button');
                epLink.type = 'button';
                epLink.href = '#';
                epLink.textContent = `${String(ep.episode_number).padStart(2, '0')} ${Number(ep.vote_average).toFixed(1)}  `;

                // mudar a cor de acordo com a avaliaçao
                if (ep.vote_average == 10) {
                    epLink.style.backgroundColor = '#0c78ae';
                } else if (ep.vote_average >= 8) {
                    epLink.style.backgroundColor = '#044704';
                } else if (ep.vote_average >= 7) {
                    epLink.style.backgroundColor = '#1dc91a';
                } else if (ep.vote_average >= 5) {
                    epLink.style.backgroundColor = '#d79224';
                } else {
                    epLink.style.backgroundColor = '#970f0a';
                }

                // modal dos eps
                epLink.addEventListener('click', el => {
                    openModal(ep);
                    el.preventDefault();
                });

                episodesDiv.appendChild(epLink);

                // Adicionar separador entre episódios (exceto o último)
            });

            container.appendChild(episodesDiv);
            gsap.fromTo(episodesDiv.children, { opacity: 0, y: 20 }, { opacity: 1, y: 10, duration: 0.4, stagger: 0.05, delay: 1, ease: 'back.out(1.7)' });
        }
    }

    // mudar a cor de acordo com a avaliaçao

    // Pegar parâmetros da URL
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    const type = params.get('type');

    if (!id || !type) {
        console.error('ID ou tipo não fornecido na URL');
        return;
    }

    try {
        if (type === 'movie') {
            const data = await fetchMovieById(id);
            renderMovie(data);
        } else if (type === 'serie') {
            const data = await fetchSerieById(id);
            renderSerie(data);
        }
    } catch (error) {
        console.error('Erro ao buscar dados:', error);
    }
}

initPost();
