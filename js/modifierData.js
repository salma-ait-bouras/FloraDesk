import {chargerDonnees} from "./stockData.js"


export function validation() {
    const name = document.getElementById('plant-name');
    const category = document.getElementById('plant-category');
    const exposition = document.getElementById('plant-exposition');
    const quantity = document.getElementById('plant-quantity');
    const prix = document.getElementById('plant-price');
    const image = document.getElementById('plant-image');

    const messageQiantity = document.getElementById('quantity-error')
    const messageName = document.getElementById('name-error')
    const messagePrix = document.getElementById('price-error')
    const messageImage = document.getElementById('image-error')
    const messageExposition = document.getElementById('exposition-error')
    const messageCategory = document.getElementById('category-error')

    const expositions = ["Plein soleil","Mi-ombre","Ombre","Lumière indirecte"]
    const categorys = ["Plante d'intérieur","Aromatique","Arbre fruitier","Succulente","Plante ornementale"]

    if (!name || !category || !exposition || !quantity || !prix) {
        return false;
    }
    if (!/^[A-Za-zÀ-ÿ' -]{2,50}$/.test(name.value)) {messageName.textContent = "nom invalide"; return}
    if (!/^(0|[1-9]\d{0,3})$/.test(quantity.value)) {messageQiantity.textContent = "quantite invalide"; return}
    if (!/^\d{1,6}(.\d{1,2})?$/.test(prix.value)) {messagePrix.textContent = "prix invalide"; return}
    if (!/^$|^https?:\/\/\S+$/i.test(image.value)) {messageImage.textContent = "URL image invalide"; return}
    if (!expositions.includes(exposition.value)) {messageExposition.textContent = "selectioner une option "; return}
    if (!categorys.includes(category.value)) {messageCategory.textContent = "selectioner une option"; return}
    return true;
}


export async function ajouter() {
    const nouvellePlante = {
        id: `plt-${Date.now()}`,
        name: document.getElementById('plant-name').value.trim(),
        category: document.getElementById('plant-category').value.trim(),
        exposition: document.getElementById('plant-exposition').value,
        quantity: Number(document.getElementById('plant-quantity').value),
        price: Number(document.getElementById('plant-price').value),
        image: document.getElementById('plant-image').value
    };


    let data = await chargerDonnees();

    data.push(nouvellePlante);

    localStorage.setItem("data", JSON.stringify(data));

    document.querySelectorAll(".stockCount").forEach((element) => {
        element.textContent = data.length;
    });
}
export async function modifier(id) {
    const modal = document.getElementById("modal");
    const formulaire = document.getElementById("plant-form");
    const nom = document.getElementById("plant-name");
    const categorie = document.getElementById("plant-category");
    const exposition = document.getElementById("plant-exposition");
    const quantite = document.getElementById("plant-quantity");
    const prix = document.getElementById("plant-price");
    const image = document.getElementById("plant-image");
    const idm = document.getElementById("plant-id");

    const data = await chargerDonnees();

    if (id !== undefined) {
        const planteTrouvee = data.find(
            (plante) => String(plante.id) === String(id)
        );

        if (!planteTrouvee) return;

        idm.value = planteTrouvee.id;
        nom.value = planteTrouvee.name;
        categorie.value = planteTrouvee.category;
        exposition.value = planteTrouvee.exposition || "";
        quantite.value = planteTrouvee.quantity;
        prix.value = planteTrouvee.price;
        image.value = planteTrouvee.image || "";

        formulaire.dataset.idModif = planteTrouvee.id;
        modal.showModal();
        return;
    }

    const planteAModifier = data.find(
        (plante) => String(plante.id) === formulaire.dataset.idModif
    );

    if (!planteAModifier) return;

    planteAModifier.name = nom.value.trim();
    planteAModifier.category = categorie.value;
    planteAModifier.exposition = exposition.value;
    planteAModifier.quantity = Number(quantite.value);
    planteAModifier.price = Number(prix.value);
    planteAModifier.image = image.value;

    localStorage.setItem("data", JSON.stringify(data));
    delete formulaire.dataset.idModif;

    return data;
}
