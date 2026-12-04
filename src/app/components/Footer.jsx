import React from "react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-950 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Column */}
          <div className="md:col-span-2 space-y-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-lg font-bold tracking-tight text-stone-900 dark:text-stone-100"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-amber-600 text-white text-sm font-semibold">
                B
              </span>
              <span>
                Book
                <span className="text-amber-600 dark:text-amber-400">Nook</span>
              </span>
            </Link>
            <p className="text-sm text-stone-600 dark:text-stone-400 max-w-md leading-relaxed">
              A calm, modern reading space to discover books, manage personal
              collections, and track borrowed titles effortlessly.
            </p>
          </div>

          {/* Navigation Links */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-stone-900 dark:text-stone-200 mb-3">
              Library
            </h3>
            <ul className="space-y-2 text-sm text-stone-600 dark:text-stone-400">
              <li>
                <Link
                  href="/"
                  className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/books"
                  className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
                >
                  All Books
                </Link>
              </li>
              <li>
                <Link
                  href="/add-book"
                  className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
                >
                  Add Book
                </Link>
              </li>
            </ul>
          </div>

          {/* Account Links */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-stone-900 dark:text-stone-200 mb-3">
              Reader Space
            </h3>
            <ul className="space-y-2 text-sm text-stone-600 dark:text-stone-400">
              <li>
                <Link
                  href="/my-books"
                  className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
                >
                  My Books
                </Link>
              </li>
              <li>
                <Link
                  href="/my-borrows"
                  className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
                >
                  My Borrows
                </Link>
              </li>
              <li>
                <Link
                  href="/login"
                  className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
                >
                  Login / Account
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-stone-100 dark:border-stone-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500 dark:text-stone-400">
          <p>© {new Date().getFullYear()} BookNook. Crafted for thoughtful readers.</p>
          <p>Next.js • Tailwind CSS • MongoDB Atlas</p>
        </div>
      </div>
    </footer>
  );
}