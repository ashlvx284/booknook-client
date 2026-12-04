"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { authClient } from "../../lib/auth-client";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

function getAuthHeaders() {
  if (typeof window === "undefined") return {};
  const token =
    localStorage.getItem("booknook_token") || localStorage.getItem("token");
  return token ? { "Content-Type": "application/json", Authorization: `Bearer ${token}` } : { "Content-Type": "application/json" };
}

export default function BookDetailsPage() {
  const { id } = useParams();
  const { data: session } = authClient.useSession();

  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [borrowing, setBorrowing] = useState(false);
  const [returnDate, setReturnDate] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) return;

    const fetchBook = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await fetch(`${API_URL}/books/${id}`);
        const data = await res.json();
        if (!res.ok || !data.success) {
          throw new Error(data?.message || "Failed to load book details.");
        }
        setBook(data.book);
      } catch (err) {
        setError(err.message || "Something went wrong.");
      } finally {
        setLoading(false);
      }
    };

    fetchBook();
  }, [id]);

  const handleBorrow = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    if (!session?.user) {
      setError("Please log in first to borrow this book.");
      return;
    }

    setBorrowing(true);
    try {
      const res = await fetch(`${API_URL}/borrows`, {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify({
          bookId: id,
          ...(returnDate ? { returnDate } : {}),
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) {
        throw new Error(data?.message || "Failed to borrow book.");
      }

      setBook((prev) =>
        prev ? { ...prev, totalCopies: Math.max((prev.totalCopies ?? 1) - 1, 0) } : prev
      );
      setMessage(data.message || "Book borrowed successfully!");
    } catch (err) {
      setError(err.message || "Could not borrow book.");
    } finally {
      setBorrowing(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 text-center">
        Loading book details...
      </div>
    );
  }

  if (!book) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 text-center space-y-4">
        <p className="text-red-500">{error || "Book not found."}</p>
        <Link href="/books" className="underline text-sm">
          Back to All Books
        </Link>
      </div>
    );
  }

  const availableCopies = book.totalCopies ?? 0;

  return (
    <div className="max-w-4xl mx-auto px-4 py-10 space-y-6">
      <Link href="/books" className="text-sm underline">
        ← Back to Catalog
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 rounded-xl border p-6">
        <div>
          {book.image && (
            <img
              src={book.image}
              alt={book.title}
              className="w-full h-80 object-cover rounded-lg"
            />
          )}
        </div>

        <div className="space-y-4">
          <h1 className="text-3xl font-bold">{book.title}</h1>
          <p className="text-gray-500">Author: {book.author}</p>
          <p className="text-sm text-gray-500">Category: {book.category}</p>
          <p className="text-sm font-medium">
            Available Copies: {availableCopies}
          </p>
          <p className="text-sm leading-relaxed">{book.description}</p>

          {message && (
            <div className="p-3 rounded-lg bg-green-500/10 border border-green-500/30 text-green-600 text-sm space-y-2">
              <p>{message}</p>
              <Link href="/my-borrows" className="inline-block underline font-medium">
                Go to My Borrows →
              </Link>
            </div>
          )}

          {error && (
            <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-500 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleBorrow} className="space-y-3 pt-2">
            <div>
              <label className="block text-xs text-gray-500 mb-1">
                Return Date (Optional — default 7 days)
              </label>
              <input
                type="date"
                value={returnDate}
                onChange={(e) => setReturnDate(e.target.value)}
                className="w-full rounded-lg border px-3 py-2 text-sm bg-transparent"
              />
            </div>

            <button
              type="submit"
              disabled={borrowing || availableCopies <= 0}
              className="w-full py-2.5 rounded-lg bg-black text-white text-sm font-medium disabled:opacity-50 cursor-pointer"
            >
              {availableCopies <= 0
                ? "Out of Stock"
                : borrowing
                ? "Borrowing..."
                : "Borrow Book"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}