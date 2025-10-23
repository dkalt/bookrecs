'use cache'

// Fetch book cover from Open Library Covers API
// This API is free and doesn't require authentication
// Sizes: S (small), M (medium), L (large)
// Results are cached automatically with 'use cache'
export async function getBookCover(isbn: string): Promise<string | null> {
  try {
    // Open Library Covers API uses ISBN without dashes
    const cleanIsbn = isbn.replace(/-/g, '');

    // Return the cover URL directly
    // The API returns a 1x1 pixel image for missing covers, but that's ok
    // We'll handle the fallback in the UI
    const coverUrl = `https://covers.openlibrary.org/b/isbn/${cleanIsbn}-L.jpg`;

    return coverUrl;
  } catch (error) {
    console.error(`Error fetching book cover for ISBN ${isbn}:`, error);
    return null;
  }
}
