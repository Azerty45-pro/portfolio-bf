// Ouverture et fermeture du menu sur téléphone
const boutonMenu = document.querySelector('.bouton-menu');
const menuPrincipal = document.querySelector('.menu-principal');

if (boutonMenu && menuPrincipal) {
    boutonMenu.addEventListener('click', function () {
        menuPrincipal.classList.toggle('ouvert');
    });
}

// Bouton mode clair / mode sombre
const boutonTheme = document.querySelector('.bouton-theme');

function afficherTexteBoutonTheme() {
    if (!boutonTheme) return;

    if (document.body.classList.contains('mode-clair')) {
        boutonTheme.textContent = '🌙 Mode sombre';
    } else {
        boutonTheme.textContent = '☀️ Mode clair';
    }
}

if (localStorage.getItem('theme') === 'clair') {
    document.body.classList.add('mode-clair');
}

afficherTexteBoutonTheme();

if (boutonTheme) {
    boutonTheme.addEventListener('click', function () {
        document.body.classList.toggle('mode-clair');

        if (document.body.classList.contains('mode-clair')) {
            localStorage.setItem('theme', 'clair');
        } else {
            localStorage.setItem('theme', 'sombre');
        }

        afficherTexteBoutonTheme();
    });
}

// Apparition progressive des blocs pendant le défilement
const blocsAnimes = document.querySelectorAll('.animation-defilement');

function afficherBlocsAuDefilement() {
    for (let bloc of blocsAnimes) {
        const positionBloc = bloc.getBoundingClientRect().top;
        const hauteurEcran = window.innerHeight;

        if (positionBloc < hauteurEcran - 80) {
            bloc.classList.add('visible');
        }
    }
}

window.addEventListener('scroll', afficherBlocsAuDefilement);
window.addEventListener('load', afficherBlocsAuDefilement);

// Formulaire simple : empêche le rechargement de la page
const formulaireContact = document.querySelector('.formulaire-contact');

if (formulaireContact) {
    formulaireContact.addEventListener('submit', function (event) {
        event.preventDefault();
        alert('Message non envoyé : ce formulaire est une maquette front-end.');
    });
}
