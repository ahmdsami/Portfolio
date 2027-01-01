type AboutCardProps = {
    date: number | string
    title: string
    source: string
}

export default function AboutCard({ date, title, source }: AboutCardProps) {
    return (
        <div className="
        flex flex-col 
        rounded-xl 
        border border-[#171717] 
        px-4 py-3 
        text-left
        transition-border
        duration-400
        ease-in-out
        hover:border-neutral-400
        hover:shadow-[2px_3px_6px_#333]">
            <p className="text-sm text-[#8A8A8A]">{date}</p>
            <h3 className="leading-snug text-[#F5F5F5]">{title}</h3>
            <p className="mt-2 text-sm text-[#8A8A8A]">{source}</p>
        </div>
    )
}
