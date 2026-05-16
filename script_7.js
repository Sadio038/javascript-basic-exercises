let userPhrase = prompt("Dis quelque chose à Acné-Bot...");

// Gestion du cas où l'utilisateur clique sur Annuler ou ne tape rien
if (userPhrase === null || userPhrase.trim() === "") {
  console.log("t'es en PLS ?");
} 
// Règle 1 : La phrase se termine par un point d'interrogation
else if (userPhrase.endsWith("?")) {
  console.log("Ouais Ouais...");
} 
// Règle 2 : L'utilisateur hurle (tout en majuscules). On vérifie aussi que la phrase contient des lettres
else if (userPhrase === userPhrase.toUpperCase() && userPhrase !== userPhrase.toLowerCase()) {
  console.log("Pwa, calme-toi...");
} 
// Règle 3 : Contient le mot "Fortnite"
else if (userPhrase.includes("Fortnite")) {
  console.log("on s' fait une partie soum-soum ?");
} 
// Règle 4 : Tout autre message
else {
  console.log("balek.");
}
