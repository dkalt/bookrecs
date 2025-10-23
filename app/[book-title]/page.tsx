import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getBookBySlug, getAllBookSlugs } from "@/lib/books";
import { getBookCover } from "@/lib/get-book-cover";

interface PageProps {
  params: Promise<{
    "book-title": string;
  }>;
}

export async function generateMetadata({ params }: PageProps) {
  const resolvedParams = await params;
  const bookSlug = resolvedParams["book-title"];
  const book = getBookBySlug(bookSlug);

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
  const book = getBookBySlug(bookSlug);

  if (!book) {
    notFound();
  }

  // Fetch the book cover
  const coverUrl = await getBookCover(book.isbn);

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
          <div className={`${book.coverColor} h-96 flex items-center justify-center relative overflow-hidden`}>
            {coverUrl ? (
              <Image
                src={coverUrl}
                alt={`${book.title} cover`}
                fill
                className="object-contain"
                sizes="(max-width: 768px) 100vw, 896px"
                priority
              />
            ) : (
              <h1 className="text-white text-4xl sm:text-5xl font-bold px-8 text-center">
                {book.title}
              </h1>
            )}
          </div>

          <div className="p-8 sm:p-12">
            <div className="mb-8">
              <h2 className="text-3xl font-bold mb-2">{book.title}</h2>
              <p className="text-xl text-gray-600 dark:text-gray-400 mb-4">
                by {book.author}
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {book.genre.map((g: string) => (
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
  return getAllBookSlugs().map((slug) => ({
    "book-title": slug,
  }));
}
