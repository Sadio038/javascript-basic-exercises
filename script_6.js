function translateARN(arnString) {
  // Découpage du string en morceaux de 3 caractères
  let codons = arnString.match(/.{1,3}/g) || [];
  
  let proteinArray = codons.map(codon => {
    if (['UCU', 'UCC', 'UCA', 'UCG', 'AGU', 'AGC'].includes(codon)) return "Sérine";
    if (['CCU', 'CCC', 'CCA', 'CCG'].includes(codon)) return "Proline";
    if (['UUA', 'UUG'].includes(codon)) return "Leucine";
    if (['UUU', 'UUC'].includes(codon)) return "Phénylalanine";
    if (['CGU', 'CGC', 'CGA', 'CGG', 'AGA', 'AGG'].includes(codon)) return "Arginine";
    if (['UAU', 'UAC'].includes(codon)) return "Tyrosine";
    return "Inconnu";
  });

  // Concaténation des acides aminés avec un tiret
  return proteinArray.join("-");
}

// Tests demandés
console.log("Traduction 1 (CCGUCGUUGCGCUACAGC) :");
console.log(translateARN("CCGUCGUUGCGCUACAGC"));

console.log("Traduction 2 (CCUCGCCGGUACUUCUCG) :");
console.log(translateARN("CCUCGCCGGUACUUCUCG"));
