import type { Metadata } from 'next';
import { Instrument_Serif, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: ['400'],
  style: ['normal', 'italic'],
  variable: '--font-instrument-serif',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'VERDANT LABS — Clinical Botanical Skincare',
  description:
    'Barrier-first clinical botanical skincare formulations backed by cold-pressed actives, pH-calibrated emulsions, and transparent ingredient concentrations.',
  openGraph: {
    title: 'VERDANT LABS — Clinical Botanical Skincare',
    description:
      'Barrier-first clinical botanical skincare formulations backed by cold-pressed actives and dermatologist-validated concentrations.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'VERDANT LABS — Clinical Botanical Skincare',
    description:
      'Barrier-first clinical botanical skincare formulations backed by cold-pressed actives.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#FAF9F5] text-[#141A15] font-sans selection:bg-[#EBF3E6] selection:text-[#2D5A27]" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
