import type { Metadata } from "next";
import { Inter, Montserrat, Lato } from "next/font/google";
import "../app/globals.css";
import { Toaster } from "@/components/ui/sonner";
import Header from "@/components/ui/header";

const inter = Inter({ subsets: ["latin"] });
const montserrat = Montserrat({ subsets: ["latin"] });
const lato = Lato({
  subsets: ["latin"],
  weight: ["100", "300", "400", "700"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Budget Friend",
  description: "Plan your life today",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.className} ${montserrat.className} ${lato.className} antialiased`}
      >
        {/* Header */}
        <Header />
        {/* Main */}
        <main className="min-h-screen">{children}</main>
        {/* Footer */}
        <footer className="bg-blue-950 text-blue-50 py-8">
          <div className="container mx-auto px-4 text-center text-sm">
            <p>Developed by Ukwe Pamode 🤖</p>
          </div>
        </footer>
        <Toaster position="bottom-center" className="mb-8" />
      </body>
    </html>
  );
}
