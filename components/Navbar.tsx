import Link from "next/link";

const links = [
  { href: "/spaces", label: "Spaces" },
  { href: "/about", label: "About" },
  { href: "/join", label: "Join" }
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-30 backdrop-blur bg-sand/80 border-b border-sand/80">
      <div className="section-shell flex items-center justify-between py-4">
        <Link href="/" className="text-lg font-semibold tracking-tight text-charcoal">
          NomadNest
        </Link>
        <nav className="flex items-center gap-3 text-sm">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full px-3 py-2 hover:bg-white/80 transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/join"
            className="rounded-full bg-charcoal text-white px-4 py-2 text-sm font-semibold hover:bg-charcoal/90 transition-colors"
          >
            Request to Join
          </Link>
        </nav>
      </div>
    </header>
  );
}

