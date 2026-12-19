import '@/styles/tailwind.css';
import '@/styles/portfolio.css';

import Footer from '@/components/Footer';
import Header from '@/components/Header';
import ScrollRevealProvider from '@/components/ScrollRevealProvider';
import { Plus_Jakarta_Sans } from 'next/font/google';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  display: 'swap',
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang='en' className={plusJakarta.className}>
      <body>
        <ScrollRevealProvider>
          <Header />
          {children}
          <Footer />
        </ScrollRevealProvider>
      </body>
    </html>
  );
}
