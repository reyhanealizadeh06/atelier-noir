
'use client';

import Link from 'next/link';
import { useState } from 'react';
import { usePathname } from 'next/navigation';

const navigation = [
  { label: 'Home', href: '/' },
  { label: 'Projects', href: '/projects' },
  { label: 'Studio', href: '/studio' },
  { label: 'Services', href: '/services' },
  { label: 'Journal', href: '/journal' },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link
          href="/"
          className="brand"
          aria-label="Atelier Noir homepage"
          onClick={closeMenu}
        >
          <span className="brand-name">ATELIER NOIR</span>
          <span className="brand-caption">
            ARCHITECTURE & SPATIAL DESIGN
          </span>
        </Link>

        <nav
          className={`header-nav ${menuOpen ? 'is-open' : ''}`}
          id="main-navigation"
          aria-label="Main navigation"
        >
          {navigation.map((item) => {
            const isActive =
              item.href === '/'
                ? pathname === '/'
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                aria-current={isActive ? 'page' : undefined}
                className="header-link"
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <Link href="/contact" className="header-contact">
          <span>Start a project</span>
          <span aria-hidden="true">↗</span>
        </Link>

        <button
          type="button"
          className="mobile-menu-button"
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          onClick={() => setMenuOpen((current) => !current)}
        >
          {menuOpen ? 'CLOSE −' : 'MENU +'}
        </button>
      </div>
    </header>
  );
}
