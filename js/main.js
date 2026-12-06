import { validation, ajouter, modifier } from "./modifierData.js"
import { closemodal } from "./ui.js"
import { critique } from "./statistique.js"
import { TUnite } from "./statistique.js"
import { statique } from "./statistique.js"
import { TStock } from "./statistique.js"
import { afficher, supprimer } from "./ui.js"
import { openmodal } from "./ui.js"
import { activerRecherche, activerFiltreCategorie, activerFiltreCritique, trierPlantes } from "./filter.js"
import { chargerDonnees } from "./stockData.js"

const menuButton = document.querySelector('#menu-toggle');
const sidebar = document.querySelector('#sidebar');

menuButton.addEventListener('click', () => {
  sidebar.classList.toggle('-translate-x-full');
});





afficher();

actualiserStatistiques();

async function actualiserStatistiques() {
  await TStock();
  await statique();
  await TUnite();
  await critique();
}


const modal = document.getElementById('modal');
const formulaire = document.getElementById('plant-form');
const btnAjouter = document.getElementById('ajou-plant');
const btnAnnuler = document.getElementById('annuler');
const liste = document.querySelector("#plant-grid");
const idm = document.getElementById('plant-id')



openmodal(modal, btnAjouter)
closemodal(modal, btnAnnuler)
activerRecherche()
activerFiltreCategorie()
activerFiltreCritique()

const sortSelect = document.getElementById("sort");

if (sortSelect) {
  sortSelect.addEventListener("change", async function () {
    const plantes = await chargerDonnees();
    const plantesTriees = trierPlantes(plantes, sortSelect.value);

    await afficher(plantesTriees);
  });
}

if (formulaire && modal) {
  formulaire.addEventListener('submit', async (e) => {
    e.preventDefault();

    if (!validation()) return;

     if (formulaire.dataset.idModif) {
      if (!confirm("Confirmer la mise à jour de cette plante ?")) return;
      await modifier();
    } else {
      await ajouter();
    }
    await afficher();
    modal.close();
    formulaire.reset();
  });
}

if (liste && modal && formulaire) {
  liste.addEventListener("click", async (event) => {
    const boutonSuppression = event.target.closest(".supp");
    if (boutonSuppression) {
      const carte = boutonSuppression.closest(".carte");
      const id = carte?.dataset.id;

      if (id && confirm("Voulez-vous supprimer cette plante ?")) {
        await supprimer(id);
        await afficher();
        await actualiserStatistiques();
      }
      return;
    }

    const bouton = event.target.closest(".mdf");
    if (!bouton) return;

    await modifier(bouton.dataset.id);
  });
}


// import {afficherMeteo} from "./meteoAPI.js"
// afficherMeteo() 
