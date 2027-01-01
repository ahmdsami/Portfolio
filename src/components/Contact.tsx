import { useState } from 'react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6'
import { FiArrowUpRight, FiCheck, FiCopy, FiDownload, FiMail, FiMapPin, FiPhone } from 'react-icons/fi'

const EMAIL = 'asamy20238@gmail.com'
// the PDF lives in the public/ folder
const RESUME = `${import.meta.env.BASE_URL}Ahmed_Samy_Shebl_Resume.pdf`

const contacts = [
    {
        label: 'Phone',
        value: '+20 122 762 4981',
        href: 'tel:+201227624981',
        Icon: FiPhone,
        color: 'group-hover:bg-emerald-500',
    },
    {
        label: 'LinkedIn',
        value: 'Connect with me',
        href: 'https://www.linkedin.com/in/ahmed-sami-92a193312',
        Icon: FaLinkedinIn,
        color: 'group-hover:bg-sky-600',
    },
    {
        label: 'GitHub',
        value: '@ahmdsami',
        href: 'https://github.com/ahmdsami',
        Icon: FaGithub,
        color: 'group-hover:bg-violet-600',
    },
]

export default function Contact() {
    const [copied, setCopied] = useState(false)

    async function copyEmail() {
        try {
            await navigator.clipboard.writeText(EMAIL)
            setCopied(true)
            setTimeout(() => setCopied(false), 2000)
        } catch {
            window.location.href = `mailto:${EMAIL}`
        }
    }

    return (
        <section id="contact" className="mx-auto w-full max-w-6xl px-4 py-20">
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-neutral-950 px-5 py-14 sm:px-10">
                {/* soft background glows */}
                <div className="pointer-events-none absolute -top-32 left-1/4 h-72 w-72 rounded-full bg-violet-600/25 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-32 right-1/4 h-72 w-72 rounded-full bg-sky-500/20 blur-3xl" />

                <div className="relative text-center">
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm text-neutral-300">
                        <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                        Open to work
                    </span>

                    <h2 className="mt-6 bg-gradient-to-r from-white via-neutral-200 to-neutral-500 bg-clip-text pb-2 text-4xl font-bold text-transparent sm:text-6xl">
                        Let&apos;s build something.
                    </h2>
                    <p className="mx-auto mt-4 max-w-xl text-neutral-400">
                        I&apos;m looking for a Front-End Developer or Junior Software Engineer role.
                    </p>

                    <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                        <a
                            href={`mailto:${EMAIL}`}
                            className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-black transition hover:scale-105"
                        >
                            <FiMail aria-hidden /> Email me
                        </a>
                        <a
                            href={RESUME}
                            download="Ahmed_Samy_Shebl_Resume.pdf"
                            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-sky-600 px-6 py-3 font-semibold text-white transition hover:scale-105"
                        >
                            <FiDownload aria-hidden /> Download CV
                        </a>
                        <button
                            type="button"
                            onClick={copyEmail}
                            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm text-neutral-300 transition hover:bg-white/10"
                        >
                            {copied ? <FiCheck aria-hidden /> : <FiCopy aria-hidden />}
                            {copied ? 'Copied!' : EMAIL}
                        </button>
                    </div>
                </div>

                <ul className="relative mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
                    {contacts.map(({ label, value, href, Icon, color }) => {
                        const external = href.startsWith('https')

                        return (
                            <li key={label}>
                                <a
                                    href={href}
                                    target={external ? '_blank' : undefined}
                                    rel={external ? 'noreferrer' : undefined}
                                    className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-white/30"
                                >
                                    <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-xl text-white transition ${color}`}>
                                        <Icon aria-hidden />
                                    </span>
                                    <span className="min-w-0 flex-1">
                                        <span className="block text-xs text-neutral-500">{label}</span>
                                        <span className="block truncate text-sm font-semibold text-white">{value}</span>
                                    </span>
                                    <FiArrowUpRight aria-hidden className="shrink-0 text-neutral-500 transition group-hover:text-white" />
                                </a>
                            </li>
                        )
                    })}
                </ul>
            </div>
        </section>
    )
}