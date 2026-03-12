import "./globals.css";
import Providers from "./provider";

export const metadata = {
  title: "ExpenseDesk",
  description: "Expense Management SaaS",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-dvh bg-white text-slate-900 antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}