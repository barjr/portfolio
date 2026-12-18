import SectionHeading from './SectionHeading';

type Project = {
  title: string;
  description: string;
  technologies: string[];
  sourceUrl: string;
  liveUrl?: string;
};

const projects: Project[] = [
  {
    title: 'Budget-Meal Planner',
    description:
      'A grocery-budget meal planner that pulls live Kroger prices to build weekly meal plans that fit both your budget and your calorie goals.',
    technologies: ['TypeScript', 'Node.js', 'PostgreSQL', 'Expo'],
    sourceUrl: 'https://github.com/barjr/meal-planner',
  },
  {
    title: 'ResQ',
    description:
      'A smart alert system that lets event attendees request emergency help with one tap. Responders and bystanders receive real-time alerts with geolocation, descriptions, and severity guidance, improving coordination and response times.',
    technologies: ['Flutter', 'Dart', 'C++', 'JavaScript'],
    sourceUrl: 'https://github.com/barjr/ResQ',
  },
];

const Projects = () => {
  return (
    <section id='projects' className='scroll-mt-16 border-t border-zinc-900'>
      <div className='mx-auto max-w-6xl px-6 py-24 sm:py-32'>
        <div className='mb-14 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between'>
          <SectionHeading eyebrow='Selected work' title='Projects' />
          <p className='max-w-sm text-zinc-400'>
            A collection of work, experiments, and ideas brought to life.
          </p>
        </div>

        <div className='grid gap-6 md:grid-cols-2'>
          {projects.map((project, index) => (
            <article
              key={project.title}
              className='group flex flex-col rounded-2xl border border-zinc-800 bg-zinc-950 p-8 transition-colors hover:border-zinc-600'
            >
              <span className='mb-8 font-mono text-sm text-zinc-600'>
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className='mb-4 text-2xl font-medium'>{project.title}</h3>
              <p className='mb-8 leading-relaxed text-zinc-400'>
                {project.description}
              </p>

              <ul className='mt-auto flex flex-wrap gap-2'>
                {project.technologies.map((technology) => (
                  <li
                    key={technology}
                    className='rounded-full bg-zinc-900 px-3 py-1 text-xs text-zinc-300'
                  >
                    {technology}
                  </li>
                ))}
              </ul>

              <div className='mt-8 flex gap-6 border-t border-zinc-800 pt-5 text-sm'>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    className='text-white hover:text-zinc-300'
                  >
                    Live site <span aria-hidden='true'>↗</span>
                  </a>
                )}
                <a
                  href={project.sourceUrl}
                  className='text-zinc-400 hover:text-white'
                >
                  Source code <span aria-hidden='true'>↗</span>
                </a>
              </div>
            </article>
          ))}

          <a
            href='https://github.com/barjr'
            className='flex min-h-64 flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-zinc-800 p-8 text-center transition-colors hover:border-zinc-600'
          >
            <span className='text-lg text-zinc-200'>More on GitHub</span>
            <span className='max-w-xs text-sm text-zinc-500'>
              New projects are in progress. Browse my repositories in the
              meantime.
            </span>
            <span className='mt-2 text-sm text-zinc-400'>
              github.com/barjr <span aria-hidden='true'>↗</span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
