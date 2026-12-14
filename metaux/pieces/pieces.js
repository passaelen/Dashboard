
/* =====================================================
   PIECES.JS
   Fonctions communes aux fiches de pièces physiques
   ===================================================== */

document.addEventListener('DOMContentLoaded', function () {

    const lightbox = document.getElementById('imageLightbox');
    const lightboxImage = document.getElementById('lightboxImage');
    const closeButton = document.getElementById('lightboxClose');

    // Vérification de la présence de la galerie
    if (!lightbox || !lightboxImage || !closeButton) return;

    // Fermeture de la fenêtre d'agrandissement
    function closeLightbox() {
        lightbox.classList.remove('is-open');
        lightboxImage.src = '';
        document.body.style.overflow = '';
    }

    // Agrandissement des photographies
    document.querySelectorAll('.zoom-image').forEach(function (button) {

        button.addEventListener('click', function () {
            lightboxImage.src = button.dataset.image;
            lightboxImage.alt = button.dataset.alt || '';

            lightbox.classList.add('is-open');
            document.body.style.overflow = 'hidden';

            closeButton.focus();
        });

    });

    // Fermeture avec le bouton
    closeButton.addEventListener('click', closeLightbox);

    // Fermeture en cliquant sur le fond
    lightbox.addEventListener('click', function (event) {
        if (event.target === lightbox) {
            closeLightbox();
        }
    });

    // Fermeture avec la touche Escape
    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') {
            closeLightbox();
        }
    });

});
