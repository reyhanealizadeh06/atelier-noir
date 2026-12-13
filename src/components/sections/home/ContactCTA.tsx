
import Link from 'next/link';

export default function ContactCTA() {
  return (
    <section className="contact-section section-padding">
      <div className="container contact-inner">
        <span className="eyebrow">
          Have a project in mind?
        </span>

        <h2 className="contact-title">
          Let&apos;s create
          <br />
          something <em>lasting.</em>
        </h2>

        <div className="contact-bottom">
          <p className="contact-description">
            Every meaningful space begins with a conversation.
            Tell us about your vision and let&apos;s explore
            what we can create together.
          </p>

          <Link href="/contact" className="text-link">
            Start a conversation
            <span className="text-link-arrow" aria-hidden="true">
              ↗
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
