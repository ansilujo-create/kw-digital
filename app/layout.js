import './globals.css';

export const metadata = {
  metadataBase: new URL('https://kw-digital.online'),
  title: {
    default: 'K & W Digital GbR – Websites, Apps & Software',
    template: '%s | K & W Digital',
  },
  description: 'K & W Digital aus Rheine entwickelt moderne Websites, Web-Apps und individuelle Softwarelösungen. Persönlich, durchdacht und zuverlässig.',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'K & W Digital GbR – Digitale Lösungen. Modern gedacht.',
    description: 'Websites, Apps und individuelle Software aus Rheine.',
    url: 'https://kw-digital.online',
    siteName: 'K & W Digital GbR',
    locale: 'de_DE',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="de">
      <body>{children}</body>
    </html>
  );
}
