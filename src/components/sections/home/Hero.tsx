
import Link from 'next/link';

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div
        className="hero-image"
        role="img"
        aria-label="Contemporary luxury architecture surrounded by nature"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=2200&q=90')",
        }}
      />

      <div className="hero-overlay" />

      <div className="container hero-content">
        <p className="hero-kicker">
          Independent Architecture & Design Studio
        </p>

        <h1 className="hero-title" id="hero-title">
          Spaces
          <em>with soul.</em>
        </h1>

        <div className="hero-bottom">
          <p className="hero-description">
            We create thoughtful architectural spaces where
            material, light, and human experience come together.
          </p>

          <Link href="/projects" className="hero-scroll">
            <span className="hero-scroll-line" />
            <span>Discover our work</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
