alert("hello javascript")

let numero = 0;


//lien entre le html et le js
const bouton = document.getElementById("btn");
const texte = document.getElementById("colorCode");


// Liste de couleurs choisies
let couleurs = [
    "red",
    "blue",
    "green",
    "yellow",
    "pink",
    "purple",
    "orange"
];

bouton.addEventListener("click", function () {

    
    document.body.style.backgroundColor = couleurs[numero];
    texte.textContent = "Couleur : " + couleurs[numero];
    numero = numero + 1;

    if (numero >= couleurs.length) {
        numero = 0;
    }
});
