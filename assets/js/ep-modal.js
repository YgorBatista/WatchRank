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
    // se o modal ja foi iniciado, nao adiciona os events
    if (modalInitialized) return;
    modalInitialized = true;

    epModal.addEventListener('click', e => {
        if (e.target === epModal) {
            epModal.close();
        }
    });

    closeEp.addEventListener('click', () => {
        epModal.close();
    });

    epModal.addEventListener('close', () => {
        document.body.style.overflow = '';
    });
}
// ABRIR MODAL
export function openModal(ep) {
    if (!epModal) return;
    initModal();
    // TITLE
    title.textContent = ep.name;
    // SINPOSE
    overview.textContent = ep.overview || 'sinpose nao disponivel.';
    //AVALIACAO
    rating.textContent = Number(ep.vote_average).toFixed(1);
    // IMAGEM DO EP
    img.src = ep.still_path ? `https://image.tmdb.org/t/p/w500${ep.still_path}` : '';

    epModal.showModal();
    document.body.style.overflow = 'hidden';

    gsap.fromTo(epModal, { opacity: 0 }, { opacity: 1, duration: 0.3, delay: 0.25, ease: 'power2.out' });
}
// FECHAR MODAL
export function closeModal() {
    epModal.close();
    document.body.style.overflow = '';
}
