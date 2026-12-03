import {validation,ajouter} from "./modifierData.js"
import{closemodal} from "./ui.js"
import {critique} from "./statistique.js"
import{TUnite} from"./statistique.js"
import {statique} from "./statistique.js"
import{TStock} from "./statistique.js"
import { fetchdata } from "./stockData.js"
import { afficher } from "./ui.js"
import{openmodal} from "./ui.js"


const menuButton = document.querySelector('#menu-toggle');
const sidebar = document.querySelector('#sidebar');

menuButton.addEventListener('click', () => {
  sidebar.classList.toggle('-translate-x-full');
});


const data = await fetchdata("./plants.json")
console.log(data)
async function demarrer() {
  const plants = data;
  afficher(plants);
}


TStock(data)

statique(data)

TUnite(data)

critique(data)

demarrer();

const modal = document.getElementById('modal');
const btnAjouter = document.getElementById("ajou-plant");
const btnAnnuler = document.getElementById("annuler"); 
const btnConfirmer = document.getElementById("confirmer");


openmodal(modal , btnAjouter )
closemodal (modal , btnAnnuler)

btnConfirmer.addEventListener('click', (e) => {
  e.preventDefault()
  validation()
  ajouter(data)
  modal.close()
  afficher(data)
})

// import {afficherMeteo} from "./meteoAPI.js"
// afficherMeteo() 