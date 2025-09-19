import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import { MONASTERIES, Monastery } from "@/data/monasteries";

// Ensure marker icons resolve when using CDN CSS
L.Icon.Default.mergeOptions({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  tooltipAnchor: [16, -28],
  shadowSize: [41, 41],
});

function FlyTo({ center }: { center: [number, number] | null }) {
  const map = useMap();
  useMemo(() => {
    if (center) map.flyTo(center, 11, { duration: 0.8 });
  }, [center, map]);
  return null;
}

export default function MapPage() {
  const [selected, setSelected] = useState<Monastery | null>(null);

  // Default center roughly on Sikkim
  const center: [number, number] = [27.33, 88.61];

  return (
    <div className="container py-6">
      <div className="grid lg:grid-cols-[1fr_380px] gap-6">
        <div className="rounded-xl border border-border bg-muted/40 h-[70vh] overflow-hidden shadow-sm">
          <MapContainer center={center} zoom={9} className="h-full w-full">
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {MONASTERIES.map((m) => (
              <Marker
                key={m.id}
                position={[m.lat, m.lon]}
                eventHandlers={{ click: () => setSelected(m) }}
              >
                <Popup>
                  <div className="font-semibold">{m.name}</div>
                  <div className="text-xs text-foreground/60">{m.location}</div>
                  <div className="mt-2">
                    <Link
                      className="text-primary underline"
                      to={`/monasteries/${m.id}`}
                    >
                      View details
                    </Link>
                  </div>
                </Popup>
              </Marker>
            ))}
            <FlyTo center={selected ? [selected.lat, selected.lon] : null} />
          </MapContainer>
        </div>
        <aside className="rounded-xl border border-border bg-card p-4 shadow-sm h-[70vh] overflow-y-auto">
          <h2 className="text-lg font-bold">Monastery Details</h2>
          {!selected ? (
            <p className="text-sm text-foreground/70 mt-1">
              Select a pin to view details.
            </p>
          ) : (
            <div className="mt-3">
              <div className="rounded-lg overflow-hidden">
                {selected.image ? (
                  <img
                    src={selected.image}
                    alt={selected.name}
                    className="h-40 w-full object-cover"
                  />
                ) : (
                  <div className="h-40 w-full bg-muted" />
                )}
              </div>
              <div className="mt-3">
                <div className="text-xl font-semibold leading-tight">
                  {selected.name}
                </div>
                <div className="text-sm text-foreground/60">
                  {selected.location}
                </div>
              </div>
              <div className="mt-4 flex justify-end gap-2">
                <Link
                  to={`/monasteries/${selected.id}`}
                  className="inline-flex items-center rounded-md bg-primary text-primary-foreground px-3 py-1.5 text-xs font-semibold hover:bg-primary/90"
                >
                  View Details
                </Link>
                <button
                  onClick={() => setSelected(null)}
                  className="inline-flex items-center rounded-md border border-border px-3 py-1.5 text-xs font-semibold hover:bg-accent"
                >
                  Clear
                </button>
              </div>
            </div>
          )}

          <h3 className="mt-6 text-sm font-semibold">Browse all</h3>
          <div className="mt-2 space-y-4">
            {MONASTERIES.map((m) => (
              <div key={m.id} className="rounded-lg border border-border p-3">
                <div className="flex items-center gap-3">
                  <div className="h-14 w-14 rounded-md bg-muted overflow-hidden">
                    {m.image ? (
                      <img
                        src={m.image}
                        alt="thumb"
                        className="h-full w-full object-cover"
                      />
                    ) : null}
                  </div>
                  <div className="flex-1">
                    <div className="font-medium">{m.name}</div>
                    <div className="text-xs text-foreground/60">
                      {m.location}
                    </div>
                  </div>
                </div>
                <div className="mt-3 flex justify-end gap-2">
                  <button
                    onClick={() => setSelected(m)}
                    className="inline-flex items-center rounded-md border border-border px-3 py-1.5 text-xs font-semibold hover:bg-accent"
                  >
                    Focus on map
                  </button>
                  <Link
                    to={`/monasteries/${m.id}`}
                    className="inline-flex items-center rounded-md bg-primary text-primary-foreground px-3 py-1.5 text-xs font-semibold hover:bg-primary/90"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}
