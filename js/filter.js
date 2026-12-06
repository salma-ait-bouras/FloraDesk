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
