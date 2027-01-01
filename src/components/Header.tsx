import { useState } from 'react'
import { FiDownload, FiMenu, FiX } from 'react-icons/fi'

const links = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contacts', href: '#contact' },
]

// the PDF lives in the public/ folder
const RESUME = `${import.meta.env.BASE_URL}Ahmed_Samy_Shebl_Resume.pdf`

export default function Header() {
    const [open, setOpen] = useState(false)

    return (
        <header className="relative w-full text-white">
            <div className="mx-auto flex h-15 max-w-6xl items-center justify-between px-4 sm:px-6 border-b border-[#303030]">
                <a href="#home" className="font-bold">AHMED</a>

                <nav className="hidden gap-8 md:flex">
                    {links.map((link) => (
                        <a key={link.label} href={link.href} className="text-neutral-400 hover:text-white">
                            {link.label}
                        </a>
                    ))}
                </nav>

                <div className="flex items-center gap-2">
                    <a
                        href={RESUME}
                        download="Ahmed_Samy_Shebl_Resume.pdf"
                        className="inline-flex items-center gap-2 rounded-full bg-neutral-800 px-4 py-2 text-sm font-semibold hover:bg-neutral-700"
                    >
                        <FiDownload aria-hidden /> RESUME
                    </a>
                    <button
                        type="button"
                        onClick={() => setOpen(!open)}
                        aria-label={open ? 'Close menu' : 'Open menu'}
                        aria-expanded={open}
                        className="cursor-pointer p-2 text-2xl md:hidden"
                    >
                        {open ? <FiX aria-hidden /> : <FiMenu aria-hidden />}
                    </button>
                </div>
            </div>

            {open && (
                <nav className="absolute inset-x-0 top-full z-50 flex flex-col border-b border-[#303030] bg-neutral-950 px-4 py-2 md:hidden">
                    {links.map((link) => (
                        <a
                            key={link.label}
                            href={link.href}
                            onClick={() => setOpen(false)}
                            className="py-3 text-neutral-300 hover:text-white"
                        >
                            {link.label}
                        </a>
                    ))}
                </nav>
            )}
        </header>
    )
}
