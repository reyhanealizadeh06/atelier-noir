
import Link from 'next/link';

export default function StudioIntro() {
  return (
    <section className="container section-padding">
      <div className="studio-section">
        <div className="studio-side-note">
          <span className="eyebrow">Who we are</span>

          <p>
            A creative practice
            <br />
            based on thoughtful
            <br />
            spatial experiences.
          </p>
        </div>

        <div className="studio-content">
          <h2>
            Architecture is not only about space.
            It is about the way we <span>feel</span> within it.
          </h2>

          <div className="studio-bottom">
            <p className="studio-description">
              ATELIER NOIR is an independent architecture and
              interior design studio exploring the relationship
              between people, spaces, and materials. Our approach
              is rooted in simplicity, clarity, and timeless
              expression.
            </p>

            <Link href="/studio" className="text-link">
              Discover our studio
              <span className="text-link-arrow" aria-hidden="true">
                ↗
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
