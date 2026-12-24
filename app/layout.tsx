import type { Metadata } from 'next';
import './globals.css';
import { SiteFooter, SiteHeader } from './components/SiteChrome';
import MuralAtmosphere from './components/MuralAtmosphere';
import { LangProvider } from './lib/i18n';

export const metadata: Metadata = {
  title: 'Pranavam Events Guruvayur | Choroonu, Sadhya, Stage Shows & Weddings',
  description:
    'Guruvayur’s trusted family event management team for Choroonu (Annaprasham), classical stage programs, authentic Palada Payasam Sadhya feasts, and traditional weddings — by Pranavam Cheruthayoor Mana.',
  openGraph: {
    title: 'Pranavam Events · Guruvayur',
    description:
      'Choroonu specialists, cultural stage programs, traditional Sadhya feasts, and Guruvayur temple weddings in Malayalam, Tamil, Telugu & English.',
    type: 'website',
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <LangProvider>
          <MuralAtmosphere />
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
        </LangProvider>
      </body>
    </html>
  );
}
