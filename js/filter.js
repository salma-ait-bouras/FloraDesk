import { chargerDonnees } from "./stockData.js";
import { afficher } from "./ui.js";



export function activerRecherche() {
    const champRecherche = document.getElementById("search");

    if (!champRecherche) return;

    champRecherche.addEventListener("keyup", async function () {
        const plantes = await chargerDonnees();
        const recherche = champRecherche.value.toLowerCase().trim();

        const plantesFiltrees = plantes.filter(function (plante) {
            const nom = (plante.name || "").toLowerCase();
            const nomScientifique = (plante.scientificName || "").toLowerCase();


            if (recherche === "") return true;

            return (
                nom.includes(recherche) ||
                nomScientifique.includes(recherche)

            );
        });

        await afficher(plantesFiltrees);
    });
}

export function trierPlantes(plantes, typeDeTri) {
    const plantesTriees = [...plantes];

    if (typeDeTri === "name-croi") {
        plantesTriees.sort((a, b) => a.name.localeCompare(b.name));
    }

    if (typeDeTri === "name-decroi") {
        plantesTriees.sort((a, b) => b.name.localeCompare(a.name));
    }

    if (typeDeTri === "price-croi") {
        plantesTriees.sort((a, b) => a.price - b.price);
    }

    if (typeDeTri === "price-decroi") {
        plantesTriees.sort((a, b) => b.price - a.price);
    }

    if (typeDeTri === "stock-croi") {
        plantesTriees.sort((a, b) => a.quantity - b.quantity);
    }

    if (typeDeTri === "stock-decroi") {
        plantesTriees.sort((a, b) => b.quantity - a.quantity);
    }

    return plantesTriees;
}
