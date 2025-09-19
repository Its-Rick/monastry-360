import { useAuth } from "@/context/AuthContext";

export default function ProfilePage() {
  const { user, signOut } = useAuth();
  return (
    <div className="container py-12">
      <h1 className="text-3xl font-extrabold tracking-tight">Profile</h1>
      {!user ? (
        <>
          <p className="mt-2 text-foreground/70">Sign in to manage favorites, contributions, and tours.</p>
          <div className="mt-8 rounded-xl border border-border bg-card p-6 shadow-sm">
            <div className="text-sm text-foreground/60">You are not signed in.</div>
          </div>
        </>
      ) : (
        <div className="mt-6 max-w-lg rounded-xl border border-border bg-card p-6 shadow-sm">
          <div className="text-sm text-foreground/70">Signed in as</div>
          <div className="text-lg font-semibold">{user.email}</div>
          <button
            onClick={() => signOut()}
            className="mt-4 inline-flex items-center rounded-md border border-border px-4 py-2 text-sm font-semibold hover:bg-accent"
          >
            Sign out
          </button>
        </div>
      )}
    </div>
  );
}
