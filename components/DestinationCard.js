import Image from "next/image";
import Link from "next/link";

export default function DestinationCard({ destination }) {
  return (
    <article className="destinationCard">
      <div className="destinationImage">
        <Image src={destination.image} alt={destination.name} fill sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw" />
        <span className="destinationTag">{destination.country}</span>
      </div>
      <div className="destinationBody">
        <div className="destinationTop">
          <h3>{destination.name}</h3>
          <span>From ₹{destination.price.toLocaleString("en-IN")}</span>
        </div>
        <p>{destination.description}</p>
        <Link href="/contact" className="textLink">Enquire about this trip <span>→</span></Link>
      </div>
    </article>
  );
}