import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footerGrid">
        <div>
          <Link href="/" className="brand brandFooter">
            <span className="brandMark">✦</span>
            <span>TRAVEL <b>UNBOUNDED</b></span>
          </Link>
          <p>Journeys built around people, places and the stories that stay with you.</p>
        </div>
        <div>
          <span className="footerLabel">Explore</span>
          <Link href="/">Destinations</Link>
          <Link href="/about">Our Story</Link>
          <Link href="/contact">Plan a Trip</Link>
        </div>
        <div>
          <span className="footerLabel">Offices</span>
          <span>Bengaluru · India</span>
          <span>Kochi · India</span>
          <span>Nairobi · Kenya</span>
        </div>
      </div>
      <div className="container footerBottom">
        <span>© {new Date().getFullYear()} Travel Unbounded</span>
        <span>Travel beyond the ordinary.</span>
      </div>
    </footer>
  );
}