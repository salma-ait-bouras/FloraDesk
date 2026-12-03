// async function fetchGeocoding(ville) {
//     const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(ville)}&count=1&language=fr`)
//     if (!response.ok) throw new Error(`HTTP ERROR ${response.status}`)
//     const data = await response.json()
//     if (!data.results) throw new Error("Ville introuvable")
//     return [data.results[0].latitude, data.results[0].longitude]
// }

// async function meteo(ville) {
//     try {
//         const [latitude, longitude] = await fetchGeocoding(ville)
//         const response = await fetch(
//             `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m,precipitation&daily=precipitation_probability_max&timezone=auto`
//         )
//         if (!response.ok) throw new Error(`HTTP ERROR ${response.status}`)
//         const data = await response.json()
//         return {
//             temperature: data.current.temperature_2m,
//             wind: data.current.wind_speed_10m,
//             rain: data.current.precipitation,
//             probability: data.daily.precipitation_probability_max[0]
//         }
//     } catch (err) {
//         console.error(err)
//     }
// }

// function conseil(p) {
//     if (p <= 10) return "Temps sec : vérifiez l'humidité du sol et maintenez un arrosage régulier selon les besoins des plantes."
//     if (p <= 30) return "Faible risque de pluie : surveillez les prévisions et vérifiez l'humidité du substrat."
//     if (p <= 60) return "Risque modéré : adaptez l'arrosage aux précipitations attendues et protégez les plantes sensibles."
//     if (p <= 80) return "Risque élevé : réduisez l'arrosage extérieur et vérifiez les systèmes d'évacuation d'eau."
//     return "Forte probabilité de pluie : protégez les plantes sensibles aux excès d'eau et vérifiez le drainage."
// }

// export async function afficherMeteo() {
//     const cityInput = document.getElementById("city-input")
//     const advice = document.getElementById("meteo-tip")
//     const temp = document.getElementById("temperature")
//     const wind = document.getElementById("wind")
//     const rain = document.getElementById("rain")
//     const status = document.getElementById("meteo-status")
//     const done = document.getElementById("meteoo")

//     if (!done || !cityInput || !temp || !wind || !rain) return

//     async function charger() {
//         status.textContent = ""
//         const current = await meteo(cityInput.value.trim())

//         if (current) {

//             temp.textContent = `${current.temperature} °C`
//             wind.textContent = `${current.wind} km/h`
//             rain.textContent = `${current.rain} mm`
//             advice.textContent = conseil(current.probability)
//         } else {
//             temp.textContent = "— °C"
//             wind.textContent = "— km/h"
//             rain.textContent = "— mm"
//             advice.textContent = "Impossible de récupérer les prévisions météorologiques."
//             status.textContent = "Ville introuvable ou erreur réseau."
//         }
//     }

//     done.addEventListener("click", charger)
//     charger()
// }