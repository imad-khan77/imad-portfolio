import "./globals.css";

export const metadata = {
  title: "Imad Khan | Portfolio",
  description: "Frontend Developer (Next.js)",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-black text-white">{children}</body>
    </html>
  );
}