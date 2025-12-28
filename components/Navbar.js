import Link from "next/link";
import { useRef, useState, useEffect } from "react";
import { useRouter } from "next/router";
import { useAuth } from "./AuthProvider";

export default function Navbar() {
  const { user, profile, signOut } = useAuth();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (!menuRef.current) return;
      if (!menuRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("click", handler);
    return () => document.removeEventListener("click", handler);
  }, []);

  const badge = () => {
    // player: show jersey; coach/admin: show role initial
    if (profile?.jersey_number)
      return (
        <div className="w-8 h-8 rounded-full bg-primary text-black flex items-center justify-center font-bold text-sm">
          #{profile.jersey_number}
        </div>
      );
    const initial =
      (profile?.role || user?.email || "")[0]?.toUpperCase() || "U";
    return (
      <div className="w-8 h-8 rounded-full bg-white/10 text-white flex items-center justify-center font-semibold text-sm">
        {initial}
      </div>
    );
  };

  return (
    <div className="flex items-center justify-between py-4">
      <div className="flex items-center gap-3">
        <img
          src="/images/logo.svg"
          alt="MCC All Stars"
          width={44}
          height={44}
        />
        <div>
          <div className="logo-text text-textMain">MCC All Stars</div>
          <div className="text-xs text-textMuted">Sports analytics</div>
        </div>
      </div>

      <nav className="flex items-center gap-4 text-sm flex-wrap">
        <Link href="/" className="text-primary">
          Home
        </Link>
        <Link href="/about" className="text-textMuted">
          About
        </Link>
        {user && (
          <Link href="/dashboard" className="text-textMuted">
            Dashboard
          </Link>
        )}

        {user ? (
          <div className="relative" ref={menuRef}>
            <Link
              href="/profile"
              className="ml-3 focus:outline-none inline-flex items-center"
            >
              {badge()}
            </Link>

            <button
              onClick={() => setOpen((s) => !s)}
              className="ml-2 p-2 rounded-md bg-white/5 hover:bg-white/10 focus:outline-none"
              aria-haspopup="true"
              aria-expanded={open}
              aria-label="Open menu"
            >
              ⋯
            </button>

            {open && (
              <div className="absolute right-0 mt-2 w-56 bg-gray-900 border border-gray-700 rounded-md shadow-lg py-2 z-50">
                <div className="px-4 py-2 border-b border-gray-800">
                  <div className="font-medium">
                    {profile?.full_name ?? user.email}
                  </div>
                  <div className="text-xs text-textMuted">
                    {profile?.role ?? "member"}
                  </div>
                </div>
                <Link
                  href="/profile"
                  className="block px-4 py-2 text-sm hover:bg-white/5"
                >
                  Profile
                </Link>
                <Link
                  href="/dashboard"
                  className="block px-4 py-2 text-sm hover:bg-white/5"
                >
                  Dashboard
                </Link>
                <Link
                  href="/settings"
                  className="block px-4 py-2 text-sm hover:bg-white/5"
                >
                  Settings
                </Link>
                <button
                  onClick={async () => {
                    try {
                      await signOut();
                    } finally {
                      // ensure dropdown is closed after attempting logout
                      setOpen(false);
                    }
                  }}
                  className="w-full text-left px-4 py-2 text-sm hover:bg-white/5"
                >
                  Sign out
                </button>
              </div>
            )}
          </div>
        ) : (
          <Link
            href="/login"
            className="inline-flex items-center gap-2 bg-primary text-black px-3 py-1.5 rounded-md font-semibold hover:shadow-glow-md"
          >
            Sign in
          </Link>
        )}
      </nav>
    </div>
  );
}
