import Image from 'next/image';
import github from '../public/github.png';

const links = [
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
];

const Header = () => {
  return (
    <header className='fixed inset-x-0 top-0 z-20 border-b border-white/5 bg-black/60 backdrop-blur-md'>
      <div className='mx-auto flex h-16 max-w-6xl items-center justify-between px-6'>
        <a
          href='#top'
          className='text-lg font-semibold tracking-tight text-white'
        >
          Brian<span className='text-zinc-500'>.</span>
        </a>

        <nav aria-label='Main navigation'>
          <ul className='flex items-center gap-5 text-sm sm:gap-8'>
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className='text-zinc-400 transition-colors hover:text-white'
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href='https://github.com/barjr'
                aria-label='GitHub profile'
                className='block opacity-70 transition-opacity hover:opacity-100'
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
