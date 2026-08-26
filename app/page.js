import Link from "next/link";
import Image from "next/image";
import DestinationCard from "../components/DestinationCard";
import { destinations } from "../data/destinations";

export const metadata = {
  title: "Home",
  description: "Travel Unbounded creates experiential journeys across India and the world."
};

export default function Home() {
  const india = destinations.filter((d) => d.category === "india");
  const international = destinations.filter((d) => d.category === "international");

  return (
    <>
      <section className="hero">
        <Image
          src="https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=2200&q=90"
          alt="Scenic mountain landscape"
          fill
          priority
          sizes="100vw"
          className="heroImage"
        />
        <div className="heroOverlay" />
        <div className="container heroContent">
          <span className="eyebrow">Travel Unbounded</span>
          <h1>India&apos;s Most Trusted Experiential Travel Experts</h1>
          <p>Journeys designed around you, shaped by real experience, and filled with stories worth bringing home.</p>
          <Link className="button buttonPrimary" href="/contact">Plan Your Trip <span>→</span></Link>
        </div>
      </section>

      <section className="section" id="destinations">
        <div className="container">
          <div className="sectionHeading">
            <div>
              <span className="eyebrow eyebrowDark">Explore India</span>
              <h2>Journeys closer to home</h2>
            </div>
            <p>Handpicked experiences that reveal the landscapes, flavours and people that make India extraordinary.</p>
          </div>
          <div className="cardGrid">
            {india.map((destination) => <DestinationCard key={destination.id} destination={destination} />)}
          </div>
        </div>
      </section>

      <section className="section sectionWarm">
        <div className="container">
          <div className="sectionHeading">
            <div>
              <span className="eyebrow eyebrowDark">Beyond Borders</span>
              <h2>Go where the stories are</h2>
            </div>
            <p>From African safaris to Nordic landscapes, discover the world with people who know it firsthand.</p>
          </div>
          <div className="cardGrid">
            {international.map((destination) => <DestinationCard key={destination.id} destination={destination} />)}
          </div>
        </div>
      </section>

      <section className="ctaBand">
        <div className="container ctaInner">
          <div>
            <span className="eyebrow">Your next story starts here</span>
            <h2>Tell us where you want to go.</h2>
          </div>
          <Link className="button buttonLight" href="/contact">Start Planning →</Link>
        </div>
      </section>
    </>
  );
}