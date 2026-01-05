import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Rick and Morty - Personajes',
  description: 'Explora los personajes de Rick and Morty',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        style={{
          margin: 0,
          fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
          backgroundColor: '#f5f7fa',
          color: '#1a202c',
          lineHeight: 1.6,
        }}
      >
        {children}
      </body>
    </html>
  );
}
