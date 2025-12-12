// Exercice 1 
let nom = "Jean" ; 
let age = 25; 

age = 30;

console.log(nom,age) 

// Exercice 2 
let a = 10;
let b = 20;

let somme = a + b;        
console.log("Somme :", somme);

let produit = a * b;      
console.log("Produit :", produit);

let nombre = prompt("Entrez un nombre :");

if (nombre > 10) {
  console.log("Plus grand que 10");
} else {
  console.log("Plus petit ou égal à 10");
}

// exercice 3
{
let nombre = 7;

if (nombre % 2 === 0) {
  console.log("Le nombre est pair");
} else {
  console.log("Le nombre est impair");
}
}

// exercice 4
{
    let age = prompt("Quel est ton âge ?");
    
    age = Number(age);

    if (age < 18) {
        console.log("Tu es mineur!");
    } 
    else if (age >= 18 && age <= 65) {
        console.log("Tu es adulte!"); 
    }
    else
    {
        console.log("Tu es Senior!");
    }
}
        
