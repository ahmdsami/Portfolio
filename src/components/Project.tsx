import weather from '../assets/paris1.png'
import chess from '../assets/aboutPc.png'
import capital from '../assets/capital.png'
type ProjectItem = {
    title: string
    description: string
    tags: string[]
    image?: string
    demo?: string
    github?: string
}

const projects: ProjectItem[] = [
    {
        title: 'Weather Dashboard',
        description:
            'Current conditions, multi-day forecasts and air quality, with city search, location detection and °C/°F switching.',
        tags: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Open-Meteo'],
        image: weather,
        demo: 'https://ahmdsami.github.io/Dynamic_Weather_Dashboard/', // paste your live demo link
        github: 'https://github.com/ahmdsami/Dynamic_Weather_Dashboard', // paste your repo link
    },
    {
        title: 'Interactive Chess Explorer',
        description:
            'Explore 10 popular openings and replay PGN games move by move on a board that enforces legal moves.',
        tags: ['React', 'JavaScript', 'React Router', 'CSS Modules', 'chess.js'],
        image: chess,
        demo: 'https://ahmdsami.github.io/Interactive-Chess-Opening/',
        github: 'https://github.com/ahmdsami/Interactive-Chess-Opening',
    },
    {
        title: 'Capital Shop',
        description:
            'A responsive fashion e-commerce landing page built with Flexbox and Grid, based on a Colorlib design.',
        tags: ['HTML5', 'CSS3', 'Flexbox', 'CSS Grid'],
        image: capital,
        demo: 'https://ahmdsami.github.io/Capital-Shop-E-Commerce-Frontend-Template/', // paste your live demo link
        github: 'https://github.com/ahmdsami/Capital-Shop-E-Commerce-Frontend-Template', // paste your repo link
    },
]

export default function Project() {
    return (
        <section id="projects" className="mx-auto w-full max-w-7xl px-4 py-20">
            <p className="text-center text-sm text-neutral-500">Projects</p>
            <h2 className="mt-4 text-center text-3xl font-bold text-white sm:text-5xl">
                Things I&apos;ve built.
            </h2>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.map((project) => (
                    <article
                        key={project.title}
                        className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-neutral-950 transition duration-300 hover:-translate-y-1 hover:border-white/30"
                    >
                        <div className="aspect-video overflow-hidden bg-neutral-900">
                            {project.image ? (
                                <img
                                    src={project.image}
                                    alt={`${project.title} preview`}
                                    loading="lazy"
                                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                />
                            ) : (
                                <div className="flex h-full items-center justify-center text-neutral-600">
                                    {project.title}
                                </div>
                            )}
                        </div>

                        <div className="flex flex-1 flex-col p-5">
                            <h3 className="text-lg font-semibold text-white">{project.title}</h3>
                            <p className="mt-2 text-sm leading-6 text-neutral-400">{project.description}</p>

                            <ul className="mt-4 flex flex-wrap gap-2">
                                {project.tags.map((tag) => (
                                    <li
                                        key={tag}
                                        className="rounded-md border border-white/10 px-2 py-1 text-xs text-neutral-300"
                                    >
                                        {tag}
                                    </li>
                                ))}
                            </ul>

                            <div className="mt-auto flex gap-3 pt-6">
                                {project.demo && (
                                    <a
                                        href={project.demo}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="rounded-md bg-white px-4 py-2 text-sm font-semibold text-black hover:bg-neutral-200"
                                    >
                                        Live Demo
                                    </a>
                                )}
                                {project.github && (
                                    <a
                                        href={project.github}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="rounded-md bg-neutral-800 px-4 py-2 text-sm font-semibold text-white hover:bg-neutral-700"
                                    >
                                        GitHub
                                    </a>
                                )}
                            </div>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    )
}