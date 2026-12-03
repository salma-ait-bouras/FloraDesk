
export function validation() {
    const name = document.getElementById('plant-name');
    const category = document.getElementById('plant-category');
    const exposition = document.getElementById('plant-exposition');
    const quantity = document.getElementById('plant-quantity');
    const prix = document.getElementById('plant-price');
    const image = document.getElementById('plant-image');

    if (!name || !category || !exposition || !quantity || !prix) {
        alert("Veuillez remplir tous les champs obligatoires");
        return;
    }
    if (!/^[A-Za-zÀ-ÿ' -]{2,50}$/.test(name.value)) { alert("Nom invalide"); return; }
    if (!/^(0|[1-9]\d{0,3})$/.test(quantity.value)) { alert("Quantité invalide"); return; }
    if (!/^\d{1,6}(.\d{1,2})?$/.test(prix.value)) { alert("Prix invalide"); return; }
    if (!/^$|^https?:\/\/\S+$/i.test(image.value)) { alert("URL image invalide"); return; }

}


export function ajouter(data) {
    const nouvellePlante = {
        id: 'plt-${data.length + 1}',
        name: document.getElementById('plant-name').value.trim(),
        category: document.getElementById('plant-category').value.trim(),
        exposition: document.getElementById('plant-exposition').value,
        quantity: Number(document.getElementById('plant-quantity').value),
        price: Number(document.getElementById('plant-price').value),
        image: document.getElementById('plant-image').value
    };

    data.push(nouvellePlante);
    document.querySelectorAll(".stockCount").forEach((element) => {
        element.textContent = data.length;
    });
}


