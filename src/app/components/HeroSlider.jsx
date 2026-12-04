"use client";

import React from "react";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation, EffectFade } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/effect-fade";

const SLIDES = [
  {
    id: 1,
    badge: "Curated Digital & Physical Shelf",
    title: "Quiet Corners, Endless Stories.",
    subtitle:
      "Discover timeless classics, modern fiction, and thought-provoking reads tailored for calm reading sessions.",
    primaryCta: { label: "Explore All Books", href: "/books" },
    secondaryCta: { label: "Add a Book", href: "/add-book" },
    accentClass:
      "from-stone-900 via-stone-800 to-amber-950 dark:from-stone-950 dark:via-stone-900 dark:to-amber-950/70",
  },
  {
    id: 2,
    badge: "Seamless Borrowing Flow",
    title: "Borrow in Seconds, Read at Your Pace.",
    subtitle:
      "Track available copies, manage borrowed titles effortlessly, and keep your personal reading list organized.",
    primaryCta: { label: "My Borrows", href: "/my-borrows" },
    secondaryCta: { label: "Browse Catalog", href: "/books" },
    accentClass:
      "from-zinc-900 via-stone-900 to-emerald-950 dark:from-stone-950 dark:via-zinc-900 dark:to-emerald-950/60",
  },
  {
    id: 3,
    badge: "Community & Personal Collection",
    title: "Build a Shelf Worth Returning To.",
    subtitle:
      "Add titles, update editions, and curate a clean library space that feels warm in both light and dark mode.",
    primaryCta: { label: "My Books", href: "/my-books" },
    secondaryCta: { label: "Get Started", href: "/login" },
    accentClass:
      "from-neutral-900 via-stone-800 to-orange-950 dark:from-stone-950 dark:via-neutral-900 dark:to-orange-950/60",
  },
];

export default function HeroSlider() {
  return (
    <section className="relative w-full">
      <Swiper
        modules={[Autoplay, Pagination, Navigation, EffectFade]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        spaceBetween={0}
        slidesPerView={1}
        loop={true}
        autoplay={{
          delay: 4500,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        pagination={{ clickable: true }}
        navigation={true}
        className="w-full h-[420px] sm:h-[480px] lg:h-[520px] booknook-swiper"
      >
        {SLIDES.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div
              className={`relative w-full h-full bg-gradient-to-br ${slide.accentClass} text-white flex items-center`}
            >
              <div className="max-w-7xl mx-auto w-full px-6 sm:px-10 lg:px-14">
                <div className="max-w-2xl space-y-5">
                  <span className="inline-flex items-center rounded-full border border-amber-400/30 bg-amber-500/15 px-3.5 py-1 text-xs font-medium tracking-wide text-amber-300">
                    {slide.badge}
                  </span>

                  <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight">
                    {slide.title}
                  </h1>

                  <p className="text-sm sm:text-base text-stone-200/90 leading-relaxed max-w-xl">
                    {slide.subtitle}
                  </p>

                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <Link
                      href={slide.primaryCta.href}
                      className="inline-flex items-center justify-center rounded-xl bg-amber-600 hover:bg-amber-500 text-white px-5 py-2.5 text-sm font-semibold shadow-sm transition-colors"
                    >
                      {slide.primaryCta.label}
                    </Link>

                    <Link
                      href={slide.secondaryCta.href}
                      className="inline-flex items-center justify-center rounded-xl border border-white/25 bg-white/10 hover:bg-white/15 text-white px-5 py-2.5 text-sm font-medium backdrop-blur-sm transition-colors"
                    >
                      {slide.secondaryCta.label}
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <style jsx global>{`
        .booknook-swiper .swiper-button-next,
        .booknook-swiper .swiper-button-prev {
          color: #fbbf24;
          width: 38px;
          height: 38px;
          border-radius: 9999px;
          background: rgba(24, 24, 27, 0.55);
          backdrop-filter: blur(6px);
        }
        .booknook-swiper .swiper-button-next::after,
        .booknook-swiper .swiper-button-prev::after {
          font-size: 15px;
          font-weight: 700;
        }
        .booknook-swiper .swiper-pagination-bullet {
          background: rgba(255, 255, 255, 0.55);
          opacity: 1;
        }
        .booknook-swiper .swiper-pagination-bullet-active {
          background: #f59e0b;
          width: 22px;
          border-radius: 9999px;
        }
        @media (max-width: 640px) {
          .booknook-swiper .swiper-button-next,
          .booknook-swiper .swiper-button-prev {
            display: none;
          }
        }
      `}</style>
    </section>
  );
}