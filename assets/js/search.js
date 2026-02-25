const search = document.querySelector('input');
const searchBtn = document.querySelector('#search-btn');
const filterBtn = document.querySelectorAll('.filter-btn');

let currentFilter = 'multi';

filterSection();

// CLICK DO SEARCH
searchBtn.addEventListener('click', async () => {
    const query = search.value.trim();
    const page = 1;

    if (!query) return;

    const params = new URLSearchParams({
        query,
        type: currentFilter,
        page
    });

    window.location.href = `search-results.html?${params.toString()}`;
});

// BOTAO ENTER
search.addEventListener('keydown', event => {
    if (event.key === 'Enter') {
        searchBtn.click();
    }
});

// FILTROS
function filterSection() {
    filterBtn.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtn.forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');

            const text = btn.textContent.trim().toLowerCase();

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
