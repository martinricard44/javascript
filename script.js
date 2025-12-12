let nom = "Martin";
let anneeNaissance = 2000; 

console.log(("Bonjour Mr"), (nom), ("vous avez"), (anneeNaissance), ("ans")); 

let note_maths = 15;
let note_français = 12; 
let note_HG = 9; 

console.log(("la moyenne est de"), (note_maths+note_français+note_HG) , ("/20"))

let sexe = "homme";

if (sexe === "homme") {
    console.log("Bonjour monsieur !");
} else if (sexe === "femme") {
    console.log("Bonjour madame !");
} else {
    console.log("Bonjour !");
}

let heure = 15;
if (heure >= 6 && heure < 12) {
    console.log("C'est le matin!");
}

else if (heure >= 12 && heure < 18) {
    console.log("C'est l'après-midi!");
}

else {
    console.log("C'est la nuit!");
}

let choix = 2; 
if (choix === 1) {
    console.log("Insérer");
} 

else if (choix === 2) {
    console.log("Supprimer");
}

else if (choix === 3) {
    console.log("Afficher");
}

else {
    console.log("Ce choix n'existe pas");
}

let nombre = 15; 
if (nombre % 3 === 0 && nombre % 5 === 0) {
    console.log("Le nombre est mutliple de 3 et de 5");
}

else
{
    console.log("le nombre n'est pas multiple de 3 et de 5");
}

for (let cp = 44000; cp <= 44999; cp++) {
    console.log(cp);
}

let maintenant = new Date();

let jour = maintenant.getDate();
let mois = maintenant.getMonth();
let annee = maintenant.getFullYear();
let heureActuelle = maintenant.getHours();
let minutes = maintenant.getMinutes();

console.log(`Aujourd'hui nous sommes le ${jour}/${mois}/${annee} et il est ${heureActuelle}h${minutes}`);

let x = 0;

while (x < 20) {
  if (x === 10) {
    console.log("*** " + x + " ***");  
  } else {
    console.log(x);
  }
  x += 2;
}


function tirerNombre() {
  return Math.floor(Math.random() * 100); 
}

let a, b, c;

do {
  a = tirerNombre();
  b = tirerNombre();
  c = tirerNombre();

  console.log(a, b, c);

} while (!(a % 2 === 0 && b % 2 !== 0 && c % 2 !== 0));

console.log("Séquence trouvée :", a, b, c);


// Version avec "while"
let cible = 325; 

let tirage; 
let coups = 0; 

while (tirage !== cible) {
    tirage = Math.floor(Math.random() * 900) + 100; 
    coups++; 
}

console.log("Trouvé :", tirage);
console.log("Nombre de coups :", coups);

// version avec "for"

{
  let cible = 325;
  let tirage;
  let coups = 0;

  for (;;){
    tirage = Math.floor(Math.random() * 900) + 100;
    coups++;
    if (tirage === cible) break;
  }

  console.log("Trouvé :", tirage);
  console.log("Nombre de coups :", coups);
}

// Exercice 13

const numbers = [12, 45, 3, 22, 34];

let max = numbers[0];

for (let i = 1; i < numbers.length; i++) {
  if (numbers[i] > max) {
    max = numbers[i];
  }
}

console.log("Le plus grand nombre est :", max);

