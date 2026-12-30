'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import github from '../public/github.png';

const links = [
  { href: '#projects', label: 'Projects' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
];

const Header = () => {
  const [active, setActive] = useState('');

  useEffect(() => {
    // The zero-height band at mid-viewport means at most one section matches.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          const href = `#${target.id}`;
          setActive((current) =>
            isIntersecting ? href : current === href ? '' : current,
          );
        }
      },
      { rootMargin: '-50% 0px -50% 0px' },
    );
    for (const { href } of links) {
      const section = document.querySelector(href);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <header className='fixed inset-x-0 top-0 z-20 border-b border-white/5 bg-black/60 backdrop-blur-md'>
      <div className='mx-auto flex h-16 max-w-6xl items-center justify-between px-6'>
        <a
          href='#top'
          className='inline-flex min-h-11 items-center text-lg font-semibold tracking-tight text-white'
        >
          Brian<span className='text-zinc-500'>.</span>
        </a>

        <nav aria-label='Main navigation'>
          <ul className='flex items-center gap-3 text-sm min-[360px]:gap-5 sm:gap-8'>
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-current={active === link.href ? 'true' : undefined}
                  className='inline-flex min-h-11 items-center text-zinc-400 transition-colors hover:text-white aria-[current]:text-white'
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href='https://github.com/barjr'
                aria-label='GitHub profile'
                className='-mx-3 flex size-11 items-center justify-center opacity-70 transition-opacity hover:opacity-100'
              >
                <Image src={github} className='h-5 w-5' alt='' />
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
