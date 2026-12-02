export function TStock(dataS){
    document.querySelectorAll(".stockCount").forEach(function (element) {
    element.textContent = dataS.length;
    });

}

export function statique(data){
    const quantiteTotale = data.reduce(function (total, plant) {
    return total + Number(plant.quantity);
    }, 0);

    const valeurTotale = data.reduce(function (total, plant) {
    return total + Number(plant.quantity) * Number(plant.price);
    }, 0);


    const test = document.getElementById("kpi-units")
    if(!test) return
    test.textContent = quantiteTotale;
    document.querySelector("#kpi-value").textContent = valeurTotale + " DH"; 

}

export function TUnite(data){
    const kpiRefs = document.getElementById("kpi-refs");
    if (!kpiRefs) return;

    const plantsInStock = data.filter(function (plant) {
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

export function  critique (data){
    const kpiCritique = document.getElementById("kpi-critique");
    if (!kpiCritique) return;
    
    const plantsInStock = data.filter(function (plant) {
    return plant.quantity <=5;
    });

    kpiCritique.textContent = plantsInStock.length;
}
