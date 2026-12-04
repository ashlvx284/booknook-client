"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { authClient } from "../lib/auth-client";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

function getAuthHeaders() {
  if (typeof window === "undefined") return { "Content-Type": "application/json" };
  const token =
    localStorage.getItem("booknook_token") || localStorage.getItem("token");
  return token
    ? { "Content-Type": "application/json", Authorization: `Bearer ${token}` }
    : { "Content-Type": "application/json" };
}

export default function MyBooksPage() {
  const { data: session, isPending } = authClient.useSession();
  const userEmail = session?.user?.email || "";

  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState("");

  const [editingBook, setEditingBook] = useState(null);
  const [savingEdit, setSavingEdit] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    category: "",
    totalCopies: 1,
    image: "",
    description: "",
  });

  const fetchMyBooks = useCallback(async () => {
    if (!userEmail) {
      setLoading(false);
      return;
    }

    setLoading(true);
    setError("");
    try {
      const res = await fetch(
        `${API_URL}/books?addedByEmail=${encodeURIComponent(userEmail)}`,
        { cache: "no-store" }
      );
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data?.message || "Failed to load your books.");
      }
      setBooks(Array.isArray(data.books) ? data.books : []);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }, [userEmail]);

  useEffect(() => {
    if (!isPending) {
      fetchMyBooks();
    }
  }, [isPending, fetchMyBooks]);

  const openEditModal = (book) => {
    setEditingBook(book);
    setFormData({
      title: book.title || "",
      author: book.author || "",
      category: book.category || "",
      totalCopies: book.totalCopies ?? 1,
      image: book.image || "",
      description: book.description || "",
    });
  };

  const handleUpdateSubmit = async (e) => {
    e.preventDefault();
    if (!editingBook?._id) return;

    setSavingEdit(true);
    setError("");
    try {
      const res = await fetch(`${API_URL}/books/${editingBook._id}`, {
        method: "PATCH",
        headers: getAuthHeaders(),
        body: JSON.stringify({
          ...formData,
          totalCopies: Number(formData.totalCopies),
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) {
        throw new Error(data?.message || "Failed to update book.");
      }

      setBooks((prev) =>
        prev.map((item) =>
          item._id === editingBook._id
            ? { ...item, ...formData, totalCopies: Number(formData.totalCopies) }
            : item
        )
      );
      setEditingBook(null);
    } catch (err) {
      setError(err.message || "Could not update book.");
    } finally {
      setSavingEdit(false);
    }
  };

  const handleDelete = async (bookId) => {
    setDeletingId(bookId);
    setError("");
    try {
      const res = await fetch(`${API_URL}/books/${bookId}`, {
        method: "DELETE",
        headers: getAuthHeaders(),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) {
        throw new Error(data?.message || "Failed to delete book.");
      }

      setBooks((prev) => prev.filter((b) => b._id !== bookId));
    } catch (err) {
      setError(err.message || "Could not delete book.");
    } finally {
      setDeletingId("");
    }
  };

  if (isPending || loading) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-12 text-center">
        Loading your books...
      </div>
    );
  }

  if (!userEmail) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-12 text-center space-y-4">
        <p>Please log in to view your books.</p>
        <Link href="/login" className="underline text-sm font-medium">
          Go to Login
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-10 space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">My Books</h1>
          <p className="text-sm text-gray-500">Books added by {userEmail}</p>
        </div>
        <Link
          href="/add-book"
          className="px-4 py-2 rounded-lg bg-amber-600 text-white text-sm font-medium"
        >
          + Add New Book
        </Link>
      </div>

      {error && (
        <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-500 text-sm">
          {error}
        </div>
      )}

      {books.length === 0 ? (
        <div className="rounded-xl border p-10 text-center space-y-4">
          <p className="text-gray-500">You haven&apos;t added any books yet.</p>
          <Link
            href="/add-book"
            className="inline-block px-4 py-2 rounded-lg border text-sm font-medium"
          >
            Add your first book
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {books.map((book) => (
            <div
              key={book._id}
              className="rounded-xl border p-4 flex gap-4 items-start justify-between"
            >
              <div className="flex gap-4">
                {book.image && (
                  <img
                    src={book.image}
                    alt={book.title}
                    className="w-20 h-24 object-cover rounded-lg shrink-0"
                  />
                )}
                <div className="space-y-1">
                  <h2 className="font-semibold text-lg">{book.title}</h2>
                  <p className="text-sm text-gray-500">{book.author}</p>
                  <p className="text-xs text-gray-500">
                    {book.category} • Copies: {book.totalCopies ?? 0}
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => openEditModal(book)}
                  className="px-3 py-1.5 rounded-lg border text-xs font-medium cursor-pointer"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(book._id)}
                  disabled={deletingId === book._id}
                  className="px-3 py-1.5 rounded-lg bg-red-600 text-white text-xs font-medium disabled:opacity-50 cursor-pointer"
                >
                  {deletingId === book._id ? "..." : "Delete"}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {editingBook && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <form
            onSubmit={handleUpdateSubmit}
            className="w-full max-w-md rounded-xl bg-white dark:bg-stone-900 border p-6 space-y-4"
          >
            <h2 className="text-lg font-bold">Edit Book</h2>

            <input
              type="text"
              required
              placeholder="Title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full rounded-lg border px-3 py-2 text-sm bg-transparent"
            />
            <input
              type="text"
              required
              placeholder="Author"
              value={formData.author}
              onChange={(e) => setFormData({ ...formData, author: e.target.value })}
              className="w-full rounded-lg border px-3 py-2 text-sm bg-transparent"
            />
            <input
              type="text"
              required
              placeholder="Category"
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="w-full rounded-lg border px-3 py-2 text-sm bg-transparent"
            />
            <input
              type="number"
              min="0"
              required
              placeholder="Total Copies"
              value={formData.totalCopies}
              onChange={(e) =>
                setFormData({ ...formData, totalCopies: e.target.value })
              }
              className="w-full rounded-lg border px-3 py-2 text-sm bg-transparent"
            />
            <input
              type="url"
              placeholder="Image URL"
              value={formData.image}
              onChange={(e) => setFormData({ ...formData, image: e.target.value })}
              className="w-full rounded-lg border px-3 py-2 text-sm bg-transparent"
            />
            <textarea
              rows={3}
              required
              placeholder="Description"
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              className="w-full rounded-lg border px-3 py-2 text-sm bg-transparent"
            />

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditingBook(null)}
                className="px-4 py-2 rounded-lg border text-sm cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={savingEdit}
                className="px-4 py-2 rounded-lg bg-amber-600 text-white text-sm font-medium disabled:opacity-50 cursor-pointer"
              >
                {savingEdit ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}