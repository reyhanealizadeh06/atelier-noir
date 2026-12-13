
import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';

import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'ATELIER NOIR | Architecture & Spatial Design',
    template: '%s | ATELIER NOIR',
  },
  description:
    'ATELIER NOIR is an independent architecture and interior design studio creating thoughtful spaces through material, light, and form.',
  applicationName: 'ATELIER NOIR',
  keywords: [
    'Architecture',
    'Interior Design',
    'Spatial Design',
    'Contemporary Architecture',
  ],
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#eae7df',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
