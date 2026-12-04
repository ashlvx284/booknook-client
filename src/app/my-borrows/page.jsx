"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { authClient } from "../lib/auth-client";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

function getAuthHeaders() {
  if (typeof window === "undefined") return {};
  const token =
    localStorage.getItem("booknook_token") || localStorage.getItem("token");
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export default function MyBorrowsPage() {
  const { data: session, isPending } = authClient.useSession();
  const [borrows, setBorrows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [returningId, setReturningId] = useState(null);
  const [error, setError] = useState("");

  const userEmail = session?.user?.email?.toLowerCase();

  useEffect(() => {
    if (isPending) return;

    if (!userEmail) {
      setLoading(false);
      return;
    }

    const fetchBorrows = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await fetch(`${API_URL}/borrows`, {
          headers: {
            ...getAuthHeaders(),
          },
        });
        const data = await res.json();

        if (!res.ok || !data.success) {
          throw new Error(data?.message || "Failed to load borrowed books.");
        }

        setBorrows(data.borrows || []);
      } catch (err) {
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchBorrows();
  }, [userEmail, isPending]);

  const handleReturnBook = async (borrowId) => {
    setReturningId(borrowId);
    try {
      const res = await fetch(`${API_URL}/borrows/${borrowId}`, {
        method: "DELETE",
        headers: {
          ...getAuthHeaders(),
        },
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) {
        throw new Error(data?.message || "Failed to return book.");
      }

      setBorrows((prev) => prev.filter((item) => item._id !== borrowId));
    } catch (err) {
      alert(err.message);
    } finally {
      setReturningId(null);
    }
  };

  if (isPending || loading) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-12 text-center">
        Loading borrowed books...
      </div>
    );
  }

  if (!session?.user) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center space-y-4">
        <h1 className="text-2xl font-bold">My Borrows</h1>
        <p className="text-gray-500">
          Please log in to view your borrowed books.
        </p>
        <Link
          href="/login"
          className="inline-block px-5 py-2.5 rounded-lg bg-black text-white"
        >
          Go to Login
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-10 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">My Borrows</h1>
          <p className="text-sm text-gray-500">Borrowed books for {userEmail}</p>
        </div>
        <Link
          href="/books"
          className="px-4 py-2 rounded-lg border text-sm font-medium"
        >
          Browse Catalog
        </Link>
      </div>

      {error && (
        <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/30 text-red-500 text-sm">
          {error}
        </div>
      )}

      {borrows.length === 0 ? (
        <div className="p-10 rounded-xl border border-dashed text-center space-y-3">
          <p className="text-gray-500">You haven&apos;t borrowed any books yet.</p>
          <Link
            href="/books"
            className="inline-block px-4 py-2 rounded-lg bg-black text-white text-sm"
          >
            Explore Books
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {borrows.map((item) => (
            <div
              key={item._id}
              className="rounded-xl border p-4 flex flex-wrap items-center justify-between gap-4"
            >
              <div className="flex items-center gap-4">
                {item.bookImage && (
                  <img
                    src={item.bookImage}
                    alt={item.bookTitle}
                    className="w-14 h-20 object-cover rounded-md"
                  />
                )}
                <div className="space-y-1">
                  <h2 className="font-semibold text-lg">{item.bookTitle}</h2>
                  <p className="text-xs text-gray-500">
                    Borrowed: {item.borrowDate} • Return by: {item.returnDate}
                  </p>
                </div>
              </div>

              <button
                disabled={returningId === item._id}
                onClick={() => handleReturnBook(item._id)}
                className="px-4 py-2 rounded-lg bg-black text-white text-sm disabled:opacity-50 cursor-pointer"
              >
                {returningId === item._id ? "Returning..." : "Return Book"}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}