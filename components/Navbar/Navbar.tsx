"use client";
import { useAuth } from "@/context/AuthContext";
import { navLinks } from "@/helpers/navLinks.helper";
import Link from "next/link";

function Navbar() {
  const { dataUser, logout } = useAuth();

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-surface/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="font-[family-name:var(--font-display)] text-2xl tracking-wide text-text transition hover:text-primary"
        >
          TechStore
        </Link>

        <nav aria-label="Principal">
          <ul className="flex items-center gap-1 sm:gap-2">
            {navLinks.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-muted transition hover:bg-primary/10 hover:text-text"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            {dataUser && (
              <li
                key={"dashboard"}
                className="rounded-lg px-3 py-2 text-sm font-medium text-muted transition hover:bg-primary/10 hover:text-text"
                onClick={logout}
              >
                {dataUser && dataUser.user.name}
              </li>
            )}
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
