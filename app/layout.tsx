export const metadata = {
  title: "Cucuru Bridge Dashboard",
  description: "Health, webhook, consultas y feed de eventos",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="min-h-dvh bg-slate-50 text-slate-900">{children}</body>
    </html>
  );
}
