import '../styles/home.module.css'
export default function Home() {
  return (
    <article className='homeContainer'>
      <p className="k">Frontend Developer · Cairo, Egypt</p>
      <h1>I build responsive web apps with React and TypeScript.</h1>
      <p className="lead">
        Hi, I'm Ahmed Samy Shebl, a communications and electronics engineer
        turned frontend developer. I'm looking for a Frontend Developer or
        Junior Software Engineer role.
      </p>
      <div className="btns">
        <a className="btn f" href="#projects">
          See my projects
        </a>
        <a
          className="btn"
          href="https://www.linkedin.com/in/ahmed-sami-92a193312/"
          target="_blank"
          rel="noopener"
        >
          LinkedIn
        </a>
        <a
          className="btn"
          href="https://github.com/ahmdsami"
          target="_blank"
          rel="noopener"
        >
          GitHub
        </a>
      </div>
      <svg
        className="wave"
        viewBox="0 0 860 64"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          id="w"
          fill="none"
          style={{ stroke: "var(--accent)" }}
          stroke-width="1.5"
          vector-effect="non-scaling-stroke"
        />
      </svg>
    </article>
  );
}
