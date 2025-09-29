import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Restaurant Website",
  description: "Best food at your service",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        {/* Navbar */}
        <header className="bg-red-600 text-white p-4 flex justify-between items-center">
          <h1 className="text-xl font-bold">🍴 Foodies Restaurant</h1>
          <nav className="space-x-4">
            <a href="/" className="hover:underline">Home</a>
            <a href="/about" className="hover:underline">About</a>
            <a href="/contact" className="hover:underline">Contact</a>
          </nav>
        </header>

        <main className="min-h-screen p-6">{children}</main>

        {/* Footer */}
        <footer className="bg-gray-800 text-white text-center p-4">
          <p>© 2025 Foodies Restaurant. All Rights Reserved.</p>
        </footer>
      </body>
    </html>
  );
}
