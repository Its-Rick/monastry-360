import { useMemo, useState } from "react";
import { MONASTERIES } from "@/data/monasteries";

type MonthKey =
  | "Jan"
  | "Feb"
  | "Mar"
  | "Apr"
  | "May"
  | "Jun"
  | "Jul"
  | "Aug"
  | "Sep"
  | "Oct"
  | "Nov"
  | "Dec";
const MONTH_ORDER: MonthKey[] = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

interface CalendarItem {
  id: string;
  monasteryId: string;
  monastery: string;
  title: string;
  month: MonthKey;
}

export default function CalendarPage() {
  const [monasteryFilter, setMonasteryFilter] = useState<string>("all");
  const [monthFilter, setMonthFilter] = useState<"all" | MonthKey>("all");
  const [q, setQ] = useState("");

  const items = useMemo<CalendarItem[]>(() => {
    const out: CalendarItem[] = [];
    for (const m of MONASTERIES) {
      for (const ev of m.events) {
        const month = (ev.date.split(" ")[0] || "").trim() as MonthKey;
        out.push({
          id: `${m.id}-${ev.title.replace(/\s+/g, "-").toLowerCase()}`,
          monasteryId: m.id,
          monastery: m.name,
          title: ev.title,
          month: MONTH_ORDER.includes(month) ? month : "Jan",
        });
      }
    }
    return out.sort(
      (a, b) => MONTH_ORDER.indexOf(a.month) - MONTH_ORDER.indexOf(b.month),
    );
  }, []);

  const filtered = items.filter((it) => {
    if (monasteryFilter !== "all" && it.monasteryId !== monasteryFilter)
      return false;
    if (monthFilter !== "all" && it.month !== monthFilter) return false;
    if (
      q &&
      !`${it.title} ${it.monastery}`.toLowerCase().includes(q.toLowerCase())
    )
      return false;
    return true;
  });

  return (
    <div className="container py-12">
      <div className="max-w-4xl">
        <h1 className="text-3xl font-extrabold tracking-tight">
          Cultural Calendar
        </h1>
        <p className="mt-2 text-foreground/70">
          Upcoming festivals and rituals across Sikkim’s monasteries.
        </p>

        {/* Filters */}
        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search events or monasteries"
            className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
          />
          <select
            value={monasteryFilter}
            onChange={(e) => setMonasteryFilter(e.target.value)}
            className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
          >
            <option value="all">All Monasteries</option>
            {MONASTERIES.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name}
              </option>
            ))}
          </select>
          <select
            value={monthFilter}
            onChange={(e) => setMonthFilter(e.target.value as any)}
            className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
          >
            <option value="all">Any Month</option>
            {MONTH_ORDER.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </div>

        {/* List */}
        <div className="mt-8 grid gap-4">
          {filtered.map((e) => (
            <div
              key={e.id}
              className="rounded-xl border border-border bg-card p-5 shadow-sm"
            >
              <div className="flex items-start gap-4">
                <div className="shrink-0 rounded-md bg-primary/10 text-primary px-3 py-1 text-sm font-semibold">
                  {e.month}
                </div>
                <div>
                  <div className="font-semibold">{e.title}</div>
                  <div className="text-sm text-foreground/70">
                    {e.monastery}
                  </div>
                </div>
              </div>
            </div>
          ))}
          {filtered.length === 0 && (
            <div className="text-sm text-foreground/60">
              No events match your filters.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
