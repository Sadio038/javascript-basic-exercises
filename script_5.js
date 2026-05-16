const books = [
  { title: 'Gatsby le magnifique', id: 133712, rented: 39 },
  { title: 'A la recherche du temps,perdu', id: 237634, rented: 28 },
  { title: 'Orgueil & Préjugés', id: 873495, rented: 67 },
  { title: 'Les frères Karamazov', id: 450911, rented: 55 },
  { title: 'Dans les forêts de Sibérie', id: 8376365, rented: 15 },
  { title: 'Pourquoi j\'ai mangé mon père', id: 450911, rented: 45 },
  { title: 'Et on tuera tous les affreux', id: 67565, rented: 36 },
  { title: 'Le meilleur des mondes', id: 88847, rented: 58 },
  { title: 'La disparition', id: 364445, rented: 33 },
  { title: 'La lune seule le sait', id: 63541, rented: 43 },
  { title: 'Voyage au centre de la Terre', id: 4656388, rented: 38 },
  { title: 'Guerre et Paix', id: 748147, rented: 19 }
];

// 1. Est-ce que tous les livres ont été au moins empruntés une fois ?
let allRented = books.every(b => b.rented > 0);
console.log(`Tous les livres ont été empruntés au moins une fois ? ${allRented}`);

// 2. Livre le plus emprunté
let mostRented = books.reduce((max, book) => book.rented > max.rented ? book : max, books[0]);
console.log("Le livre le plus emprunté est :", mostRented.title);

// 3. Livre le moins emprunté
let leastRented = books.reduce((min, book) => book.rented < min.rented ? book : min, books[0]);
console.log("Le livre le moins emprunté est :", leastRented.title);

// 4. Trouve le livre avec l'ID: 873495
let bookById = books.find(b => b.id === 873495);
console.log("Livre trouvé par l'ID 873495 :", bookById.title);

// 5. Supprime le livre avec l'ID: 133712
let indexToDelete = books.findIndex(b => b.id === 133712);
if (indexToDelete !== -1) {
  books.splice(indexToDelete, 1);
  console.log("Livre avec l'ID 133712 supprimé.");
}

// 6. Trie les livres par ordre alphabétique (sans le livre supprimé)
let sortedBooks = [...books].sort((a, b) => a.title.localeCompare(b.title));
console.log("Livres triés par ordre alphabétique :", sortedBooks);
