//Imports
import { toggleFunction } from "./toggle.js";
import { fetchCountry } from "./fetchCountries.js";
import { Country } from "./country.js";
import { renderCountry } from "./renderCountry.js";
import { displayCountryData } from "./renderCountry.js";
//accessing the DOM objects
const tButton = document.querySelector(".lightMode");
const countryCard = document.querySelector(".cardList");
const filterByRegion = document.querySelector("#filterByRegion");
const searchByName = document.querySelector("#searchByName");
const countryDetails = document.querySelector(".individualPage");
//global variables
let countryList;
//Mode eventListener
tButton?.addEventListener("click", () => {
    toggleFunction();
});
//Fetching and populating the country cards
async function displayCountry() {
    try {
        if (!countryCard)
            return;
        if (!countryList || countryList.length === 0) {
            countryList = (await fetchCountry()) ?? [];
        }
        countryCard.innerHTML = "";
        for (let i = 0; i < countryList.length; i++) {
            const country = countryList[i];
            if (!country)
                continue;
            const cCC = renderCountry(country, (selected) => {
                display1Country(selected);
            });
            countryCard.append(cCC);
        }
    }
    catch (error) {
        console.error("Error1", error);
    }
}
displayCountry();
//filter by region function getting and populating the country cards
filterByRegion?.addEventListener("change", () => {
    try {
        if (!countryCard || !filterByRegion)
            return;
        countryCard.innerHTML = "";
        for (let i = 0; i < countryList.length; i++) {
            const country = countryList[i];
            if (!country)
                continue;
            if (filterByRegion.value.toLocaleLowerCase() === "" ||
                country.region.toLocaleLowerCase() ===
                    filterByRegion.value.toLocaleLowerCase()) {
                let cCC = renderCountry(country);
                countryCard.append(cCC);
            }
        }
    }
    catch (error) {
        console.error("Error2", error);
    }
});
//search by name displays a country card
searchByName?.addEventListener("keydown", (event) => {
    if (event.key !== "Enter")
        return;
    try {
        if (!countryCard || !searchByName)
            return;
        const inputQuery = searchByName.value.trim().toLowerCase();
        if (!inputQuery)
            return;
        for (let i = 0; i < countryList.length; i++) {
            const country = countryList[i];
            if (!country)
                continue;
            if (country.name.trim().toLowerCase().includes(inputQuery)) {
                display1Country(country);
                break;
            }
        }
    }
    catch (error) {
        console.error("[ERROR]", error);
    }
});
//select one card displays all the info about the country
function display1Country(country, query = "") {
    try {
        if (countryDetails === null || countryCard === null)
            return;
        let detailsEl = countryDetails;
        let cardEl = countryCard;
        const detailView = displayCountryData(country, query);
        const backBtn = detailView.querySelector(".backButton");
        backBtn?.addEventListener("click", () => {
            detailsEl.innerHTML = "";
            displayCountry();
        });
        const borderButtons = detailView.querySelectorAll("button.borderButton");
        for (let i = 0; i < borderButtons.length; i++) {
            const btn = borderButtons[i];
            if (!btn)
                continue;
            btn.addEventListener("click", () => {
                const code = btn.dataset.borderCode?.trim().toUpperCase();
                if (!code)
                    return;
                let targetCountry;
                for (let j = 0; j < countryList.length; j++) {
                    const item = countryList[j];
                    if (item && item.alpha3.toUpperCase() === code) {
                        targetCountry = item;
                        break;
                    }
                }
                display1Country(targetCountry, code);
            });
        }
        cardEl.innerHTML = "";
        detailsEl.replaceChildren(detailView);
    }
    catch (error) {
        console.error("Error1", error);
    }
}
//# sourceMappingURL=main.js.map