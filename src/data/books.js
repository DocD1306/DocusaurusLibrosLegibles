const booksData = [
  {
    id: 1,
    title: "1984",
    image: "images/1984.jpg", // ✅ Eliminado "public/"
    genre: "Ciencia ficción / Distopía",
    price: 14.99,
    synopsis: "Una novela distópica sobre un régimen totalitario que controla cada aspecto de la vida humana y reescribe la historia."
  },
  {
    id: 2,
    title: "Antología poética",
    image: "images/antologia-poetica.jpg",
    genre: "Poesía",
    price: 11.5,
    synopsis: "Selección de poemas que exploran el amor, la muerte, la esperanza y la belleza del lenguaje."
  },
  {
    id: 3,
    title: "Así habló Zaratustra",
    image: "images/asi-hablo-zaratustra.jpg",
    genre: "Filosofía",
    price: 13.75,
    synopsis: "La obra filosófica más influyente de Nietzsche, donde presenta al superhombre y critica la moral tradicional."
  },
  // ... aplica lo mismo para el resto de los 26 libros ...
  {
    id: 26,
    title: "Vagabond",
    image: "images/vagabond.jpg",
    genre: "Manga / Histórico / Acción",
    price: 22.99,
    synopsis: "Basado en la vida del samurái Musashi Miyamoto, un viaje hacia la perfección y la redención."
  }
];

export default booksData;