# Book Recommendations

A Next.js application for browsing and discovering book recommendations, built with Bun and Tailwind CSS.

## Features

- 📚 Browse curated book recommendations
- 📖 View detailed book information
- 🎨 Modern UI with Tailwind CSS
- 🌙 Dark mode support
- 📱 Fully responsive design

## Getting Started

### Prerequisites

Make sure you have Bun installed. If not, install it with:

```bash
curl -fsSL https://bun.sh/install | bash
```

### Installation

Install dependencies:

```bash
bun install
```

### Development

Run the development server:

```bash
bun dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

Build the production application:

```bash
bun run build
```

### Production

Run the production server:

```bash
bun start
```

## Project Structure

- `/app/page.tsx` - Home page with book grid
- `/app/[book-title]/page.tsx` - Dynamic book detail pages
- `/app/layout.tsx` - Root layout with metadata
- `/app/globals.css` - Global styles with Tailwind CSS

## Tech Stack

- [Next.js](https://nextjs.org/) - React framework
- [Bun](https://bun.sh) - Fast all-in-one JavaScript runtime
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [TypeScript](https://www.typescriptlang.org/) - Type safety
