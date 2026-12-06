import { INTERNSHIP } from "../data/portfolioData";

export default function InternshipLevel({ onClickSfx }) {
  return (
    <section id="internship" className="level-section" data-world="WORLD 1-2">
      <div className="container">
        <div className="level-header">
          <span className="level-badge badge-orange">LEVEL 2</span>
          <h2 className="level-title">INTERNSHIP</h2>
        </div>

        <article className="pixel-box quest-card">
          <div className="quest-top">
            <div>
              <span className="quest-type">{INTERNSHIP.questType}</span>
              <h3 className="quest-role">{INTERNSHIP.role}</h3>
              <p className="quest-meta">{INTERNSHIP.meta}</p>
            </div>
            <a
              href={INTERNSHIP.link}
              target="_blank"
              rel="noopener noreferrer"
              className="pixel-btn pixel-btn-orange"
              onClick={onClickSfx}
            >
              COMPANY SITE ↗
            </a>
          </div>

          <ul className="pixel-list">
            {INTERNSHIP.bullets.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>

          <div className="tag-row">
            {INTERNSHIP.tech.map((tag) => (
              <span key={tag} className="tech-tag">{tag}</span>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}
