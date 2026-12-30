import { FlickeringGrid } from '@/components/ui/flickering-grid';
import { KineticText } from '@/components/ui/kinetic-text';

const Hero = () => {
  return (
    <section
      id='top'
      className='relative flex min-h-svh items-center overflow-hidden'
    >
      <div className='absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]'>
        <FlickeringGrid color='white' maxOpacity={0.12} />
      </div>
      <div className='relative z-10 mx-auto w-full max-w-6xl px-6 pt-16'>
        <p className='mb-6 flex items-center gap-3 text-sm text-zinc-400'>
          <span className='h-2 w-2 rounded-full bg-emerald-400' />
          Open to software engineering roles
        </p>
        <KineticText
          text='Brian Rolbiecki'
          className='text-6xl leading-none tracking-tight sm:text-8xl lg:text-9xl'
        />
        <p className='mt-6 max-w-xl text-lg leading-relaxed text-zinc-400 sm:text-xl'>
          Full-stack software engineer building reliable, thoughtful products
          with React, TypeScript and Python.
        </p>
        <div className='mt-10 flex flex-wrap gap-4'>
          <a
            href='#projects'
            className='rounded-full border border-white bg-white px-6 py-3 text-sm font-medium text-black transition-colors hover:border-zinc-200 hover:bg-zinc-200'
          >
            View my work
          </a>
          <a
            href='#contact'
            className='rounded-full border border-zinc-700 px-6 py-3 text-sm font-medium text-white transition-colors hover:border-zinc-400'
          >
            Get in touch
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
