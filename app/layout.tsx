import type { Metadata } from 'next';
import { Geist } from 'next/font/google';
import './globals.css';
import { cn } from '@/lib/utils';

const geist = Geist({ subsets: ['latin'], variable: '--font-sans' });

const title = 'Brian Rolbiecki | Full-stack Software Engineer';
const description =
  'Portfolio of Brian Rolbiecki, a full-stack software engineer working with React, TypeScript and Python.';

export const metadata: Metadata = {
  metadataBase: new URL('https://portfolio-pi-pied-38.vercel.app'),
  title,
  description,
  openGraph: { title, description, type: 'website', url: '/' },
  twitter: { card: 'summary_large_image' },
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang='en'
      className={cn('h-full antialiased font-sans', geist.variable)}
    >
      <body className='min-h-full bg-black text-white selection:bg-white selection:text-black'>
        {children}
      </body>
    </html>
  );
}
