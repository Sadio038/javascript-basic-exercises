let numberInput = prompt("De quel nombre veux-tu calculer la factorielle ?");
// prompt() renvoie un string, on le convertit en nombre entier
let n = parseInt(numberInput); 

function factorielle(num) {
  if (num === 0 || num === 1) return 1;
  let result = 1;
  for (let i = num; i > 1; i--) {
    result *= i;
  }
  return result;
}

console.log(`Le résultat est : ${factorielle(n)}`);
