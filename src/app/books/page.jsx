"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export default function AllBooksPage() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    let active = true;

    async function loadBooks() {
      try {
        setLoading(true);
        setError("");
        const res = await fetch(`${API_BASE}/books`, {
          cache: "no-store",
        });
        const data = await res.json();

        if (!res.ok || !data.success) {
          throw new Error(data.message || "Failed to fetch books.");
        }

        if (active) {
          setBooks(Array.isArray(data.books) ? data.books : []);
        }
      } catch (err) {
        if (active) {
          setError(err.message || "Could not load books from server.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadBooks();
    return () => {
      active = false;
    };
  }, []);

  const categories = useMemo(() => {
    const unique = new Set(
      books.map((b) => b.category).filter(Boolean)
    );
    return ["All", ...Array.from(unique)];
  }, [books]);

  const filteredBooks = useMemo(() => {
    return books.filter((book) => {
      const matchesCategory =
        selectedCategory === "All" ||
        book.category?.toLowerCase() === selectedCategory.toLowerCase();

      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        book.title?.toLowerCase().includes(q) ||
        book.author?.toLowerCase().includes(q) ||
        book.category?.toLowerCase().includes(q);

      return matchesCategory && matchesSearch;
    });
  }, [books, selectedCategory, searchQuery]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">
            Library Catalog
          </p>
          <h1 className="mt-1 text-3xl sm:text-4xl font-bold tracking-tight text-stone-900 dark:text-stone-100">
            All Books
          </h1>
          <p className="mt-2 text-sm sm:text-base text-stone-600 dark:text-stone-400">
            Explore available titles, filter by genre, and open any book to
            borrow or inspect details.
          </p>
        </div>

        <Link
          href="/add-book"
          className="inline-flex items-center justify-center rounded-xl bg-amber-600 hover:bg-amber-700 text-white px-4 py-2.5 text-sm font-semibold transition-colors w-fit"
        >
          + Add a Book
        </Link>
      </div>

      <div className="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/70 p-4 mb-8 flex flex-col sm:flex-row gap-4 items-stretch sm:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by title, author, or category..."
            className="w-full rounded-xl border border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-stone-950 px-4 py-2.5 text-sm text-stone-900 dark:text-stone-100 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {categories.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? "bg-amber-600 text-white"
                    : "bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-stone-700"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/60 p-4 animate-pulse space-y-4"
            >
              <div className="h-48 rounded-xl bg-stone-200 dark:bg-stone-800" />
              <div className="h-4 w-24 rounded bg-stone-200 dark:bg-stone-800" />
              <div className="h-5 w-3/4 rounded bg-stone-200 dark:bg-stone-800" />
              <div className="h-4 w-1/2 rounded bg-stone-200 dark:bg-stone-800" />
            </div>
          ))}
        </div>
      ) : error ? (
        <div className="rounded-2xl border border-rose-200 dark:border-rose-900/60 bg-rose-50/70 dark:bg-rose-950/30 p-6 text-center">
          <p className="text-sm font-semibold text-rose-700 dark:text-rose-300">
            {error}
          </p>
          <p className="mt-1 text-xs text-rose-600/80 dark:text-rose-400/80">
            Make sure booknook-server is running on port 5000.
          </p>
        </div>
      ) : filteredBooks.length === 0 ? (
        <div className="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/70 p-10 text-center space-y-3">
          <h2 className="text-lg font-bold text-stone-900 dark:text-stone-100">
            No books found
          </h2>
          <p className="text-sm text-stone-600 dark:text-stone-400 max-w-md mx-auto">
            {books.length === 0
              ? "Your library catalog is empty right now. Add a new book to get started."
              : "No books match your current search or category filter."}
          </p>
          {books.length === 0 && (
            <div className="pt-2">
              <Link
                href="/add-book"
                className="inline-flex items-center justify-center rounded-xl bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 text-sm font-semibold"
              >
                Add First Book
              </Link>
            </div>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredBooks.map((book) => {
            const copies = Number(book.totalCopies ?? 0);
            const available = copies > 0;

            return (
              <article
                key={book._id}
                className="group rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/75 overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-md hover:border-amber-500/40 transition-all"
              >
                <div>
                  <div className="relative h-52 w-full bg-stone-100 dark:bg-stone-800 overflow-hidden">
                    {book.image ? (
                      <img
                        src={book.image}
                        alt={book.title}
                        className="h-full w-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                      />
                    ) : (
                      <div className="h-full w-full flex items-center justify-center text-xs font-medium text-stone-400">
                        No Cover Image
                      </div>
                    )}

                    <span className="absolute top-3 left-3 rounded-md bg-white/90 dark:bg-stone-950/85 backdrop-blur px-2.5 py-1 text-xs font-semibold text-stone-800 dark:text-stone-200">
                      {book.category || "General"}
                    </span>
                  </div>

                  <div className="p-5">
                    <h2 className="text-lg font-bold text-stone-900 dark:text-stone-100 line-clamp-1 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                      {book.title}
                    </h2>
                    <p className="mt-1 text-sm text-stone-600 dark:text-stone-400 line-clamp-1">
                      by {book.author}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-3 border-t border-stone-100 dark:border-stone-800 flex items-center justify-between gap-2">
                  <span
                    className={`text-xs font-semibold ${
                      available
                        ? "text-emerald-700 dark:text-emerald-400"
                        : "text-rose-600 dark:text-rose-400"
                    }`}
                  >
                    {available ? `${copies} available` : "Out of stock"}
                  </span>

                  <Link
                    href={`/books/${book._id}`}
                    className="rounded-lg bg-stone-900 hover:bg-amber-600 dark:bg-stone-100 dark:text-stone-900 dark:hover:bg-amber-500 dark:hover:text-white text-white px-3 py-1.5 text-xs font-semibold transition-colors"
                  >
                    Details
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}