export async function fetchdata(data){
    try{
        const dataplants = await fetch(data);
        if(!dataplants.ok){
            throw new Error("Erreur");
        }
        const plants = await dataplants.json();
            return plants.plants;

    }catch(error){
        console.error(error.message);
    }
}


export async function chargerDonnees() {
    const donneesSauvegardees = localStorage.getItem("data");
    let data;

    if (donneesSauvegardees !== null) {
        data = JSON.parse(donneesSauvegardees);
    } else {
        data = (await fetchdata("./plants.json")) || [];
        localStorage.setItem("data", JSON.stringify(data));
    }

    return data;
}