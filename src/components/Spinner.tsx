```jsx
export default function Spinner() {
    const technologies = [
        { name: "REACT", icon: "react" },
        { name: "TYPESCRIPT", icon: "typescript" },
        { name: "JAVASCRIPT", icon: "javascript" },
        { name: "HTML5", icon: "html5" },
        { name: "CSS3", icon: "css" },
        { name: "TAILWIND", icon: "tailwindcss" },
        { name: "VITE", icon: "vite" },
        { name: "GIT", icon: "git" },
        { name: "GITHUB", icon: "github" },
    ];

    const items = [...technologies, ...technologies];

    return (
        <section className="mt-40 overflow-hidden rounded-xl bg-[#0A0A0A] shadow-[0px_2px_15px_#0F0F0F]">
            <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_20%,black_75%,transparent)]">
                <div className="flex w-max animate-marquee will-change-transform hover:[animation-play-state:paused]">
                    {[0, 1].map((group) => (
                        <div
                            key={group}
                            aria-hidden={group === 1}
                            className="flex shrink-0 gap-10 pr-10"
                        >
                            {items.map((tech, i) => (
                                <div
                                    key={i}
                                    className="flex flex-col items-center gap-4 py-1"
                                >
                                    <img
                                        className="h-[35px] w-[35px]"
                                        width={35}
                                        height={35}
                                        src={`https://cdn.simpleicons.org/${tech.icon}`}
                                        alt={tech.name}
                                    />

                                    <h2 className="rounded-md bg-[#222222] px-2 py-1 text-sm font-medium text-white">
                                        {tech.name}
                                    </h2>
                                </div>
                            ))}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
```
