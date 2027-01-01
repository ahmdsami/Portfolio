import { TypeAnimation } from 'react-type-animation'
import AboutCard from './AboutCard'

const skills = ['React', 'TypeScript', 'JavaScript', 'Tailwind CSS']

const timeline = [
    { date: 2022, title: 'Python for Everybody', source: 'Coursera course.' },
    { date: 2023, title: 'Front-end track', source: 'Online training in JavaScript and TypeScript.' },
    { date: 2024, title: 'Engineering degree', source: 'B.E. in Communications and Electronics.' },
    { date: 'Now', title: 'Building React projects', source: 'Open to junior front-end roles.' },
]

export default function About() {
    return (
        <section
            id="about"
            className="mx-auto w-full max-w-7xl scroll-mt-20 rounded-xl border border-neutral-900 bg-[#060606] px-4 py-8 text-center sm:px-6 md:px-10 md:py-10"
        >
            <p className="text-neutral-600">About me</p>

            {/* min-h keeps the page from jumping while the text types and deletes */}
            <div className="mt-3 mb-6 min-h-[2.5em] text-2xl font-bold leading-tight text-neutral-100 sm:text-3xl md:text-4xl lg:min-h-[1.25em] lg:text-5xl">
                <TypeAnimation
                    sequence={[
                        'Electrical engineer by study,',
                        3000,
                        'Frontend developer by choice.',
                        3000,
                    ]}
                    speed={50}
                    deletionSpeed={60}
                    repeat={Infinity}
                />
            </div>

            <article className="grid grid-cols-1 gap-8 py-4 md:grid-cols-[3fr_2fr] md:py-8">
                <div className="text-center md:text-left flex flex-col justify-center gap-5">
                    <h2 className="mb-4 text-3xl font-bold leading-tight text-neutral-400 sm:text-4xl lg:text-5xl xl:text-6xl">
                        Simple ideas,
                        <br />
                        clean interfaces.
                    </h2>
                    <p className="mx-auto max-w-xl leading-relaxed text-neutral-500 md:mx-0">
                        I'm a front-end developer with an engineering background.
                        I enjoy turning a complex problem into a page that is easy to use.
                    </p>
                    <div className="mt-5 flex flex-wrap justify-center gap-3 md:justify-start">
                        {skills.map((skill) => (
                            <span key={skill} className="rounded-lg border border-[#2A2A2A] px-3 py-1 text-sm">
                                {skill}
                            </span>
                        ))}
                    </div>
                </div>

                <div className="flex flex-col gap-3 border-t border-neutral-800 pt-6 md:border-t-0 md:border-l md:pt-0 md:pl-6">
                    {timeline.map((item) => (
                        <AboutCard key={item.title} {...item} />
                    ))}
                </div>
            </article>
        </section>
    )
}
