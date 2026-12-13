
import Link from 'next/link';

const services = [
  {
    number: '01',
    title: 'Architecture',
    description: 'Architectural concept and development',
  },
  {
    number: '02',
    title: 'Interior Design',
    description: 'Interior spaces and material direction',
  },
  {
    number: '03',
    title: 'Landscape Design',
    description: 'Landscape and outdoor environments',
  },
  {
    number: '04',
    title: 'Consultation',
    description: 'Creative direction and design strategy',
  },
];

export default function ServicesPreview() {
  return (
    <section className="container section-padding">
      <span className="eyebrow">What we do</span>

      <h2 className="section-heading" style={{ marginTop: '25px' }}>
        Thoughtful
        <br />
        by design.
      </h2>

      <div className="services-list">
        {services.map((service) => (
          <Link
            href="/services"
            className="service-item"
            key={service.number}
            aria-label={`${service.title}: ${service.description}`}
          >
            <span className="service-number">{service.number}</span>

            <div>
              <h3 className="service-title">{service.title}</h3>
              <p className="muted" style={{ fontSize: '10px' }}>
                {service.description}
              </p>
            </div>

            <span className="service-arrow" aria-hidden="true">
              ↗
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
