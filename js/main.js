const menuButton = document.querySelector('#menu-toggle');
const sidebar = document.querySelector('#sidebar');

menuButton.addEventListener('click', () => {
  sidebar.classList.toggle('-translate-x-full');
});


import { fetchdata } from "./stockData.js";
const data= await fetchdata("./plants.json")
import { afficher } from "./ui.js";

async function demarrer() {
  const plants = data;
  afficher(plants);
}

demarrer();

import{TStock} from "./statistique.js"
TStock(data)

 import {statique} from "./statistique.js"
 statique(data)

 import{TUnite} from"./statistique.js"
 TUnite(data)

 import {critique} from "./statistique.js"
 critique(data)

