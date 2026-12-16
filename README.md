Groupie Tracker

Site web écrit en Go qui consomme une API publique de groupes et d'artistes, stocke les données côté serveur, puis les présente dans un site HTML/CSS : liste des artistes, fiche détaillée avec membres et concerts, et recherche par nom.

Projet réalisé dans le cadre du TP « Groupie Tracker » (Ynov), en binôme.

Auteurs : Nathan Pluchard et Bénédicte Immaculée

Sommaire
Objectifs du projet
Aperçu
Prérequis et installation
Utilisation
Fonctionnalités
Architecture
Fonctionnement détaillé
Routes
Gestion des erreurs
Tests
Contraintes techniques respectées
Limites connues
Pistes d'amélioration
Répartition du travail
Ressources
Objectifs du projet
Récupérer côté serveur les données d'une API fournie, au format JSON.
Manipuler et stocker ces données pour les exploiter dans un site web.
Les afficher de manière claire, sous plusieurs formes.
Mettre en place au moins un événement qui repose sur une communication client → serveur (requête / réponse).
Produire un serveur robuste : il ne doit pas planter, et les erreurs doivent être gérées.
Aperçu

(Ajouter ici une ou deux captures d'écran : la page d'accueil et la page détail d'un artiste.)

docs/accueil.png
docs/detail.png
Prérequis et installation
Go (version indiquée dans go.mod)
Une connexion Internet : l'API est interrogée au démarrage du serveur
Aucune dépendance externe : uniquement la bibliothèque standard de Go

Récupérer le projet :

bash
git clone https://github.com/NathanPluchard/groupie-tracker.git
cd groupie-tracker
Utilisation

Lancer le serveur depuis la racine du projet (les chemins templates/ et Frontend/static/ sont relatifs) :

bash
go run .

Le terminal affiche Serveur lancé sur http://localhost:8081. Ouvrir ensuite cette adresse dans un navigateur.

Pour arrêter le serveur : Ctrl + C.

Si le port 8081 est déjà utilisé, l'erreur bind: Une seule utilisation de chaque adresse de socket… apparaît : un ancien serveur tourne encore et doit être arrêté.

Fonctionnalités
FT-1 : Récupération et manipulation des données

Au démarrage, le serveur interroge les quatre parties de l'API (artists, locations, dates, relation), décode le JSON dans des structures Go typées (paquet models) et les garde en mémoire dans des variables globales. Les relations sont ensuite associées aux artistes par leur identifiant.

FT-2 : Affichage des données
Page d'accueil : une grille de cartes. Chaque carte montre l'image, le nom, l'année de début d'activité, le nombre de membres, la date du premier album et un lien vers la fiche.
Page détail : image et informations principales, liste des membres, liste des concerts (lieu et dates).
Les noms de lieux de l'API (north_carolina-usa) sont reformatés pour l'affichage (North Carolina, USA) grâce à une fonction enregistrée dans les templates.
FT-3 : Événement client-serveur

La barre de recherche de la page d'accueil. Le formulaire envoie une requête GET /?q=texte au serveur. Celui-ci filtre les artistes dont le nom contient le texte, sans tenir compte de la casse, puis renvoie la page avec le résultat. Si aucun artiste ne correspond, un message l'indique.

Gestion des erreurs et tests

Voir les sections dédiées plus bas.

Architecture
groupie-tracker/
├── main.go                      # Point d'entrée : chargement des données, routes, handlers
├── go.mod
├── README.md
├── api/                         # Appels HTTP vers l'API distante
│   ├── artist.go
│   ├── locations.go
│   ├── dates.go
│   └── relations.go
├── models/                      # Structures Go reflétant le JSON
│   ├── artist.go
│   ├── locations.go
│   ├── dates.go
│   └── relations.go
├── utils/
│   ├── formatlocations.go       # Mise en forme des noms de lieux
│   └── formatlocations_test.go  # Test unitaire
├── templates/                   # Templates HTML (html/template)
│   ├── home.html
│   └── artist.html
└── Frontend/
    └── static/
        ├── css/style.css        # Feuille de style
        └── js/main.js
Rôle de chaque paquet
Paquet	Rôle
main	Charge les données, déclare les routes, contient les handlers et la gestion des erreurs.
api	Une fonction par endpoint : requête HTTP, vérification du code de statut, décodage du JSON.
models	Types Artist, Relation, Locations, Dates, avec les étiquettes json:"...".
utils	Fonctions utilitaires indépendantes du serveur (ici : FormatLocation).
Fonctionnement détaillé
Démarrage
main() appelle successivement api.GetArtists, api.GetRelations, api.GetDates et api.GetLocations.
Si l'un des appels échoue, le message d'erreur est affiché et le programme s'arrête proprement.
Les routes sont enregistrées, puis le serveur écoute sur le port 8081.
Modèle de données
Artist : identifiant, image, nom, membres, année de création, premier album, et les adresses des autres endpoints.
Relation : identifiant et une table lieu → liste de dates. C'est elle qui relie un artiste à ses concerts.
Page d'accueil (homeHandler)
Vérifie que le chemin est bien / ; sinon renvoie une erreur 404.
Lit le paramètre q.
Parcourt la liste des artistes et garde ceux dont le nom contient q (comparaison en minuscules).
Charge templates/home.html et l'exécute avec la liste filtrée. Une recherche vide renvoie tous les artistes.
Page détail (artistHandler)
Lit le paramètre id et le convertit en entier (erreur 400 s'il est invalide).
Cherche l'artiste correspondant (erreur 404 s'il n'existe pas) et la relation associée.
Crée le template avec template.New, lui déclare la fonction formatLieu avec Funcs, puis charge artist.html avec ParseFiles. L'ordre est important : les fonctions doivent être déclarées avant le chargement du fichier.
Exécute le template avec les données de la page.
Mise en forme des lieux (utils.FormatLocation)
Découpe l'entrée sur le tiret : ville-pays.
Remplace les _ par des espaces et met une majuscule à chaque mot.
Les sigles usa et uk sont affichés en majuscules.
Si l'entrée n'a pas exactement deux parties, elle est renvoyée telle quelle.

Exemple : north_carolina-usa devient North Carolina, USA.

Routes
Méthode	Route	Description
GET	/	Liste des artistes. Paramètre optionnel q : texte recherché.
GET	/artist?id=N	Fiche de l'artiste d'identifiant N.
GET	/static/...	Fichiers statiques (CSS, JavaScript).
Gestion des erreurs

Toutes les erreurs HTTP passent par une fonction unique, afficherErreur, qui prend le code et le message à renvoyer.

Situation	Code
Chemin inconnu	404
Identifiant d'artiste invalide (/artist?id=abc)	400
Artiste introuvable (/artist?id=999)	404
Template illisible	500

Côté démarrage, une API injoignable est signalée dans le terminal et le programme s'arrête sans panique.

Tests

Lancer tous les tests :

bash
go test ./...

Un test unitaire vérifie FormatLocation : par exemple, north_carolina-usa doit donner North Carolina, USA. Le fichier est utils/formatlocations_test.go.

Contraintes techniques respectées
Backend en Go, uniquement avec la bibliothèque standard.
Données au format JSON.
Frontend en HTML et CSS.
Templates générés avec html/template, qui échappe automatiquement le contenu.
Gestion des erreurs sans plantage du serveur.
Limites connues
Les données sont chargées une seule fois au démarrage : elles ne sont pas rafraîchies pendant que le serveur tourne.
Si l'API est injoignable au lancement, le serveur ne démarre pas.
La recherche porte uniquement sur le nom de l'artiste ou du groupe.
Les templates sont relus depuis le disque à chaque requête.
Les lieux d'un artiste s'affichent dans l'ordre alphabétique (ordre de parcours d'une table map dans un template Go).
Les endpoints locations et dates sont chargés, mais l'affichage s'appuie sur relation, qui contient déjà les deux informations.
Les messages d'erreur sont affichés en texte brut.
Frontend/Templates/index.html et une partie de Frontend/static/js/main.js ne sont pas utilisés par le serveur.
Pistes d'amélioration
Page d'erreur avec le design du site.
B-2 : recherche étendue (membres, lieux, dates) avec suggestions en temps réel et type du résultat.
B-3 : filtres (date de création, premier album, nombre de membres, lieux).
B-4 : carte des lieux de concerts, avec conversion d'adresses en coordonnées.
Chargement des templates une seule fois au démarrage.
Plus de tests (autres paquets, handlers).
Répartition du travail

Nathan Pluchard : le html et l'api
Bénédicte : le js et le css

Ressources
Sujet national Ynov : Groupie Tracker
API : https://groupietrackers.01edu.ai/api
Documentation Go : https://pkg.go.dev/html/template, https://pkg.go.dev/net/http, https://pkg.go.dev/testing