// 1. On crée un tableau vide qui va contenir tous nos résultats.
let multiples = [];

// 2. On utilise une boucle for pour parcourir les nombres de 1 à 100.
for (let nombre = 1; nombre <= 100; nombre++) {

  // On vérifie si le nombre est multiple de 3 ou de 5.
  // Pour cela, on utilise l'opérateur % (modulo) qui donne le reste de la division.
  // Si le reste est 0, alors le nombre est un multiple.
  // Exemple : 15 % 3 === 0 → c'est un multiple de 3.
  if (nombre % 3 === 0 || nombre % 5 === 0) {
    
    // Si la condition est vraie, on ajoute simplement le nombre dans le tableau.
    multiples.push(nombre);

  } else {

    // Sinon, le nombre n'est pas multiple de 3 ni de 5.
    // On ajoute alors une chaîne de caractères qui commence par "!" suivie du nombre.
    // Exemple : "!7"
    multiples.push("!" + nombre);
  }
}

// On affiche le tableau dans la console pour voir le résultat final.
console.log(multiples);

// Déclaration du tableau de départ et du tableau vide
const notes = [15, -3, 12, 0, 19, 22, 8];
let valides = [];

// On commence l'index i à 0 pour parcourir le tableau du début à la fin
let i = 0;

// Boucle while : elle continuera tant que i est plus petit que notes.length
while (i < notes.length) {

  // On récupère la note actuelle
  let note = notes[i];

  // Condition : note strictement > 0 ET < 20
  if (note > 0 && note < 20) {
    // Si la note est valide, on l'ajoute dans le tableau valides
    valides.push(note);
  }
  // Sinon, on ne l'ajoute pas (elle sera comptée comme écartée)

  // Très important : on augmente i pour passer à l’élément suivant
  i++;
}

// Affichage des résultats
console.log("Notes valides :", valides);

// Calcul des notes écartées
let ecartées = notes.length - valides.length;

console.log("Nombre de notes écartées :", ecartées);
