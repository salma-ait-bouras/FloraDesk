async function trouverVille(ville) {
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(ville)}&count=1&language=fr`;
    const reponse = await fetch(url);

    if (!reponse.ok) {
        throw new Error("Ville introuvable");
    }

    const donnees = await reponse.json();

    if (!donnees.results || donnees.results.length === 0) {
        throw new Error("Ville introuvable");
    }

    return donnees.results[0];
}

async function chargerMeteo(ville) {
    const lieu = await trouverVille(ville);
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lieu.latitude}&longitude=${lieu.longitude}&current=temperature_2m,wind_speed_10m,precipitation&daily=precipitation_probability_max&timezone=auto`;
    const reponse = await fetch(url);

    if (!reponse.ok) {
        throw new Error("Erreur météo");
    }

    const donnees = await reponse.json();

    return {
        temperature: donnees.current.temperature_2m,
        vent: donnees.current.wind_speed_10m,
        pluie: donnees.current.precipitation,
        probabilite: donnees.daily.precipitation_probability_max[0]
    };
}

function donnerConseil(probabilite) {
    if (probabilite <= 10) return "Temps sec : vérifiez l'humidité du sol.";
    if (probabilite <= 50) return "Risque faible : surveillez l'humidité des plantes.";
    return "Risque de pluie : adaptez l'arrosage des plantes.";
}

export function afficherMeteo() {
    const ville = document.getElementById("city-input");
    const bouton = document.getElementById("meteoo");
    const temperature = document.getElementById("temperature");
    const vent = document.getElementById("wind");
    const pluie = document.getElementById("rain");
    const conseil = document.getElementById("meteo-tip");
    const statut = document.getElementById("meteo-status");

    if (!ville || !bouton || !temperature || !vent || !pluie) return;

    async function afficher() {
        statut.textContent = "Chargement...";

        try {
            const meteo = await chargerMeteo(ville.value.trim());

            temperature.textContent = `${meteo.temperature} °C`;
            vent.textContent = `${meteo.vent} km/h`;
            pluie.textContent = `${meteo.pluie} mm`;
            conseil.textContent = donnerConseil(meteo.probabilite);
            statut.textContent = "";
        } catch (erreur) {
            temperature.textContent = "— °C";
            vent.textContent = "— km/h";
            pluie.textContent = "— mm";
            conseil.textContent = "Impossible de récupérer la météo.";
            statut.textContent = erreur.message;
        }
    }

    bouton.addEventListener("click", afficher);
    afficher();
}
