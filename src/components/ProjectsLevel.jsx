import { PROJECTS } from "../data/portfolioData";

export default function ProjectsLevel({ onClickSfx }) {
  return (
    <section id="projects" className="level-section" data-world="WORLD 1-3">
      <div className="container">
        <div className="level-header">
          <span className="level-badge badge-green">LEVEL 3</span>
          <h2 className="level-title">PROJECTS</h2>
          <p className="level-sub">SELECT A CARTRIDGE TO INSPECT THE CODE</p>
        </div>

        <div className="projects-grid">
          {PROJECTS.map((project) => (
            <article key={project.id} className="pixel-box project-card">
              <div className={`cartridge-top ${project.cartColor}`}>
                <span>{project.cartridge}</span>
                <span>{project.genre}</span>
              </div>

              <div className="project-sprite-wrap">
                <img
                  src={project.icon}
                  alt={`${project.title} pixel art icon`}
                  className="pixel-sprite project-icon"
                  width="80"
                  height="80"
                />
              </div>

              <h3 className="project-title">{project.title}</h3>
              <p className="project-desc">{project.description}</p>

              <div className="tag-row">
                {project.tech.map((item) => (
                  <span key={item} className="tech-tag">{item}</span>
                ))}
              </div>

              <div className="project-links">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`pixel-btn ${project.btnColor}`}
                  onClick={onClickSfx}
                >
                  GITHUB ↗
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
