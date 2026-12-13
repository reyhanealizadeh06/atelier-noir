
import Link from 'next/link';
import type { ReactNode } from 'react';

interface ButtonProps {
  href: string;
  children: ReactNode;
  className?: string;
  external?: boolean;
}

export default function Button({
  href,
  children,
  className = '',
  external = false,
}: ButtonProps) {
  const classes = `text-link ${className}`;

  if (external) {
    return (
      <a
        href={href}
        className={classes}
        target="_blank"
        rel="noopener noreferrer"
      >
        {children}
        <span className="text-link-arrow" aria-hidden="true">
          ↗
        </span>
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
      <span className="text-link-arrow" aria-hidden="true">
        ↗
      </span>
    </Link>
  );
}
