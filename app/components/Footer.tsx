const Footer = () => {
  return (
    <footer className='mx-auto max-w-6xl px-6'>
      <p className='border-t border-zinc-900 py-8 text-sm text-zinc-400'>
        © {new Date().getFullYear()} Brian Rolbiecki. Built with Next.js.
      </p>
    </footer>
  );
};

export default Footer;
