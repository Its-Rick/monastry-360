import { useParams, Link } from "react-router-dom";
import { MONASTERIES } from "@/data/monasteries";

export default function MonasteryDetailPage() {
  const { id } = useParams();
  const m = MONASTERIES.find((x) => x.id === id);

  if (!m) {
    return (
      <div className="container py-10">
        <h1 className="text-2xl font-bold">Monastery not found</h1>
        <Link to="/map" className="mt-3 inline-block text-primary underline">
          Back to map
        </Link>
      </div>
    );
  }

  return (
    <div className="container py-10">
      <div className="h-56 w-full rounded-xl overflow-hidden">
        {m.image ? (
          <img
            src={m.image}
            alt={m.name}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="h-full w-full bg-muted" />
        )}
      </div>
      <div className="mt-6 grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <h1 className="text-3xl font-extrabold tracking-tight">{m.name}</h1>
          <div className="text-sm text-foreground/60">{m.location}</div>
          <p className="mt-4 text-foreground/80 leading-relaxed">
            {m.description}
          </p>
          <p className="mt-2 text-foreground/70 leading-relaxed">{m.history}</p>
          <button className="mt-5 inline-flex items-center rounded-md bg-primary text-primary-foreground px-4 py-2 text-sm font-semibold shadow-sm hover:bg-primary/90">
            Start 360° Virtual Tour
          </button>
          <h2 className="mt-8 text-xl font-bold">Gallery</h2>
          <div className="mt-3 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {m.gallery.map((src, i) => (
              <div key={i} className="rounded-lg overflow-hidden">
                <img
                  src={src}
                  alt={`${m.name} ${i + 1}`}
                  className="h-40 w-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
        <aside>
          <h3 className="text-lg font-bold">Cultural Calendar</h3>
          <ul className="mt-3 space-y-3">
            {m.events.map((e, idx) => (
              <li key={idx} className="rounded-lg border border-border p-3">
                <div className="text-sm font-semibold">{e.title}</div>
                <div className="text-xs text-foreground/60">{e.date}</div>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </div>
  );
}
