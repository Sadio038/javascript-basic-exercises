let stages = prompt("Salut, bienvenue dans ma super pyramide ! Combien d'étages veux-tu ?");
let nStages = parseInt(stages);

for (let i = 1; i <= nStages; i++) {
  let spaces = " ".repeat(nStages - i);
  let bricks = "#".repeat(i);
  console.log(spaces + bricks);
}
