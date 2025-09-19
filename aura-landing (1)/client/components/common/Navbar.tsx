import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { cn } from "@/lib/utils";
import { useAuth } from "@/context/AuthContext";

const links = [
  { to: "/", label: "Home" },
  { to: "/map", label: "Map" },
  { to: "/calendar", label: "Calendar" },
  { to: "/archives", label: "Archives" },
  { to: "/profile", label: "Profile" },
];

function AuthActions({ mobile, onClickAfter }: { mobile?: boolean; onClickAfter?: () => void }) {
  const { user, signOut } = useAuth();
  if (!user)
    return (
      <Link
        to="/auth"
        onClick={onClickAfter}
        className={cn(
          "inline-flex items-center rounded-md bg-primary text-primary-foreground px-4 py-2 text-sm font-semibold shadow-sm hover:bg-primary/90",
          mobile && "w-max",
        )}
      >
        Sign in
      </Link>
    );
  return (
    <div className={cn("flex items-center gap-3", mobile && "w-max")}>
      <span className="text-sm text-foreground/70 hidden md:inline">{user.email}</span>
      <button
        onClick={async () => {
          await signOut();
          onClickAfter?.();
        }}
        className="inline-flex items-center rounded-md border border-border px-4 py-2 text-sm font-semibold hover:bg-accent"
      >
        Sign out
      </button>
    </div>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-background/80 border-b border-border">
      <div className="container flex items-center justify-between py-3">
        <Link to="/" className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-lg bg-primary text-primary-foreground grid place-items-center shadow-md">
            <span className="font-bold">M</span>
          </div>
          <span className="font-extrabold tracking-wide">Monastery360</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                cn(
                  "text-sm font-medium hover:text-primary transition-colors",
                  isActive ? "text-primary" : "text-foreground/70",
                )
              }
            >
              {l.label}
            </NavLink>
          ))}
          <AuthActions />
        </nav>
        <button
          className="md:hidden inline-flex items-center justify-center rounded-md border border-border px-3 py-2 text-sm"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          ☰
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t border-border bg-background">
          <div className="container py-3 grid gap-3">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  cn(
                    "text-sm font-medium",
                    isActive ? "text-primary" : "text-foreground/80",
                  )
                }
              >
                {l.label}
              </NavLink>
            ))}
            <AuthActions mobile onClickAfter={() => setOpen(false)} />
          </div>
        </div>
      )}
    </header>
  );
}
