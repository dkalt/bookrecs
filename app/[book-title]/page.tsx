import Link from "next/link";
import { notFound } from "next/navigation";

// Book database - in a real app, this would come from a database or API
const booksDatabase: Record<string, {
  title: string;
  author: string;
  description: string;
  longDescription: string;
  coverColor: string;
  publishYear: number;
  pages: number;
  genre: string[];
  rating: number;
}> = {
  "the-midnight-library": {
    title: "The Midnight Library",
    author: "Matt Haig",
    description: "A dazzling novel about all the choices that go into a life well lived.",
    longDescription: "Between life and death there is a library, and within that library, the shelves go on forever. Every book provides a chance to try another life you could have lived. To see how things would be if you had made other choices... Would you have done anything different, if you had the chance to undo your regrets?",
    coverColor: "bg-purple-500",
    publishYear: 2020,
    pages: 304,
    genre: ["Fiction", "Fantasy", "Contemporary"],
    rating: 4.2,
  },
  "project-hail-mary": {
    title: "Project Hail Mary",
    author: "Andy Weir",
    description: "A lone astronaut must save the earth from disaster in this propulsive science-driven thriller.",
    longDescription: "Ryland Grace is the sole survivor on a desperate, last-chance mission—and if he fails, humanity and the earth itself will perish. Except that right now, he doesn't know that. He can't even remember his own name, let alone the nature of his assignment or how to complete it.",
    coverColor: "bg-blue-500",
    publishYear: 2021,
    pages: 496,
    genre: ["Science Fiction", "Thriller", "Adventure"],
    rating: 4.7,
  },
  "the-song-of-achilles": {
    title: "The Song of Achilles",
    author: "Madeline Miller",
    description: "A tale of gods, kings, immortal fame and the human heart.",
    longDescription: "Achilles, 'the best of all the Greeks,' son of the cruel sea goddess Thetis and the legendary king Peleus, is strong, swift, and beautiful, irresistible to all who meet him. Patroclus is an awkward young prince, exiled from his homeland after an act of shocking violence. Brought together by chance, they forge an inseparable bond, despite risking the gods' wrath.",
    coverColor: "bg-amber-500",
    publishYear: 2011,
    pages: 378,
    genre: ["Historical Fiction", "Fantasy", "Romance"],
    rating: 4.4,
  },
  "atomic-habits": {
    title: "Atomic Habits",
    author: "James Clear",
    description: "An easy and proven way to build good habits and break bad ones.",
    longDescription: "No matter your goals, Atomic Habits offers a proven framework for improving--every day. James Clear, one of the world's leading experts on habit formation, reveals practical strategies that will teach you exactly how to form good habits, break bad ones, and master the tiny behaviors that lead to remarkable results.",
    coverColor: "bg-green-500",
    publishYear: 2018,
    pages: 320,
    genre: ["Self-Help", "Psychology", "Business"],
    rating: 4.8,
  },
  "the-seven-husbands-of-evelyn-hugo": {
    title: "The Seven Husbands of Evelyn Hugo",
    author: "Taylor Jenkins Reid",
    description: "A Hollywood icon recounts the story of her glamorous and scandalous life.",
    longDescription: "Aging and reclusive Hollywood movie icon Evelyn Hugo is finally ready to tell the truth about her glamorous and scandalous life. But when she chooses unknown magazine reporter Monique Grant for the job, no one is more astounded than Monique herself. Why her? Why now?",
    coverColor: "bg-rose-500",
    publishYear: 2017,
    pages: 400,
    genre: ["Historical Fiction", "Romance", "LGBT"],
    rating: 4.5,
  },
  "educated": {
    title: "Educated",
    author: "Tara Westover",
    description: "A memoir about a young woman who leaves her survivalist family and goes on to earn a PhD from Cambridge.",
    longDescription: "Tara Westover was seventeen the first time she set foot in a classroom. Born to survivalists in the mountains of Idaho, she prepared for the end of the world by stockpiling home-canned peaches and sleeping with her 'head-for-the-hills bag'. In the summer she stewed herbs for her mother, a midwife and healer, and in the winter she salvaged in her father's junkyard.",
    coverColor: "bg-indigo-500",
    publishYear: 2018,
    pages: 334,
    genre: ["Memoir", "Biography", "Non-Fiction"],
    rating: 4.6,
  },
};

interface PageProps {
  params: Promise<{
    "book-title": string;
  }>;
}

export async function generateMetadata({ params }: PageProps) {
  const resolvedParams = await params;
  const bookSlug = resolvedParams["book-title"];
  const book = booksDatabase[bookSlug];

  if (!book) {
    return {
      title: "Book Not Found",
    };
  }

  return {
    title: `${book.title} - Book Recommendations`,
    description: book.description,
  };
}

export default async function BookDetailPage({ params }: PageProps) {
  const resolvedParams = await params;
  const bookSlug = resolvedParams["book-title"];
  const book = booksDatabase[bookSlug];

  if (!book) {
    notFound();
  }

  return (
    <main className="min-h-screen p-8 sm:p-20">
      <div className="max-w-4xl mx-auto">
        <Link
          href="/"
          className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:underline mb-8"
        >
          ← Back to all books
        </Link>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl overflow-hidden">
          <div className={`${book.coverColor} h-64 flex items-center justify-center`}>
            <h1 className="text-white text-4xl sm:text-5xl font-bold px-8 text-center">
              {book.title}
            </h1>
          </div>

          <div className="p-8 sm:p-12">
            <div className="mb-8">
              <h2 className="text-3xl font-bold mb-2">{book.title}</h2>
              <p className="text-xl text-gray-600 dark:text-gray-400 mb-4">
                by {book.author}
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {book.genre.map((g) => (
                  <span
                    key={g}
                    className="px-3 py-1 bg-gray-200 dark:bg-gray-700 rounded-full text-sm"
                  >
                    {g}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
              <div className="text-center p-4 bg-gray-100 dark:bg-gray-700 rounded-lg">
                <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                  {book.rating}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Rating</div>
              </div>
              <div className="text-center p-4 bg-gray-100 dark:bg-gray-700 rounded-lg">
                <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                  {book.publishYear}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Published</div>
              </div>
              <div className="text-center p-4 bg-gray-100 dark:bg-gray-700 rounded-lg">
                <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                  {book.pages}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Pages</div>
              </div>
              <div className="text-center p-4 bg-gray-100 dark:bg-gray-700 rounded-lg">
                <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                  {book.genre.length}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Genres</div>
              </div>
            </div>

            <div className="mb-8">
              <h3 className="text-2xl font-semibold mb-4">About this book</h3>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                {book.longDescription}
              </p>
            </div>

            <div className="border-t border-gray-200 dark:border-gray-700 pt-8">
              <h3 className="text-xl font-semibold mb-4">Why you should read it</h3>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                {book.description}
              </p>
              <div className="flex gap-4">
                <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                  Add to Reading List
                </button>
                <button className="px-6 py-3 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                  Share
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export function generateStaticParams() {
  return Object.keys(booksDatabase).map((slug) => ({
    "book-title": slug,
  }));
}
