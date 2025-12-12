// On crée un tableau avec les nombres de 1 à 5
let nombres = [1, 2, 3, 4, 5];

// On utilise une boucle "for" pour parcourir chaque élément du tableau
for (let i = 0; i < nombres.length; i++) {
    // On affiche l'élément actuel dans la console
    console.log(nombres[i]);
}

// Fonction qui prend un tableau en paramètre
function sommeTableau(tableau) {
    let somme = 0; // On démarre la somme à 0
    
    // On parcourt tous les éléments du tableau
    for (let i = 0; i < tableau.length; i++) {
        somme += tableau[i]; // On ajoute chaque élément à la somme
    }

    return somme; // On retourne la somme finale
}

// Fonction qui retourne le mot le plus long dans un tableau
function motPlusLong(tableauMots) {
    let plusLong = ""; // On stockera ici le mot le plus long trouvé

    // On parcourt chaque mot du tableau
    for (let i = 0; i < tableauMots.length; i++) {

        // Si le mot actuel a plus de caractères que "plusLong"
        if (tableauMots[i].length > plusLong.length) {
            plusLong = tableauMots[i]; // On remplace par ce nouveau mot plus long
        }
    }

    return plusLong; // À la fin, on renvoie le mot le plus long
}

let mots = ["chat", "hippopotame", "soleil", "voiture"];
console.log(motPlusLong(mots)); // Affichera : hippopotame


function inverserChaine(chaine) {
    let resultat = ""; // On crée une nouvelle chaîne vide
    
    // On parcourt la chaîne du dernier caractère au premier
    for (let i = chaine.length - 1; i >= 0; i--) {
        resultat += chaine[i]; // On ajoute les caractères un par un
    }

    return resultat; // On retourne la chaîne inversée
}

function compterVoyelles(chaine) {
    let voyelles = "aeiouyAEIOUY"; // Liste des voyelles (majuscules + minuscules)
    let compteur = 0; // On démarre le compteur à 0

    // On parcourt chaque caractère de la chaîne
    for (let i = 0; i < chaine.length; i++) {
        // Si le caractère est dans la liste des voyelles, on augmente le compteur
        if (voyelles.includes(chaine[i])) {
            compteur++;
        }
    }

    return compteur; // Nombre total de voyelles
}

// exercice 6 

function nombresPairs(tableau) {
  let resultat = [];

  for (let i = 0; i < tableau.length; i++) {
    if (tableau[i] % 2 === 0) { // si le nombre est pair
      resultat.push(tableau[i]);
    }
  }

  return resultat;
}

function countProperties(object) {
    let counter = 0;
    for (let key in object) {
        if (object.hasOwnProperty(key)) {
            counter++;
        }
    }
    return counter;
}

let voiture = {
    name: "Ford",
    model: "Mustang",
    year: "1969"
};

console.log(countProperties(voiture)); 



// exercice 8
function extraireNoms(produits) {
  let resultat = [];

  for (let i = 0; i < produits.length; i++) {
    resultat.push(produits[i].nom);
  }

  return resultat;
}

// Exercice 9 
function factorielle(n) {
  let resultat = 1;

  for (let i = 1; i <= n; i++) {
    resultat *= i;   // même chose que resultat = resultat * i
  }

  return resultat;
}

// Exercice 10 
function estTrie(tableau) {
  for (let i = 0; i < tableau.length - 1; i++) {
    if (tableau[i] > tableau[i + 1]) {
      return false;   // pas trié 
    }
  }

  return true;        // si on n'a rien trouvé, c'est trié 
}


