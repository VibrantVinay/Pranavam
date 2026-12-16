import type { Metadata } from 'next';
import './globals.css';
import { SiteFooter, SiteHeader } from './components/SiteChrome';
import MuralAtmosphere from './components/MuralAtmosphere';

export const metadata: Metadata = {
  title: 'Pranavam Cheruthayoor Mana | A Heritage Home in Guruvayur',
  description: 'Stay with Pranavam Cheruthayoor Mana near Guruvayur Temple. Discover our heritage home, plan your family pilgrimage, and read our choroonu guide.',
  openGraph: { title: 'Pranavam Cheruthayoor Mana', description: 'A heritage home near Guruvayur Temple, made for family and faith.', type: 'website' },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><MuralAtmosphere/><SiteHeader/><main>{children}</main><SiteFooter/></body></html>;
}
