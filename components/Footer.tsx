import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-sand/70 bg-white/70 backdrop-blur">
      <div className="section-shell flex flex-col md:flex-row items-center justify-between py-6 gap-4">
        <div className="text-sm text-charcoal/80">© {new Date().getFullYear()} NomadNest. Built for nomads.</div>
        <div className="flex items-center gap-3 text-sm text-charcoal">
          <Link href="#" className="hover:text-accent">
            Instagram
          </Link>
          <Link href="#" className="hover:text-accent">
            LinkedIn
          </Link>
          <Link href="#" className="hover:text-accent">
            Twitter
          </Link>
        </div>
      </div>
    </footer>
  );
}

