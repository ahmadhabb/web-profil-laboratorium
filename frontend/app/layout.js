import { Space_Grotesk, Inter } from 'next/font/google';
import './globals.css';

const grotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-grotesk',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata = {
  title: 'LabRiset — Laboratorium Teknologi Informasi',
  description:
    'Pusat riset dan inovasi di bidang kecerdasan buatan, rekayasa perangkat lunak, dan sistem jaringan.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={`${grotesk.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
