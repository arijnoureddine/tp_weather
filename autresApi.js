const axios = require("axios");

console.log("===== TEST DES 3 APIs REST =====\n");

// ================================
// 7.1 OPEN LIBRARY API
// ================================

function getBookData(bookName, callback) {

    const url = `https://openlibrary.org/search.json?q=${encodeURIComponent(bookName)}&limit=1`;

    axios.get(url)
        .then((response) => {
            const data = response.data;

            if (data.docs && data.docs.length > 0) {
                callback(null, data.docs[0]);
            } else {
                callback("Aucun livre trouvé", null);
            }
        })
        .catch((error) => {
            callback("Erreur Open Library : " + error.message, null);
        });
}

function afficherLivre(error, data) {

    if (error) {
        console.log("❌", error);
        return;
    }

    console.log("=== OPEN LIBRARY ===");
    console.log("Titre :", data.title);
    console.log("Auteur :", data.author_name ? data.author_name[0] : "Non disponible");
    console.log("");
}


// ================================
// 7.2 NASA API
// ================================

function getNasaData(callback) {

    const url = "https://api.nasa.gov/planetary/apod?api_key=DEMO_KEY";

    axios.get(url)
        .then((response) => {
            callback(null, response.data);
        })
        .catch((error) => {
            callback("Erreur NASA : " + error.message, null);
        });
}

function afficherNasa(error, data) {

    if (error) {
        console.log("❌", error);
        return;
    }

    console.log("=== NASA APOD ===");
    console.log("Titre :", data.title);
    console.log("Date :", data.date);
    console.log("");
}


// ================================
// 7.3 RANDOM USER API
// ================================

function getUserData(callback) {

    const url = "https://randomuser.me/api/";

    axios.get(url)
        .then((response) => {
            const data = response.data;

            if (data.results && data.results.length > 0) {
                callback(null, data.results[0]);
            } else {
                callback("Aucun utilisateur trouvé", null);
            }
        })
        .catch((error) => {
            callback("Erreur RandomUser : " + error.message, null);
        });
}

function afficherUser(error, data) {

    if (error) {
        console.log("❌", error);
        return;
    }

    console.log("=== RANDOM USER ===");
    console.log("Nom :", data.name.first + " " + data.name.last);
    console.log("Email :", data.email);
    console.log("Ville :", data.location.city);
    console.log("");
}


// ================================
// TEST
// ================================

getBookData("The Hobbit", afficherLivre);
getNasaData(afficherNasa);
getUserData(afficherUser);