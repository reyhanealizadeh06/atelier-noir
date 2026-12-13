
import Link from 'next/link';

const footerNavigation = [
  { label: 'Home', href: '/' },
  { label: 'Projects', href: '/projects' },
  { label: 'Studio', href: '/studio' },
  { label: 'Services', href: '/services' },
  { label: 'Journal', href: '/journal' },
  { label: 'Contact', href: '/contact' },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <Link href="/" className="footer-brand">
              ATELIER NOIR
            </Link>

            <p className="footer-description">
              Creating meaningful spaces through architecture,
              materiality, and a thoughtful approach to design.
            </p>
          </div>

          <div className="footer-links">
            <div className="footer-column">
              <h3>Explore</h3>

              {footerNavigation.map((item) => (
                <Link key={item.href} href={item.href}>
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="footer-column">
              <h3>Connect</h3>

              <a
                href="mailto:hello@ateliernoir.studio"
                aria-label="Email Atelier Noir"
              >
                Email
              </a>

              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram ↗
              </a>

              <a
                href="https://www.behance.net/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Behance ↗
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {currentYear} ATELIER NOIR. ALL RIGHTS RESERVED.</span>
          <span>ARCHITECTURE WITH INTENTION.</span>
        </div>
      </div>
    </footer>
  );
}
