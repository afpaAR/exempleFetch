const leBoutonGet = document.getElementById('boutonTestGet'); // Sélectionne le bouton dans le DOM
const leBoutonPost = document.getElementById('boutonTestPost'); // Sélectionne le bouton dans le DOM
const leBoutonPostMagique = document.getElementById('leBoutonPostMagique'); // Sélectionne le bouton dans le DOM
const url = 'https://localhost:44372/todoitems/'; // URL de l'API


console.log("Chargement en cours"); // Message initial de chargement

leBoutonGet.addEventListener('click', () => {// Ajoute un gestionnaire d'événements de clic sur le bouton
    fetch(url) // Effectue une requête fetch à l'URL spécifiée
      .then((resp) => {
        if (!resp.ok) { // Vérifie si la réponse n'est pas correcte (statut HTTP autre que 200)
            throw new Error('Erreur de réseau :' + resp.statusText); // Lance une erreur si la réponse n'est pas correcte
        }
        return resp.json(); // Transforme la réponse en JSON
      })
      .then(function(data) {
        let resultats = data; // Assigne les données JSON à la variable 'resultats'
        resultats.forEach(function(resultat) { // Utilise forEach pour itérer sur chaque élément du tableau
          console.log(resultat.id + " " + resultat.name + " " + resultat.iscomplete); // Affiche les propriétés de chaque élément
        });
      })
      .catch(function(error) {
        console.error('Il y a eu un problème avec votre opération fetch :', error); // Gère les erreurs
      });
});


leBoutonPostMagique.addEventListener('click', () => {
    const todoItem = {
        name: "NewTodo", // Changez ce champ selon vos besoins qui pourrait venir d'un input de formulaire
        isComplete: false // Changez ce champ selon vos besoins qui pourrait venir d'un input de formulaire
    };

    fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(todoItem)
    })
    .then((resp) => {
        if (!resp.ok) {
            throw new Error('Erreur de réseau :' + resp.statusText);
        }
        return resp.json();
    })
    .then(function(data) {
        console.log("Nouveau Todo:", data);
    })
    .catch(function(error) {
        console.error('Il y a eu un problème avec votre opération fetch :', error);
    });
});

leBoutonPost.addEventListener('click', () => {
    const todoItem = {
        Name: "NewTodo", // Changez ce champ selon vos besoins qui pourrait venir d'un input de formulaire
        isComplete: false // Changez ce champ selon vos besoins qui pourrait venir d'un input de formulaire
    };

    fetch(url+"manuel", {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(JSON.stringify(todoItem))
    })
    .then((resp) => {
        if (!resp.ok) {
            throw new Error('Erreur de réseau :' + resp.statusText);
        }
        return resp.json();
    })
    .then(function(data) {
        console.log("Nouveau Todo:", data);
    })
    .catch(function(error) {
        console.error('Il y a eu un problème avec votre opération fetch :', error);
    });
});