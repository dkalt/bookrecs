import Link from "next/link";

// Sample book data - you can replace this with API calls or database queries later
const books = [
  {
    id: 1,
    title: "The Midnight Library",
    author: "Matt Haig",
    description: "A dazzling novel about all the choices that go into a life well lived.",
    coverColor: "bg-purple-500",
  },
  {
    id: 2,
    title: "Project Hail Mary",
    author: "Andy Weir",
    description: "A lone astronaut must save the earth from disaster in this propulsive science-driven thriller.",
    coverColor: "bg-blue-500",
  },
  {
    id: 3,
    title: "The Song of Achilles",
    author: "Madeline Miller",
    description: "A tale of gods, kings, immortal fame and the human heart.",
    coverColor: "bg-amber-500",
  },
  {
    id: 4,
    title: "Atomic Habits",
    author: "James Clear",
    description: "An easy and proven way to build good habits and break bad ones.",
    coverColor: "bg-green-500",
  },
  {
    id: 5,
    title: "The Seven Husbands of Evelyn Hugo",
    author: "Taylor Jenkins Reid",
    description: "A Hollywood icon recounts the story of her glamorous and scandalous life.",
    coverColor: "bg-rose-500",
  },
  {
    id: 6,
    title: "Educated",
    author: "Tara Westover",
    description: "A memoir about a young woman who leaves her survivalist family and goes on to earn a PhD from Cambridge.",
    coverColor: "bg-indigo-500",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen p-8 sm:p-20">
      <div className="max-w-7xl mx-auto">
        <header className="mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            Book Recommendations
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Discover your next great read from our curated collection
          </p>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {books.map((book) => (
            <Link
              key={book.id}
              href={`/${book.title.toLowerCase().replace(/\s+/g, "-")}`}
              className="group"
            >
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden">
                <div className={`${book.coverColor} h-48 flex items-center justify-center`}>
                  <span className="text-white text-2xl font-bold px-4 text-center">
                    {book.title}
                  </span>
                </div>
                <div className="p-6">
                  <h2 className="text-xl font-semibold mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {book.title}
                  </h2>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                    by {book.author}
                  </p>
                  <p className="text-gray-700 dark:text-gray-300 text-sm line-clamp-3">
                    {book.description}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
