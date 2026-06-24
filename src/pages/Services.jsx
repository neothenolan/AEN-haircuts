import PageHero from "../components/PageHero";
import ServiceCard from "../components/ServiceCard";
import { services } from "../data/services";

export default function Services() {
  return (
    <>
      <PageHero
        eyebrow="The menu"
        title="Simple services. Serious attention to detail."
        text="Every appointment includes a personal consultation, expert finish, and product guidance tailored to your hair."
      />
      <section className="section">
        <div className="container">
          <div className="service-grid">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
          <div className="service-note">
            <strong>Not sure what to book?</strong>
            <span>Start with a consultation and we’ll help you find the right service.</span>
          </div>
        </div>
      </section>
    </>
  );
}
