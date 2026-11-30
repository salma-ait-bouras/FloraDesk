const menuButton = document.querySelector('#menu-toggle');
const sidebar = document.querySelector('#sidebar');

menuButton.addEventListener('click', () => {
    console.log('test')
  sidebar.classList.toggle('-translate-x-full');
});