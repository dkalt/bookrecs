// Book data with ISBN for Google Books API lookup
export const booksData = [
  {
    id: 1,
    title: "The Midnight Library",
    author: "Matt Haig",
    slug: "the-midnight-library",
    isbn: "9780525559474",
    description: "A dazzling novel about all the choices that go into a life well lived.",
    longDescription: "Between life and death there is a library, and within that library, the shelves go on forever. Every book provides a chance to try another life you could have lived. To see how things would be if you had made other choices... Would you have done anything different, if you had the chance to undo your regrets?",
    coverColor: "bg-purple-500",
    publishYear: 2020,
    pages: 304,
    genre: ["Fiction", "Fantasy", "Contemporary"],
    rating: 4.2,
  },
  {
    id: 2,
    title: "Project Hail Mary",
    author: "Andy Weir",
    slug: "project-hail-mary",
    isbn: "9780593135204",
    description: "A lone astronaut must save the earth from disaster in this propulsive science-driven thriller.",
    longDescription: "Ryland Grace is the sole survivor on a desperate, last-chance mission—and if he fails, humanity and the earth itself will perish. Except that right now, he doesn't know that. He can't even remember his own name, let alone the nature of his assignment or how to complete it.",
    coverColor: "bg-blue-500",
    publishYear: 2021,
    pages: 496,
    genre: ["Science Fiction", "Thriller", "Adventure"],
    rating: 4.7,
  },
  {
    id: 3,
    title: "The Song of Achilles",
    author: "Madeline Miller",
    slug: "the-song-of-achilles",
    isbn: "9780062060624",
    description: "A tale of gods, kings, immortal fame and the human heart.",
    longDescription: "Achilles, 'the best of all the Greeks,' son of the cruel sea goddess Thetis and the legendary king Peleus, is strong, swift, and beautiful, irresistible to all who meet him. Patroclus is an awkward young prince, exiled from his homeland after an act of shocking violence. Brought together by chance, they forge an inseparable bond, despite risking the gods' wrath.",
    coverColor: "bg-amber-500",
    publishYear: 2011,
    pages: 378,
    genre: ["Historical Fiction", "Fantasy", "Romance"],
    rating: 4.4,
  },
  {
    id: 4,
    title: "Atomic Habits",
    author: "James Clear",
    slug: "atomic-habits",
    isbn: "9780735211292",
    description: "An easy and proven way to build good habits and break bad ones.",
    longDescription: "No matter your goals, Atomic Habits offers a proven framework for improving--every day. James Clear, one of the world's leading experts on habit formation, reveals practical strategies that will teach you exactly how to form good habits, break bad ones, and master the tiny behaviors that lead to remarkable results.",
    coverColor: "bg-green-500",
    publishYear: 2018,
    pages: 320,
    genre: ["Self-Help", "Psychology", "Business"],
    rating: 4.8,
  },
  {
    id: 5,
    title: "The Seven Husbands of Evelyn Hugo",
    author: "Taylor Jenkins Reid",
    slug: "the-seven-husbands-of-evelyn-hugo",
    isbn: "9781501161933",
    description: "A Hollywood icon recounts the story of her glamorous and scandalous life.",
    longDescription: "Aging and reclusive Hollywood movie icon Evelyn Hugo is finally ready to tell the truth about her glamorous and scandalous life. But when she chooses unknown magazine reporter Monique Grant for the job, no one is more astounded than Monique herself. Why her? Why now?",
    coverColor: "bg-rose-500",
    publishYear: 2017,
    pages: 400,
    genre: ["Historical Fiction", "Romance", "LGBT"],
    rating: 4.5,
  },
  {
    id: 6,
    title: "Educated",
    author: "Tara Westover",
    slug: "educated",
    isbn: "9780399590504",
    description: "A memoir about a young woman who leaves her survivalist family and goes on to earn a PhD from Cambridge.",
    longDescription: "Tara Westover was seventeen the first time she set foot in a classroom. Born to survivalists in the mountains of Idaho, she prepared for the end of the world by stockpiling home-canned peaches and sleeping with her 'head-for-the-hills bag'. In the summer she stewed herbs for her mother, a midwife and healer, and in the winter she salvaged in her father's junkyard.",
    coverColor: "bg-indigo-500",
    publishYear: 2018,
    pages: 334,
    genre: ["Memoir", "Biography", "Non-Fiction"],
    rating: 4.6,
  },
];

// Get book by slug
export function getBookBySlug(slug: string) {
  return booksData.find(book => book.slug === slug);
}

// Get all book slugs for static generation
export function getAllBookSlugs() {
  return booksData.map(book => book.slug);
}
