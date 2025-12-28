import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { useAuth } from "./AuthProvider";

export default function Carousel({ slides = [], autoRotateMs = 4000 }) {
  const [index, setIndex] = useState(0);
  const timeoutRef = useRef(null);

  useEffect(() => {
    startAutoRotate();
    return () => stopAutoRotate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

  const startAutoRotate = () => {
    stopAutoRotate();
    timeoutRef.current = setTimeout(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, autoRotateMs);
  };

  const stopAutoRotate = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  };

  const goTo = (i) => {
    setIndex(i);
  };

  const prev = () => {
    setIndex((i) => (i - 1 + slides.length) % slides.length);
  };

  const next = () => {
    setIndex((i) => (i + 1) % slides.length);
  };

  if (!slides || slides.length === 0) return null;

  function AuthEditControl() {
    const { profile } = useAuth();
    const canEdit =
      profile && (profile.role === "admin" || profile.role === "coach");
    if (!canEdit) return null;
    return (
      <div className="absolute top-3 right-3 z-20 flex items-center gap-2">
        <Link
          href="/dashboard/matches"
          className="inline-flex items-center px-3 py-1.5 rounded-full bg-white text-black text-sm font-semibold shadow hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-white/30"
        >
          Edit
        </Link>
        <button className="px-2 py-1 rounded-full bg-white/10 text-white text-sm">
          Manage
        </button>
      </div>
    );
  }

  return (
    <section
      className="relative w-full max-w-5xl mx-auto overflow-visible rounded-xl bg-gradient-to-br from-gray-900 to-gray-800 text-white shadow-lg px-2 sm:px-4"
      onMouseEnter={stopAutoRotate}
      onMouseLeave={startAutoRotate}
      aria-roledescription="carousel"
    >
      <div className="relative h-72 sm:h-80 md:h-96">
        {slides.map((slide, i) => {
          const active = i === index;
          return (
            <div
              key={i}
              className={`absolute inset-0 px-8 py-8 sm:px-10 sm:py-10 transition-opacity duration-700 ease-in-out transform ${
                active
                  ? "opacity-100 translate-x-0 z-10"
                  : "opacity-0 -translate-x-2 z-0"
              }`}
              aria-hidden={!active}
            >
              {/* Content variants */}
              {slide.type === "upcoming" && (
                <div className="h-full flex flex-col sm:flex-row items-start sm:items-center gap-6">
                  <div className="flex-1">
                    <h3 className="text-2xl sm:text-3xl font-semibold">
                      Upcoming Match
                    </h3>
                    <p className="mt-1 text-sm text-gray-300">
                      {slide.league || "Club Friendly"}
                    </p>
                    <p className="mt-3 text-xl sm:text-2xl font-extrabold">
                      {slide.teamA} <span className="text-gray-400">vs</span>{" "}
                      {slide.teamB}
                    </p>
                    <p className="mt-2 text-sm text-gray-300">
                      {slide.date} • {slide.venue}
                    </p>
                    <div className="mt-5 inline-flex items-center gap-3">
                      <a
                        href="#"
                        className="px-3 py-1 bg-yellow-600 text-sm rounded"
                      >
                        Tickets
                      </a>
                      <Link
                        href="/matches"
                        className="px-3 py-1 bg-white text-black text-sm rounded font-semibold"
                      >
                        Details
                      </Link>
                    </div>
                  </div>
                  <div className="flex-none text-right hidden sm:block">
                    <div className="text-sm text-gray-300">Kickoff</div>
                    <div className="mt-2 text-3xl font-extrabold">
                      {slide.time}
                    </div>
                  </div>
                </div>
              )}

              {slide.type === "result" && (
                <div className="h-full flex flex-col justify-center">
                  <h3 className="text-2xl sm:text-3xl font-semibold">
                    Latest Result
                  </h3>
                  <p className="mt-3 text-xl sm:text-2xl font-extrabold">
                    {slide.teamA} {slide.scoreA}{" "}
                    <span className="text-gray-400">-</span> {slide.scoreB}{" "}
                    {slide.teamB}
                  </p>
                  <p className="mt-2 text-sm text-gray-300">
                    {slide.date} • {slide.competition}
                  </p>
                  <p className="mt-3 text-sm text-gray-300">{slide.summary}</p>
                </div>
              )}

              {slide.type === "announcement" && (
                <div className="h-full flex flex-col justify-center">
                  <h3 className="text-2xl sm:text-3xl font-semibold">
                    Announcement
                  </h3>
                  <p className="mt-3 text-xl sm:text-2xl font-extrabold">
                    {slide.title}
                  </p>
                  <p className="mt-2 text-sm text-gray-300">{slide.date}</p>
                  <p className="mt-3 text-sm text-gray-300">{slide.body}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Edit control (admins/coaches only) */}
      <AuthEditControl />

      {/* Arrows */}
      <button
        onClick={prev}
        className="absolute left-2 sm:-left-6 top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white/30 shadow-md text-white"
        aria-label="Previous slide"
      >
        <span className="text-xl sm:text-2xl">‹</span>
      </button>

      <button
        onClick={next}
        className="absolute right-2 sm:-right-6 top-1/2 -translate-y-1/2 translate-x-1/2 w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white/30 shadow-md text-white"
        aria-label="Next slide"
      >
        <span className="text-xl sm:text-2xl">›</span>
      </button>

      {/* Indicators */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-3">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={`w-3 h-3 rounded-full ${
              i === index ? "bg-white" : "bg-gray-600"
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
