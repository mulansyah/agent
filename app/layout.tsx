import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, DM_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-body',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'TRX Creative Repo — Autonomous Instagram Agent Knowledge Base',
  description:
    'External Markdown knowledge repository and integration console for the @appletheexchangetrx autonomous Instagram Feed image-generation agent.',
  openGraph: {
    title: 'TRX Creative Repo — Autonomous Instagram Agent Knowledge Base',
    description:
      'Complete 54-file External Markdown Repository for the Apple Store – The Exchange TRX autonomous Instagram Feed image-generation agent.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TRX Creative Repo — Autonomous Instagram Agent Knowledge Base',
    description:
      'Complete 54-file External Markdown Repository for the Apple Store – The Exchange TRX autonomous Instagram Feed image-generation agent.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <body suppressHydrationWarning className="min-h-screen bg-[#f8f9fa] text-[#111315] antialiased">
        {children}
      </body>
    </html>
  );
}
