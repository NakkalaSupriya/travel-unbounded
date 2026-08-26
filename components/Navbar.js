import Link from "next/link";

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="container navInner">
        <Link href="/" className="brand">
          <span className="brandMark">✦</span>
          <span>TRAVEL <b>UNBOUNDED</b></span>
        </Link>
        <nav>
          <Link href="/">Destinations</Link>
          <Link href="/about">Our Story</Link>
          <Link href="/contact" className="navCta">Plan a Trip <span>↗</span></Link>
        </nav>
      </div>
    </header>
  );
}