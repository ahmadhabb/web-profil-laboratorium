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
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@20..48,400..700,0..1,-50..200"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
