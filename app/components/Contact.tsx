import SectionHeading from './SectionHeading';

const Contact = () => {
  return (
    <section id='contact' className='scroll-mt-16 border-t border-zinc-900'>
      <div className='mx-auto grid max-w-6xl gap-12 px-6 py-24 sm:py-32 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16'>
        <SectionHeading eyebrow='Contact' title="Let's build something useful." />

        <div className='flex flex-col justify-between gap-12'>
          <div>
            <p className='max-w-xl text-xl leading-relaxed text-zinc-300'>
              Have an idea, a problem to solve, or an opportunity to discuss?
              I&apos;d love to hear from you.
            </p>
            <a
              href='mailto:barjrwork@gmail.com'
              className='mt-8 inline-block break-all border-b border-zinc-600 pt-1 pb-2 text-2xl text-white transition-colors hover:border-white sm:text-3xl'
            >
              barjrwork@gmail.com
            </a>
          </div>

          <div className='flex flex-wrap gap-x-8 border-t border-zinc-800 pt-3 text-sm'>
            <a
              href='https://github.com/barjr'
              className='inline-flex min-h-11 items-center gap-1 text-zinc-400 transition-colors hover:text-white'
            >
              GitHub <span aria-hidden='true'>↗</span>
            </a>
            <a
              href='https://www.linkedin.com/in/barjr/'
              className='inline-flex min-h-11 items-center gap-1 text-zinc-400 transition-colors hover:text-white'
            >
              LinkedIn <span aria-hidden='true'>↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
