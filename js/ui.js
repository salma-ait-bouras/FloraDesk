import { modifier } from "./modifierData.js"
import {chargerDonnees} from "./stockData.js"

function suppression() {
  document.querySelectorAll(".supp").forEach((elementSupp) => {
    elementSupp.addEventListener('click', (e) => {

      e.target.closest(".carte").remove();

      const cartesRestantes = document.querySelectorAll(".carte").length;

      document.querySelectorAll(".stockCount").forEach((element) => {
        element.textContent = cartesRestantes;
      });

    });
  });
}

export async function afficher() {
  const liste = document.getElementById("plant-grid");
  if (!liste) return;

  liste.innerHTML = "";

  let listeP = await chargerDonnees();
  listeP.forEach(function (element) {
    const card = document.createElement("div");
    card.className = "carte rounded-lg bg-white p-3 shadow";

    const nomScientifique =
      element.scientificName || "";

    card.innerHTML = `
      <h3 class="text-sm font-semibold">${element.name}</h3>

      <img
        src="${element.image || ""}"
        alt="${element.name}"
        class="mt-2 h-40 w-full rounded object-cover"
      >

      <p class="mt-2 text-sm text-gray-400">
        ${nomScientifique}
      </p>

      <p class="text-sm">${element.category || ""}</p>
      <p class="text-sm">Quantité : ${element.quantity}</p>
      <p class="text-sm">${element.price} DH</p>
    `;



    const btns = document.createElement("div");
    btns.className = "flex gap-5";


    const boutonSupprimer = document.createElement("button");
    boutonSupprimer.textContent = "Supprimer";
    boutonSupprimer.className =
      "supp mt-3 rounded bg-red-600 px-3 py-1 text-sm text-white";

    // boutonSupprimer.addEventListener("click", function () {
    //   supprimer(element.id);
    // });
    btns.appendChild(boutonSupprimer);


    const boutonmodifier = document.createElement("button");
    boutonmodifier.textContent = "Modifier";
    boutonmodifier.className =
      "mdf mt-3 rounded bg-[#8E9694] px-3 py-1 text-sm text-white";
    boutonmodifier.dataset.id = element.id;
    btns.appendChild(boutonmodifier);

    if (Number(element.quantity) < 5) {
      const ticket = document.createElement("p");
      ticket.textContent = " Stock faible";
      ticket.className = "mb-2 rounded bg-red-100 px-2 py-1 text-sm font-bold text-red-700";
      btns.appendChild(ticket);
    }

    card.appendChild(btns);


    liste.appendChild(card);

    suppression()


  })

}

export function openmodal(modal, button) {
  if (!modal || !button) return;
  button.addEventListener('click', (e) => { modal.showModal() })
}

export function closemodal(modal, button) {
  if (!modal || !button) return;
  button.addEventListener('click', (e) => { modal.close() })
}


