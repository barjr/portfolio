import Image, { type StaticImageData } from 'next/image';
import { cn } from '@/lib/utils';
import SectionHeading from './SectionHeading';
import mealPlannerWeek from '../public/meal-planner-week.png';
import mealPlannerShopping from '../public/meal-planner-shopping.png';

type Project = {
  title: string;
  description: string;
  technologies: string[];
  sourceUrl?: string;
  liveUrl?: string;
  screenshots?: { src: StaticImageData; alt: string }[];
};

const projects: Project[] = [
  {
    title: 'Budget-Meal Planner',
    description:
      'A grocery-budget meal planner that pulls live Kroger prices to build weekly meal plans that fit both your budget and your calorie goals.',
    technologies: ['TypeScript', 'Node.js', 'PostgreSQL', 'React Native'],
    sourceUrl: 'https://github.com/barjr/meal-planner',
    screenshots: [
      {
        src: mealPlannerWeek,
        alt: 'Weekly plan showing $37.85 left of a $150 budget, calories planned, and the meals for Friday.',
      },
      {
        src: mealPlannerShopping,
        alt: 'Shopping list with a $112.15 total, Kroger prices for each item, and a button to add everything to a Kroger cart.',
      },
    ],
  },
  {
    title: 'Satellite Telemetry Ground System',
    description:
      'A ground system for simulated spacecraft. It decodes CCSDS telemetry packets, stores the readings in PostgreSQL, and serves the data and out-of-limit alarms through an API.',
    technologies: ['Python', 'FastAPI', 'PostgreSQL', 'Docker'],
  },
  {
    title: 'ResQ',
    description:
      'Senior capstone, where I led a team of five. A smart alert system that lets event attendees request emergency help with one tap. Responders and bystanders receive real-time alerts with geolocation, descriptions, and severity guidance, designed to improve coordination and response times.',
    technologies: ['Flutter', 'Dart', 'Firebase'],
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
              className={cn(
                'flex flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 transition-colors hover:border-zinc-600',
                project.screenshots && 'md:col-span-2 md:flex-row-reverse',
              )}
            >
              {project.screenshots && (
                <div className='flex h-72 justify-center gap-4 overflow-hidden bg-zinc-900 px-6 pt-8 sm:h-96 sm:gap-6 md:h-auto md:max-h-[28rem] md:w-1/2'>
                  {project.screenshots.map((screenshot) => (
                    <Image
                      key={screenshot.src.src}
                      src={screenshot.src}
                      alt={screenshot.alt}
                      sizes='220px'
                      className='h-auto w-1/2 max-w-[220px] self-start rounded-2xl'
                    />
                  ))}
                </div>
              )}
              <div className='flex flex-1 flex-col p-8'>
                <span className='mb-8 font-mono text-sm text-zinc-400'>
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className='mb-4 text-2xl font-medium'>{project.title}</h3>
                <p className='mb-8 leading-relaxed text-pretty text-zinc-400'>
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

                {(project.liveUrl || project.sourceUrl) && (
                  <div className='mt-8 -mb-3 flex gap-6 border-t border-zinc-800 pt-2 text-sm'>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        className='inline-flex min-h-11 items-center gap-1 text-white hover:text-zinc-300'
                      >
                        Live site<span className='sr-only'> for {project.title}</span>
                        <span aria-hidden='true'>↗</span>
                      </a>
                    )}
                    {project.sourceUrl && (
                      <a
                        href={project.sourceUrl}
                        className='inline-flex min-h-11 items-center gap-1 text-zinc-400 hover:text-white'
                      >
                        Source code<span className='sr-only'> for {project.title}</span>
                        <span aria-hidden='true'>↗</span>
                      </a>
                    )}
                  </div>
                )}
              </div>
            </article>
          ))}

          <a
            href='https://github.com/barjr'
            className='flex flex-col items-center gap-3 rounded-2xl border border-dashed border-zinc-800 p-8 text-center transition-colors hover:border-zinc-600 md:col-span-2 md:flex-row md:justify-between md:text-left'
          >
            <span className='text-lg text-zinc-200'>More on GitHub</span>
            <span className='text-sm text-zinc-400'>
              New projects are in progress. Browse my repositories in the
              meantime.
            </span>
            <span className='text-sm text-zinc-400'>
              github.com/barjr <span aria-hidden='true'>↗</span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
