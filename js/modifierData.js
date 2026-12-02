
export function validation () {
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

