import SectionHeading from './SectionHeading';

const facts = [
  { label: 'Focus', value: 'Full-stack development and problem solving' },
  { label: 'Approach', value: 'Detail-oriented and always learning' },
  { label: 'Currently', value: 'Working toward my first role in tech' },
];

const skills = [
  'Python',
  'TypeScript',
  'React',
  'Next.js',
  'Java',
  'C++',
  'SQL',
  'Flutter',
];

const About = () => {
  return (
    <section id='about' className='scroll-mt-16 border-t border-zinc-900'>
      <div className='mx-auto grid max-w-6xl gap-12 px-6 py-24 sm:py-32 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16'>
        <SectionHeading eyebrow='About' title='I turn ideas into working software.' />

        <div className='space-y-12'>
          <p className='max-w-2xl text-lg leading-relaxed text-zinc-300 sm:text-xl'>
            I am a full-stack software engineer who enjoys turning ideas into
            working products. I love exploring different kinds of software and
            working across the stack, with a particular interest in React,
            Python, and TypeScript.
          </p>

          <dl className='grid gap-8 border-t border-zinc-800 pt-8 sm:grid-cols-3'>
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt className='mb-2 text-sm text-zinc-500'>{fact.label}</dt>
                <dd className='text-zinc-200'>{fact.value}</dd>
              </div>
            ))}
          </dl>

          <ul className='flex flex-wrap gap-2'>
            {skills.map((skill) => (
              <li
                key={skill}
                className='rounded-full border border-zinc-800 bg-zinc-950 px-4 py-1.5 text-sm text-zinc-300'
              >
                {skill}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default About;
