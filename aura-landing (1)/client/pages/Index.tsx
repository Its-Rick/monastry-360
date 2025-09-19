import { Link } from "react-router-dom";

const HERO_IMG =
  "https://cdn.builder.io/api/v1/image/assets%2Fb2ae8477eafc47d689efd0122f1cdab3%2F31f5f2934a4349868822c9784d452ed1?format=webp&width=800";
const GALLERY_1 =
  "https://images.pexels.com/photos/8348265/pexels-photo-8348265.jpeg?auto=compress&cs=tinysrgb&w=1200";
const GALLERY_2 =
  "https://images.pexels.com/photos/31215081/pexels-photo-31215081.jpeg?auto=compress&cs=tinysrgb&w=1200";

export default function Index() {
  return (
    <div>
      {/* Hero */}
      <section className="relative isolate overflow-hidden">
        <img
          src={HERO_IMG}
          alt="Himalayan monastery landscape"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-black/10" />
        <div className="container relative z-10 min-h-[80vh] lg:min-h-[88vh] flex items-center">
          <div className="max-w-3xl text-white">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-2 text-sm font-medium backdrop-blur shadow-sm ring-1 ring-white/20">
              <span
                className="inline-block h-2.5 w-2.5 rounded-full bg-primary"
                aria-hidden
              />
              Over 200+ Sacred Monasteries
            </div>

            <h1 className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-[-1.2px] drop-shadow-md">
              <span className="block font-headline lg:font-display opacity-60 lg:opacity-100">
                Discover the Sacred
              </span>
              <span className="block font-headline lg:font-display text-primary">
                Monasteries of Sikkim
              </span>
            </h1>

            <p className="mt-5 text-lg sm:text-xl text-white/90">
              Immerse yourself in 17th-century spiritual heritage through
              virtual tours, digital archives, and guided experiences across the
              Himalayas.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm ring-1 ring-white/20">
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                >
                  <path d="M21 10c0 7-9 12-9 12S3 17 3 10a9 9 0 1 1 18 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                200+ Monasteries
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm ring-1 ring-white/20">
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                >
                  <path d="M3 3v5h5" />
                  <path d="M21 21v-5h-5" />
                  <path d="M3 21v-5h5" />
                  <path d="M21 3v5h-5" />
                </svg>
                300+ Years of History
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm ring-1 ring-white/20">
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                >
                  <circle cx="12" cy="12" r="10" />
                  <polygon points="10 8 16 12 10 16 10 8" />
                </svg>
                Interactive Tours
              </span>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/monasteries/rumtek"
                className="inline-flex items-center rounded-full bg-primary text-primary-foreground px-7 py-3.5 text-base font-semibold shadow-lg hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Start Virtual Tour
              </Link>
              <Link
                to="/map"
                className="inline-flex items-center rounded-full bg-white/10 px-7 py-3.5 text-base font-semibold ring-1 ring-white/20 hover:bg-white/20"
              >
                Explore Map
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="container py-16 lg:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight">
            A Digital Heritage Platform
          </h2>
          <p className="mt-4 text-foreground/70">
            Discover the spirit of Sikkim through its monasteries. Monastery360
            preserves cultural artifacts, festivals, and stories for travelers,
            researchers, and locals.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-xl border border-border bg-card p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="h-40 w-full overflow-hidden rounded-lg">
              <img
                src={GALLERY_1}
                alt="Mural"
                className="h-full w-full object-cover"
              />
            </div>
            <h3 className="mt-4 text-lg font-bold">Stories & Heritage</h3>
            <p className="mt-2 text-sm text-foreground/70">
              Read about history, rituals, and living traditions of Sikkim’s
              monasteries.
            </p>
          </div>

          <div className="rounded-xl border border-border bg-card p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="h-40 w-full overflow-hidden rounded-lg">
              <img
                src={GALLERY_2}
                alt="Prayer flags"
                className="h-full w-full object-cover"
              />
            </div>
            <h3 className="mt-4 text-lg font-bold">360° Experiences</h3>
            <p className="mt-2 text-sm text-foreground/70">
              Step inside with panoramic tours that bring sacred spaces to life.
            </p>
          </div>

          <div className="rounded-xl border border-border bg-card p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="h-40 w-full overflow-hidden rounded-lg bg-muted grid place-items-center text-foreground/50">
              <span className="text-sm">Interactive Map Preview</span>
            </div>
            <h3 className="mt-4 text-lg font-bold">Plan Your Journey</h3>
            <p className="mt-2 text-sm text-foreground/70">
              Use the map to locate monasteries, festivals, and nearby
              attractions.
            </p>
          </div>
        </div>
      </section>

      {/* CTA strip */}
      <section className="bg-gradient-to-r from-primary to-accent text-primary-foreground">
        <div className="container py-10 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="font-display text-xl font-bold">
              Ready to explore?
            </h3>
            <p className="text-sm/relaxed opacity-90">
              Jump into the interactive map and discover monasteries across
              Sikkim.
            </p>
          </div>
          <Link
            to="/map"
            className="inline-flex items-center rounded-lg bg-black/10 px-5 py-2.5 font-semibold backdrop-blur hover:bg-black/20"
          >
            Open Map
          </Link>
        </div>
      </section>
    </div>
  );
}
