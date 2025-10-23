import Link from "next/link";
import Image from "next/image";
import { booksData } from "@/lib/books";
import { getBookCover } from "@/lib/get-book-cover";

export default async function Home() {
  // Fetch all book covers in parallel
  const booksWithCovers = await Promise.all(
    booksData.map(async (book) => ({
      ...book,
      coverUrl: await getBookCover(book.isbn),
    }))
  );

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
          {booksWithCovers.map((book) => (
            <Link
              key={book.id}
              href={`/${book.slug}`}
              className="group"
            >
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden">
                <div className={`${book.coverColor} h-64 flex items-center justify-center relative overflow-hidden`}>
                  {book.coverUrl ? (
                    <Image
                      src={book.coverUrl}
                      alt={`${book.title} cover`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  ) : (
                    <span className="text-white text-2xl font-bold px-4 text-center">
                      {book.title}
                    </span>
                  )}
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
