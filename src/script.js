const botaoMenu = document.querySelector('.btn-mobile');
const menu = document.querySelector('.nav-links');

botaoMenu.addEventListener('click', () => {
    menu.classList.toggle('aberto');
});

menu.addEventListener('click', () => {
    menu.classList.remove('aberto');
});