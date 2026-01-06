import "./globals.css";

export const metadata = {
  title: "Metronome MVP",
  description: "Métronome précis pour musiciens",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
