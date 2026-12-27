import Image from 'next/image';
import data from '../../data.json';
import { Link } from '../components/link';

const sectionHeading =
  'text-2xl sm:text-3xl font-black uppercase tracking-wider text-center';

const formatDate = (iso: string) => {
  const d = new Date(`${iso}T00:00:00Z`);
  const opts = { timeZone: 'UTC' } as const;
  const weekday = d.toLocaleDateString('en-AU', { ...opts, weekday: 'short' });
  const date = d.toLocaleDateString('en-AU', {
    ...opts,
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
  return `${weekday} ${date}`.toUpperCase();
};

export default function Home() {
  const navItems = [
    ...(data.shows.length > 0 ? [{ label: 'Shows', href: '#shows' }] : []),
    ...data.projects.map(p => ({ label: p.nav, href: `#${p.id}` })),
    { label: 'About', href: '#about' },
  ];

  return (
    <main className="bg-black text-white">
      {/* Header: blurred, darkened stage photo behind the nav, name and socials */}
      <header className="relative isolate overflow-hidden">
        <Image
          src="/P1020651.jpg"
          alt=""
          fill
          sizes="100vw"
          priority
          className="-z-20 object-cover object-[40%_0%] origin-top scale-110 blur-[3px]"
        />
        <div className="absolute inset-0 -z-10 bg-black/75" aria-hidden="true" />
        <div
          className="absolute inset-x-0 bottom-0 -z-10 h-3/4 bg-gradient-to-b from-transparent via-black/70 to-black"
          aria-hidden="true"
        />

        <nav
          className="flex items-center justify-center md:justify-between gap-6 px-4 sm:px-8 py-5"
          aria-label="Sections"
        >
          <span className="hidden md:block text-lg font-black uppercase tracking-widest">
            {data.name}
          </span>
          <ul className="flex flex-wrap justify-center gap-x-5 gap-y-1 sm:gap-x-8 text-xs sm:text-sm font-semibold uppercase tracking-widest">
            {navItems.map(item => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="inline-block py-2 hover:text-white/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-col items-center justify-center gap-4 px-4 pt-14 pb-10 md:min-h-[45vh] md:pt-8 text-center">
          <div className="flex flex-col gap-1">
            <h1 className="text-4xl sm:text-6xl font-black tracking-tight">
              {data.name}
            </h1>
            <p className="text-base sm:text-lg font-semibold uppercase tracking-widest text-white/80">
              {data.tagline}
            </p>
          </div>
          <div className="flex gap-4 pt-3" aria-label="Socials" role="group">
            {data.links.map(link => (
              <Link
                key={link.name}
                href={link.href}
                icon={link.icon}
                variant="round"
                label={link.name}
              />
            ))}
          </div>
        </div>
      </header>

      {/* Upcoming shows */}
      {data.shows.length > 0 && (
        <section
          id="shows"
          className="mx-auto max-w-3xl px-4 sm:px-6 pt-4 sm:pt-6 pb-16 sm:pb-20"
          aria-labelledby="shows-heading"
        >
          <h2 id="shows-heading" className={sectionHeading}>
            Upcoming Shows
          </h2>
          <ul className="pt-6 sm:pt-8">
            {data.shows.map(show => (
              <li
                key={show.href}
                className="flex items-center gap-4 py-5 border-b border-dashed border-white/50"
              >
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-white/70">
                    {formatDate(show.date)} ·{' '}
                    {show.time.split(' - ')[0].replace(' ', '')}
                  </p>
                  <h3 className="text-xl font-black tracking-tight pt-1">
                    {show.title}
                  </h3>
                  {show.subtitle && (
                    <p className="text-sm text-white/80 leading-snug">
                      {show.subtitle}
                    </p>
                  )}
                  <a
                    href={show.mapHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block pt-1 text-sm text-white/80 underline underline-offset-2 hover:text-white"
                  >
                    {show.venue}
                  </a>
                </div>
                <div className="shrink-0 flex flex-col items-center gap-1">
                  <Link
                    href={show.href}
                    label={`Tickets for ${show.title}`}
                    className="px-5"
                  >
                    Tickets
                  </Link>
                  {show.price && (
                    <span className="text-sm text-white/70">
                      from {show.price.split(' - ')[0]}
                    </span>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Projects: two columns with a dividing line on desktop, stacked with
          a line between them on mobile */}
      <div className="mx-auto max-w-5xl px-4 sm:px-6 pb-16 sm:pb-20">
        <div className="grid md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-white/40 border-y border-white/40">
          {data.projects.map(project => (
            <section
              key={project.title}
              id={project.id}
              className="flex flex-col gap-4 py-10 md:px-10 first:md:pl-0 last:md:pr-0"
            >
              <span className="self-start rounded-full bg-white px-3 py-1 text-xs font-bold uppercase tracking-wider text-black">
                {project.role}
              </span>
              <h2 className="text-2xl font-black tracking-tight">
                {project.title}
              </h2>
              <p className="leading-relaxed text-white/80">
                {project.description}
              </p>
              <div className="grid grid-cols-1 min-[360px]:grid-cols-2 gap-3 mt-auto pt-2">
                {project.links.map(link => (
                  <Link key={link.href} href={link.href} icon={link.icon}>
                    {link.name}
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>

      {/* About: heading above, big photo left, text right */}
      <section
        id="about"
        className="pb-16 sm:pb-20"
        aria-labelledby="about-heading"
      >
        <h2 id="about-heading" className={sectionHeading}>
          {data.about.title}
        </h2>
        <div className="pt-8 sm:pt-10 grid md:grid-cols-2 items-center gap-8 md:gap-12">
          <Image
            src={data.about.image}
            alt={data.about.imageAlt}
            width={3112}
            height={2595}
            sizes="(min-width: 768px) 50vw, 100vw"
            className="w-full h-auto md:aspect-[4/5] md:object-cover object-[42%_center]"
          />
          <div className="flex flex-col gap-4 px-4 sm:px-6 md:pl-0 md:pr-12 max-w-xl text-base sm:text-lg leading-relaxed text-white/80">
            {data.about.paragraphs.map(paragraph => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
