// import { modifier } from "./modifierData.js"
import {chargerDonnees} from "./stockData.js"

export async function supprimer(id) {
  const data = await chargerDonnees();
  const nouvelleListe = data.filter((plante) => String(plante.id) !== String(id));

  if (nouvelleListe.length === data.length) return;

  localStorage.setItem("data", JSON.stringify(nouvelleListe));
} 

export async function afficher(plantes = null) {
  const liste = document.getElementById("plant-grid");
  if (!liste) return;

  liste.innerHTML = "";

  let listeP = plantes;

  if (plantes === null) {
    listeP = await chargerDonnees();
  }

  if (listeP.length === 0) {
    const message = document.createElement("div");
    message.className = "col-span-full py-10 text-center text-gray-500";

    if (plantes === null) {
      message.textContent = "L'inventaire est vide.";
    } else {
      message.textContent = "Aucune plante ne correspond à ce filtre.";
    }

    liste.appendChild(message);
    return;
  }

  listeP.forEach(function (element) {
    const card = document.createElement("div");
    card.className = "carte rounded-lg bg-white p-3 shadow";
    card.dataset.id = element.id;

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


