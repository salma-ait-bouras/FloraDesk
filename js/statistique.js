import {chargerDonnees} from "./stockData.js"


export async function TStock() {
    const dataS = await chargerDonnees();
    document.querySelectorAll(".stockCount").forEach(function (element) {
        element.textContent = dataS.length;
    });

}

export async function statique() {
    const data = await chargerDonnees();
    const quantiteTotale = data.reduce(function (total, plant) {
        return total + Number(plant.quantity);
    }, 0);

    const valeurTotale = data.reduce(function (total, plant) {
        return total + Number(plant.quantity) * Number(plant.price);
    }, 0);


    const test = document.getElementById("kpi-units")
    if (!test) return
    test.textContent = quantiteTotale;
    document.querySelector("#kpi-value").textContent = valeurTotale + " DH";

}

export async function TUnite() {
    const dataS = await chargerDonnees();
    const kpiRefs = document.getElementById("kpi-refs");
    if (!kpiRefs) return;

    const plantsInStock = dataS.filter(function (plant) {
        return plant.quantity > 0;
    });

    const categories = plantsInStock.reduce(function (list, plant) {
        if (list.includes(plant.category) === false) {
            list.push(plant.category);
        }

        return list;
    }, []);

    kpiRefs.textContent = categories.length;
}

export async function critique() {
    const dataS = await chargerDonnees();
    const kpiCritique = document.getElementById("kpi-critique");
    if (!kpiCritique) return;

    const plantsInStock = dataS.filter(function (plant) {
        return plant.quantity <= 5;
    });

    kpiCritique.textContent = plantsInStock.length;
}
