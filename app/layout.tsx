import type { Metadata } from 'next';
import { Geist } from 'next/font/google';
import './globals.css';
import { cn } from '@/lib/utils';

const geist = Geist({ subsets: ['latin'], variable: '--font-sans' });

export const metadata: Metadata = {
  title: 'Brian | Full-stack Software Engineer',
  description:
    'Portfolio of Brian, a full-stack software engineer working with React, TypeScript and Python.',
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
