
// 1. Récupérer les éléments HTML
const searchInput = document.getElementById("searchInput");
const searchForm = document.getElementById("searchForm");
const resultCount = document.getElementById("resultCount");
const noResults = document.getElementById("noResults");

const memberFilter = document.getElementById("memberFilter");
const creationFilter = document.getElementById("creationFilter");
const albumFilter = document.getElementById("albumFilter");

const artistCards = document.querySelectorAll(".artist-card");

// 2. Fonction qui applique tous les filtres
function filterArtists() {
    const searchValue = searchInput.value.toLowerCase().trim();
    const selectedRange = memberFilter.value;
    const selectedYear = creationFilter.value;
    const selectedAlbum = albumFilter.value;

    let visibleArtists = 0;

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

        // Vérifier l'année du premier album
        const firstAlbumDate = card.dataset.firstAlbum || "";
        const albumYear = Number(firstAlbumDate.slice(-4));

        let matchesAlbum = false;

        if (selectedAlbum === "all") {
            matchesAlbum = true;
        } else if (selectedAlbum === "1960-1979") {
            matchesAlbum = albumYear >= 1960 && albumYear <= 1979;
        } else if (selectedAlbum === "1980-1999") {
            matchesAlbum = albumYear >= 1980 && albumYear <= 1999;
        } else if (selectedAlbum === "2000-2010") {
            matchesAlbum = albumYear >= 2000 && albumYear <= 2010;
        } else if (selectedAlbum === "2011+") {
            matchesAlbum = albumYear >= 2011;
        }

        // Afficher les artistes correspondants
        if (matchesSearch && matchesFilter && matchesYear && matchesAlbum) {
            card.style.display = "";
            visibleArtists++;
        } else {
            card.style.display = "none";
        }
    });

    // Actualiser le compteur
    resultCount.textContent = visibleArtists + " artiste(s) trouvé(s)";

    // Afficher le message si aucun résultat
    if (noResults) {
        noResults.style.display = visibleArtists === 0 ? "block" : "none";
    }
}

window.addEventListener("pageshow", function () {
    searchInput.value = "";
    filterArtists();
});

// 3. Empêcher le formulaire de recharger la page
if (searchForm) {
    searchForm.addEventListener("submit", function (event) {
        event.preventDefault();
        filterArtists();
    });
}

// 4. Écouter les changements
if (searchInput) {
    searchInput.addEventListener("input", filterArtists);
}

if (memberFilter) {
    memberFilter.addEventListener("change", filterArtists);
}

if (creationFilter) {
    creationFilter.addEventListener("change", filterArtists);
}

if (albumFilter) {
    albumFilter.addEventListener("change", filterArtists);
}

// 5. Afficher les résultats au chargement
if (searchInput && memberFilter && creationFilter && albumFilter && resultCount) {
    filterArtists();
}
