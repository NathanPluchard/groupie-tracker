
// 1. Récupérer les éléments HTML
const searchInput = document.getElementById("searchInput");
const resultCount = document.getElementById("resultCount");
const memberFilter = document.getElementById("memberFilter");
const creationFilter = document.getElementById("creationFilter");
const artistCards = document.querySelectorAll(".artist-card");

// 2. Créer une fonction pour rechercher et filtrer

function filterArtists() {

    const searchValue = searchInput.value.toLowerCase().trim();
    const selectedRange = memberFilter.value;
    const selectedYear = creationFilter.value;

let visibleArtists = 0;

    // 3. Parcourir toutes les cartes
    artistCards.forEach(function (card) {

        const artistData = card.dataset.search.toLowerCase();
        const memberCount = Number(card.dataset.members);
        const creationYear = Number(card.dataset.creation);

        // Vérifier la recherche
        const matchesSearch = artistData.includes(searchValue);

        // Vérifier le nombre de membres
        let matchesFilter = false;

        if (selectedRange === "all") {
            matchesFilter = true;
        } else if (selectedRange === "1-3") {
            matchesFilter = memberCount >= 1 && memberCount <= 3;
        } else if (selectedRange === "4-6") {
            matchesFilter = memberCount >= 4 && memberCount <= 6;
        } else if (selectedRange === "7-10") {
            matchesFilter = memberCount >= 7 && memberCount <= 10;
        } else if (selectedRange === "11+") {
            matchesFilter = memberCount >= 11;
        }


// Vérifier l'année de création
let matchesYear = false;

if (selectedYear === "all") {
    matchesYear = true;
} else if (selectedYear === "1960-1979") {
    matchesYear = creationYear >= 1960 && creationYear <= 1979;
} else if (selectedYear === "1980-1999") {
    matchesYear = creationYear >= 1980 && creationYear <= 1999;
} else if (selectedYear === "2000-2010") {
    matchesYear = creationYear >= 2000 && creationYear <= 2010;
} else if (selectedYear === "2011+") {
    matchesYear = creationYear >= 2011;
}


        // Afficher uniquement les cartes qui correspondent aux deux critères
        if (matchesSearch && matchesFilter && matchesYear) {
    card.style.display = "";
    visibleArtists++;
} else {
    card.style.display = "none";
}
    });

    // 4. Actualiser le compteur
    resultCount.textContent =
        visibleArtists + " artiste(s) trouvé(s)";
}

// 5. Écouter les changements dans la recherche
if (searchInput) {
    searchInput.addEventListener("input", filterArtists);
}

// 6. Écouter les changements dans le filtre
if (memberFilter) {
    memberFilter.addEventListener("change", filterArtists);
}
if (creationFilter) {
    creationFilter.addEventListener("change", filterArtists);
}

// 7. Afficher le nombre initial d'artistes
if (searchInput && memberFilter && resultCount) {
    filterArtists();
}
