import './globals.css';

export const metadata = {
  title: 'K & W Digital – Digitale Lösungen. Modern gedacht.',
  description: 'K & W Digital entwickelt Websites, Apps und individuelle Softwarelösungen für Unternehmen, Selbstständige und Vereine.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="de">
      <body>{children}</body>
    </html>
  );
}
