import "./globals.css";

export const metadata = {
  title: "Wagaya Serviços Digitais",
  description:
    "Websites, Domínios, Emails Corporativos e Soluções Digitais."
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt">
      <body>{children}</body>
    </html>
  );
}