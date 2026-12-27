import '../styles/home.module.css'
import Spinner from './Spinner';
export default function Home() {
  return (
    <article className="py-20 text-white flex flex-col">
      <section className="flex flex-col text-center">

        {/* Location */}
        <div className="mt-20 mb-6 flex justify-center items-center gap-1 text-neutral-500
          text-sm
          sm:text-base
          md:text-lg
          lg:text-xl
          xl:text-2xl">
          <span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
              <circle cx="12" cy="10" r="2.5" />
            </svg>
          </span>
          <p className="text-base sm:text-lg md:text-xl">Cairo, Egypt</p>
        </div>

        {/* Introduction */}
        <div className="
          flex flex-col items-center
          text-sm
          sm:text-base
          md:text-lg
          lg:text-xl
          xl:text-2xl">
          <h1 className="
            mb-2
            text-4xl 
            md:text-6xl
            lg:text-8xl
            xl:text-10xl 
            font-bold">
            I'm Ahmed Sami
          </h1>

          <h2 className="
            mb-10
            text-3xl 
            sm:text-5xl 
            xl:text-7xl
            font-semibold 
            text-neutral-300 
            ">
            Front-End Developer
          </h2>

          <p className="
            w-[35em]
            leading-loose
            text-neutral-400">
            I believe in simplicity, not complexity.
            I use React.js, TypeScript, and Tailwind CSS
            to build responsive and effective websites.
          </p>
        </div>

        {/* Social Links */}
        <div className="mt-8 flex items-center gap-3 justify-center">
          <a
            href="https://www.linkedin.com/in/ahmed-sami-92a193312/"
            className="
            rounded-md 
            bg-white 
            px-8 py-2 
            text-md 
            font-medium 
            text-black 
            transition-colors 
            hover:bg-neutral-200"
          >
            LinkedIn
          </a>

          <a
            href="https://github.com/ahmdsami"
            className="
            rounded-md 
            bg-[#222222] 
            px-8 py-2 
            text-md
            font-medium 
            text-white 
            transition-colors 
            hover:bg-[#333333]"
          >
            GitHub
          </a>
        </div>
      </section>
      <Spinner />
    </article>
  );
}
