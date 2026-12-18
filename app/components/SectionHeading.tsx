const SectionHeading = ({
  eyebrow,
  title,
}: {
  eyebrow: string;
  title: string;
}) => (
  <div>
    <p className='mb-4 font-mono text-xs uppercase tracking-[0.25em] text-zinc-500'>
      {eyebrow}
    </p>
    <h2 className='max-w-md text-4xl font-light tracking-tight text-balance sm:text-5xl'>
      {title}
    </h2>
  </div>
);

export default SectionHeading;
