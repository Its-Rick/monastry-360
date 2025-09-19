import { useMemo, useState } from "react";
import { MONASTERIES } from "@/data/monasteries";

interface ArchiveItem {
  id: string;
  monasteryId: string;
  monastery: string;
  title: string;
  category: "Photograph" | "Mural" | "Manuscript";
  image: string;
}

const CATEGORIES: ArchiveItem["category"][] = [
  "Photograph",
  "Mural",
  "Manuscript",
];

export default function ArchivesPage() {
  const [q, setQ] = useState("");
  const [category, setCategory] = useState<"All" | ArchiveItem["category"]>(
    "All",
  );
  const [monastery, setMonastery] = useState<string>("all");

  const items = useMemo<ArchiveItem[]>(() => {
    const list: ArchiveItem[] = [];
    for (const m of MONASTERIES) {
      m.gallery.forEach((src, i) => {
        const cat = CATEGORIES[i % CATEGORIES.length];
        list.push({
          id: `${m.id}-${i}`,
          monasteryId: m.id,
          monastery: m.name,
          title: `${m.name} ${cat} ${i + 1}`,
          category: cat,
          image: src,
        });
      });
    }
    return list;
  }, []);

  const filtered = items.filter((it) => {
    if (
      q &&
      !`${it.title} ${it.monastery}`.toLowerCase().includes(q.toLowerCase())
    )
      return false;
    if (category !== "All" && it.category !== category) return false;
    if (monastery !== "all" && it.monasteryId !== monastery) return false;
    return true;
  });

  return (
    <div className="container py-12">
      <h1 className="text-3xl font-extrabold tracking-tight">Archives</h1>
      <p className="mt-2 text-foreground/70">
        Digitized manuscripts, murals, and photographs from Sikkim’s
        monasteries.
      </p>

      {/* Filters */}
      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search archives"
          className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
        />
        <select
          value={monastery}
          onChange={(e) => setMonastery(e.target.value)}
          className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
        >
          <option value="all">All Monasteries</option>
          {MONASTERIES.map((m) => (
            <option key={m.id} value={m.id}>
              {m.name}
            </option>
          ))}
        </select>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setCategory("All")}
            className={`rounded-full px-3 py-2 text-sm border ${category === "All" ? "bg-primary text-primary-foreground border-primary" : "border-border"}`}
          >
            All
          </button>
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`rounded-full px-3 py-2 text-sm border ${category === c ? "bg-primary text-primary-foreground border-primary" : "border-border"}`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((it) => (
          <div
            key={it.id}
            className="rounded-xl border border-border bg-card shadow-sm overflow-hidden"
          >
            <div className="h-44 w-full bg-muted">
              <img
                src={it.image}
                alt={it.title}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-4">
              <div className="text-xs text-foreground/60">
                {it.category} • {it.monastery}
              </div>
              <div className="mt-1 font-medium">{it.title}</div>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="text-sm text-foreground/60">
            No archive items match your filters.
          </div>
        )}
      </div>
    </div>
  );
}
