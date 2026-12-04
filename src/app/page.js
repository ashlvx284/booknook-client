import Link from "next/link";
import HeroSlider from "./components/HeroSlider";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

const FALLBACK_ARRIVALS = [
  {
    _id: null,
    title: "The Midnight Library",
    author: "Matt Haig",
    category: "Fiction",
    totalCopies: 4,
    tag: "New Arrival",
  },
  {
    _id: null,
    title: "Atomic Habits",
    author: "James Clear",
    category: "Self-Growth",
    totalCopies: 6,
    tag: "Trending",
  },
  {
    _id: null,
    title: "The Psychology of Money",
    author: "Morgan Housel",
    category: "Finance",
    totalCopies: 3,
    tag: "New Arrival",
  },
  {
    _id: null,
    title: "Project Hail Mary",
    author: "Andy Weir",
    category: "Sci-Fi",
    totalCopies: 5,
    tag: "Fresh Stock",
  },
];

const CURATED_ZONES = [
  {
    name: "Late-Night Fiction",
    desc: "Atmospheric stories, character-driven mysteries, and reflective novels.",
    count: "120+ Titles",
  },
  {
    name: "Minds & Habits",
    desc: "Practical psychology, focus, and daily systems for steady growth.",
    count: "85+ Titles",
  },
  {
    name: "Sci-Fi & Cosmos",
    desc: "Speculative worlds, orbital voyages, and big-idea engineering.",
    count: "64+ Titles",
  },
];

const EXPERIENCE_PILLARS = [
  {
    step: "01",
    title: "Curate & Discover",
    desc: "Browse fresh releases, check real-time copy counts, and spot books that match your reading mood.",
  },
  {
    step: "02",
    title: "Borrow Without Friction",
    desc: "Reserve available copies cleanly and keep track of active borrows from a single organized view.",
  },
  {
    step: "03",
    title: "Own Your Shelf",
    desc: "Add new titles, edit details anytime, and maintain a personal library that stays in sync.",
  },
];

async function getLatestBooks() {
  try {
    const res = await fetch(`${API_URL}/books`, { cache: "no-store" });
    if (!res.ok) return [];
    const data = await res.json();
    if (!data?.success || !Array.isArray(data.books)) return [];
    return data.books.slice(0, 4);
  } catch {
    return [];
  }
}

export default async function Home() {
  const liveBooks = await getLatestBooks();
  const displayBooks = liveBooks.length > 0 ? liveBooks : FALLBACK_ARRIVALS;

  return (
    <div className="w-full">
      {/* Swiper.js Hero Slider */}
      <HeroSlider />

      {/* New Arrivals Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">
              Fresh on the Shelf
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-stone-900 dark:text-stone-100">
              New Arrivals
            </h2>
          </div>

          <Link
            href="/books"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-700 hover:text-amber-600 dark:text-amber-400 dark:hover:text-amber-300 transition-colors"
          >
            <span>View All Books</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayBooks.map((book, idx) => {
            const copies = Number(book.totalCopies ?? book.copies ?? 0);
            const detailsHref = book._id ? `/books/${book._id}` : "/books";

            return (
              <article
                key={book._id || `${book.title}-${idx}`}
                className="group rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/70 p-5 flex flex-col justify-between shadow-xs hover:shadow-md hover:border-amber-500/40 transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="inline-block rounded-md bg-amber-50 dark:bg-amber-950/60 px-2.5 py-1 text-xs font-medium text-amber-800 dark:text-amber-300">
                      {book.category || "General"}
                    </span>
                    <span className="text-xs font-medium text-stone-500 dark:text-stone-400">
                      {book.tag || (copies > 0 ? "Available" : "Out of Stock")}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-stone-900 dark:text-stone-100 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors line-clamp-1">
                    {book.title}
                  </h3>
                  <p className="mt-1 text-sm text-stone-600 dark:text-stone-400 line-clamp-1">
                    by {book.author}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-stone-100 dark:border-stone-800 flex items-center justify-between text-xs">
                  <span
                    className={`font-medium ${
                      copies > 0
                        ? "text-emerald-700 dark:text-emerald-400"
                        : "text-rose-600 dark:text-rose-400"
                    }`}
                  >
                    {copies} copies available
                  </span>
                  <Link
                    href={detailsHref}
                    className="font-semibold text-stone-800 dark:text-stone-200 hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
                  >
                    Details →
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Extra Section 1: Curated Reading Zones */}
      <section className="border-y border-stone-200/80 dark:border-stone-800/80 bg-stone-100/70 dark:bg-stone-900/40 py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">
              Curated Collections
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-stone-900 dark:text-stone-100">
              Reading Zones by Mood
            </h2>
            <p className="mt-2 text-sm sm:text-base text-stone-600 dark:text-stone-400">
              Pick a space that fits how you want to read today—quiet
              storytelling, sharp non-fiction, or imaginative escapes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CURATED_ZONES.map((zone) => (
              <div
                key={zone.name}
                className="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-6 flex flex-col justify-between shadow-xs"
              >
                <div>
                  <span className="inline-block rounded-full bg-stone-100 dark:bg-stone-800 px-3 py-1 text-xs font-semibold text-stone-700 dark:text-stone-300 mb-4">
                    {zone.count}
                  </span>
                  <h3 className="text-xl font-bold text-stone-900 dark:text-stone-100">
                    {zone.name}
                  </h3>
                  <p className="mt-2 text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
                    {zone.desc}
                  </p>
                </div>

                <div className="mt-6">
                  <Link
                    href="/books"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-700 hover:text-amber-600 dark:text-amber-400 dark:hover:text-amber-300"
                  >
                    <span>Explore Zone</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Extra Section 2: Reader Workflow & Spotlight Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="rounded-3xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/80 p-6 sm:p-10 shadow-xs">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-stone-200/80 dark:border-stone-800">
            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                Why BookNook
              </p>
              <h2 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-stone-900 dark:text-stone-100">
                Built for Unhurried Reading & Clean Tracking
              </h2>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/add-book"
                className="inline-flex items-center justify-center rounded-xl bg-amber-600 hover:bg-amber-700 text-white px-5 py-2.5 text-sm font-semibold transition-colors"
              >
                Contribute a Book
              </Link>
              <Link
                href="/my-borrows"
                className="inline-flex items-center justify-center rounded-xl border border-stone-300 dark:border-stone-700 hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-800 dark:text-stone-200 px-5 py-2.5 text-sm font-medium transition-colors"
              >
                Track Borrows
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8">
            {EXPERIENCE_PILLARS.map((item) => (
              <div key={item.step} className="space-y-2">
                <span className="text-xs font-mono font-bold text-amber-600 dark:text-amber-400">
                  STEP {item.step}
                </span>
                <h3 className="text-lg font-bold text-stone-900 dark:text-stone-100">
                  {item.title}
                </h3>
                <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}