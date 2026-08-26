export const metadata = {
  title: "About",
  description: "Learn about Travel Unbounded and our experiential travel philosophy."
};

const offices = [
  {
    city: "Bengaluru — Headquarters",
    address: <>541, 7th Main Rd, HAL 2nd Stage<br />Indiranagar, Bengaluru – 560008<br />India</>
  },
  {
    city: "Kochi — Kerala Office",
    address: <>LR Towers, S Janatha Road<br />Palavivatton, Kochi – 682025<br />India</>
  },
  {
    city: "Nairobi — Kenya Office",
    address: <>Westpark Towers, Muthithi Road<br />Nairobi, P.O. Box 6950<br />Postal Code 00100<br />Kenya</>
  }
];

const values = [
  ["01", "Personally-vetted experiences", "Every resort, guide and activity we recommend earns its place through first-hand experience."],
  ["02", "Local guides", "We work with people who live the destination, giving you access to context and moments a guidebook cannot provide."],
  ["03", "Custom itineraries", "Your pace, your interests, your style. We shape the journey around the people travelling, not a fixed catalogue."],
  ["04", "24×7 support", "From the first conversation to the journey home, a real travel expert is there when you need us."]
];

export default function About() {
  return (
    <>
      <section className="pageHero">
        <div className="container">
          <span className="eyebrow">Our story</span>
          <h1>Travel should feel<br /><em>unbounded.</em></h1>
        </div>
      </section>

      <section className="story section">
        <div className="container narrow">
          <span className="eyebrow eyebrowDark">India&apos;s Most Trusted Experiential Travel Experts</span>
          <h2>The best journeys aren&apos;t sold from a catalogue. They&apos;re built around the people taking them.</h2>
          <div className="storyText">
            <p>Travel Unbounded was born from a simple belief — that the best journeys aren&apos;t sold from a catalogue. They&apos;re built around the people taking them.</p>
            <p>Headquartered in Bangalore with offices in Kerala and Nairobi, we design trips that blend comfort, culture, and raw nature. Every destination, resort, and activity we recommend has been personally experienced by our team.</p>
            <p>From spotting the Big Five at dawn in the Masai Mara to cruising Ha Long Bay at sunset — we go where real stories are written, and we bring you along.</p>
          </div>
        </div>
      </section>

      <section className="section sectionDark">
        <div className="container">
          <div className="sectionHeading light">
            <div>
              <span className="eyebrow">Our offices</span>
              <h2>Close to the places<br />we know best.</h2>
            </div>
          </div>
          <div className="officeGrid">
            {offices.map((office) => (
              <article className="office" key={office.city}>
                <span className="officePin">✦</span>
                <h3>{office.city}</h3>
                <p>{office.address}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="sectionHeading">
            <div>
              <span className="eyebrow eyebrowDark">Why choose us</span>
              <h2>Thoughtful by design.</h2>
            </div>
            <p>We combine local knowledge with a human approach to make every trip feel considered, not packaged.</p>
          </div>
          <div className="valueGrid">
            {values.map(([number, title, text]) => (
              <article className="valueCard" key={number}>
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}