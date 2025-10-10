import "./globals.css";

export const metadata = {
  title: "Liquid Glass Demo",
  description: "Exact CSS glassmorphic toggle demo",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
