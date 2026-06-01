// Script para exibir os resultados da busca, usando os dados da API e controlando a paginação

import { SearchUrl } from './api.js';

const resultsEl = document.querySelector('#results');
const loadMore = document.querySelector('#load-more');
const resultsOf = document.querySelector('.results-of');

//  Controles de busca na página de resultados
const search = document.querySelector('input');
const searchBtn = document.querySelector('#search-btn');
const filterBtn = document.querySelectorAll('.filter-btn');

// pegar parametros da URL
const params = new URLSearchParams(window.location.search);
// pegar a busca
let query = params.get('query');

//  pega o type, se nao tiver, coloca multi
let type = params.get('type') || 'multi';
let currentFilter = type;

// page inicial
let currentPage = 1;

// Se não houver resultados
!query ? resultsEl.textContent : 'Nenhuma busca informada.';

//  Preenche o input com a busca atual e ativa filtros
if (search && query) {
    search.value = query;
}
filterSection();

//
//                    // executar a busca baseado na query
//

//  CLICK DO SEARCH
searchBtn.addEventListener('click', () => {
    const newQuery = search.value.trim();
    const page = 1;

    if (!newQuery) return;

    const newParams = new URLSearchParams({
        query: newQuery,
        type: currentFilter,
        page
    });

    window.location.href = `search-results.html?${newParams.toString()}`;
});

//  BOTAO ENTER
search.addEventListener('keydown', event => {
    if (event.key === 'Enter') {
        searchBtn.click();
    }
});

loadMore.addEventListener('click', () => {
    currentPage++;
    Render();
});
//  EXIBIR A BUSCA NA TELA
resultsOf.textContent = query;

// exibe o resultado da busca
async function Render() {
    const url = SearchUrl({ query, type, page: currentPage });

    const response = await fetch(url);
    const data = await response.json();
    const resultsItemPerPage = data.results;

    // Esconde o botão se não houver mais resultados
    if (!resultsItemPerPage || resultsItemPerPage.length === 0 || currentPage >= data.total_pages) {
        loadMore.style.display = 'none';
    } else {
        loadMore.style.display = '';
    }
    const newCards = [];

    resultsItemPerPage.forEach(item => {
        const card = createCard(item);
        if (card) {
            resultsEl.appendChild(card);
            newCards.push(card);
        }
    });

    // animação para os cards
    gsap.from(newCards, { opacity: 0, y: 40, scale: 0.95, duration: 0.6, stagger: 0.08, ease: 'back.out(1.7)' });
}
// Cria os cards dos resultados
function createCard(item) {
    const mediaType = item.media_type || type;

    if (mediaType === 'person') return null;

    const title = item.title || item.name || `Sem titulo`;
    const FALLBACK_IMG = '/assets/img/no-image.png';
    const poster = item.poster_path ? `https://image.tmdb.org/t/p/w200${item.poster_path}` : FALLBACK_IMG;

    const link = document.createElement('a');
    link.className = 'movie-card';
    link.href = mediaType === 'movie' ? `movie-page.html?type=movie&id=${item.id}` : `serie-page.html?type=serie&id=${item.id}`;
    const img = document.createElement('img');
    img.src = poster;
    link.appendChild(img);

    const p = document.createElement('p');
    p.textContent = title;
    link.appendChild(p);

    return link;
}
Render();

//  FILTROS (sincroniza com a URL e permite trocar)
function filterSection() {
    filterBtn.forEach(btn => {
        const text = btn.textContent.trim().toLowerCase();
        if (text === 'todos' && currentFilter === 'multi') btn.classList.add('selected');
        if (text === 'filmes' && currentFilter === 'movie') btn.classList.add('selected');
        if (text === 'series' && currentFilter === 'tv') btn.classList.add('selected');

        btn.addEventListener('click', () => {
            filterBtn.forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');

            switch (text) {
                case 'todos':
                    currentFilter = 'multi';
                    break;
                case 'filmes':
                    currentFilter = 'movie';
                    break;
                case 'series':
                    currentFilter = 'tv';
                    break;
            }
        });
    });
}
