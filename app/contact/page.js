import BookingForm from "../../components/BookingForm";

export const metadata = {
  title: "Plan Your Trip",
  description: "Send a travel enquiry to Travel Unbounded."
};

export default function Contact() {
  return (
    <>
      <section className="pageHero pageHeroContact">
        <div className="container">
          <span className="eyebrow">Let&apos;s plan</span>
          <h1>Your next great<br /><em>journey.</em></h1>
          <p>Tell us a little about your plans. A travel expert will get back to you within 24 hours.</p>
        </div>
      </section>
      <section className="section">
        <div className="container formLayout">
          <div className="formIntro">
            <span className="eyebrow eyebrowDark">Travel enquiry</span>
            <h2>Made for your kind of adventure.</h2>
            <p>Whether you know exactly where you want to go or only know that you need to get away, start here.</p>
            <div className="contactNote">
              <strong>24×7 support</strong>
              <span>Real people. Real destination knowledge. From planning to touchdown.</span>
            </div>
          </div>
          <BookingForm />
        </div>
      </section>
    </>
  );
}