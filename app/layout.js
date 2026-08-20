import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Diya Munshi | AI & Data Science Developer',
  description:
    'Portfolio of Diya Munshi — MCA student and AI & Data Science developer building intelligent, practical applications across AI, machine learning, software and web development.',
  openGraph: {
    title: 'Diya Munshi | AI & Data Science Developer',
    description:
      'Portfolio of Diya Munshi — MCA student and AI & Data Science developer building intelligent, practical applications across AI, machine learning, software and web development.',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-[#08090D] text-white antialiased" style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}>
        <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(96,165,250,0.14),transparent_30%),linear-gradient(180deg,#08090D_0%,#0b1220_100%)]">
          <Navbar />
          <main>{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
