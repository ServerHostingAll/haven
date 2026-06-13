import './globals.css';
import Navbar from '@/components/Navbar';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="it">
      <body className="bg-[#0a0a0a] text-white">
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}