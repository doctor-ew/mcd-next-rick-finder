import Link from "next/link";

export default function NavBar() {
  return (
    <header className="sticky top-0 z-50 bg-space/90 backdrop-blur-md border-b border-portal-dark/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2 font-bold text-portal hover:text-neon transition-colors"
        >
          <span className="text-xl">🌀</span>
          <span className="hidden sm:inline">Rick Finder</span>
        </Link>

        <nav className="flex items-center gap-4 text-sm font-medium">
          <Link
            href="/"
            className="text-foreground/70 hover:text-portal transition-colors"
          >
            Home
          </Link>
          <Link
            href="/characters"
            className="text-foreground/70 hover:text-portal transition-colors"
          >
            Characters
          </Link>
        </nav>
      </div>
    </header>
  );
}
