let epModal, title, overview, rating, img, closeEp;
let modalInitialized = false;

epModal = document.querySelector('dialog');
title = document.querySelector('.modal-title');
overview = document.querySelector('.modal-overview');
rating = document.querySelector('.modal-rating');
img = document.querySelector('.modal-img');
closeEp = document.querySelector('.close-ep');
if (closeEp) closeEp.type = 'button';

// o init modal funciona para adicionar apenas uma vez os event listeners
function initModal() {
    if (!epModal || !closeEp) return;

    modalInitialized ? true : false;

    // fecha o modal caso o click seja fora do conteudo
    epModal.addEventListener('click', e => {
        if (e.target === epModal) {
            epModal.close();
        }
    });

    // fecha o modal caso o click seja no botao de fechar
    closeEp.addEventListener('click', () => {
        epModal.close();
    });

    // por padrao o dialog nao tem scroll, entao quando ele for fechado, o scroll volta
    epModal.addEventListener('close', () => {
        document.body.style.overflow = '';
    });
}
// ABRE MODAL e exibe os dados referentes ao ep
export function openModal(ep) {
    if (!epModal) return;

    initModal();

    title.textContent = ep.name;
    overview.textContent = ep.overview || 'sinpose nao disponivel.';
    rating.textContent = Number(ep.vote_average).toFixed(1);
    img.src = ep.still_path ? `https://image.tmdb.org/t/p/w500${ep.still_path}` : '';

    epModal.showModal();
    document.body.style.overflow = 'hidden';

    gsap.fromTo(epModal, { opacity: 0 }, { opacity: 1, duration: 0.3, delay: 0.25, ease: 'power2.out' });
}
