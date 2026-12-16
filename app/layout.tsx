import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Pranavam | A little piece of Kerala, made for gathering',
  description: 'A warm Kerala homestay and intimate celebration space. Host your choroonu, family function or gathering for up to 250 guests.',
  openGraph: { title: 'Pranavam — stay, celebrate, belong', description: 'A little piece of Kerala, made for gathering.', type: 'website' },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
