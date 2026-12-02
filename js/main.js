const menuButton = document.querySelector('#menu-toggle');
const sidebar = document.querySelector('#sidebar');

menuButton.addEventListener('click', () => {
  sidebar.classList.toggle('-translate-x-full');
});


import { fetchdata } from "./stockData.js";
import { afficher } from "./ui.js";

async function demarrer() {
  const plants = await fetchdata("./plants.json");
  afficher(plants);
}

demarrer();

