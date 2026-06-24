import { ArrowUpRight, Clock } from "lucide-react";
import { Link } from "react-router-dom";

export default function ServiceCard({ service }) {
  return (
    <article className="service-card">
      <div className="service-card-top">
        <span className="eyebrow">{service.tag}</span>
        <span className="service-price">${service.price}</span>
      </div>
      <h3>{service.name}</h3>
      <p>{service.description}</p>
      <div className="service-card-footer">
        <span><Clock size={17} /> {service.duration} min</span>
        <Link to={`/book?service=${service.id}`}>
          Book now <ArrowUpRight size={17} />
        </Link>
      </div>
    </article>
  );
}
