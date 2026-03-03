import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import PopupForm from '@/components/PopupForm';

export const metadata: Metadata = {
  title: {
    default: 'Bin Garments – Premium Uniform Manufacturer | Kerala, India',
    template: '%s | Bin Garments',
  },
  description:
    'Bin Garments is a leading uniform manufacturer supplying premium corporate uniforms, hotel wear, school uniforms, medical scrubs, and industrial workwear across India and the Gulf region.',
  keywords: [
    'uniform manufacturer India',
    'corporate uniforms Kerala',
    'hotel uniforms',
    'school uniforms',
    'workwear',
    'medical uniforms',
    'custom embroidery',
    'Bin Garments',
  ],
  openGraph: {
    siteName: 'Bin Garments',
    locale: 'en_IN',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;0,800;1,400&family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#1a2744" />
      </head>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
        <PopupForm />
      </body>
    </html>
  );
}
