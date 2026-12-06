import { ABOUT } from "../data/portfolioData";

export default function AboutLevel() {
  return (
    <section id="about" className="level-section" data-world="WORLD 1-1">
      <div className="container">
        <div className="level-header">
          <span className="level-badge badge-blue">LEVEL 1</span>
          <h2 className="level-title">ABOUT ME</h2>
        </div>

        <div className="about-grid">
          <article className="pixel-box dialogue-box">
            <div className="box-label">CHARACTER BIO.TXT</div>
            <p className="body-copy">{ABOUT.bio}</p>
            <div className="dialogue-footer">
              <span className="hp-tag">HP 100/100</span>
              <span className="mp-tag">CREATIVITY MAX</span>
            </div>
          </article>

          <div className="stats-stack">
            <div className="pixel-box stat-card stat-red">
              <span className="stat-icon" aria-hidden="true"></span>
              <div>
                <h3 className="stat-label">LOCATION</h3>
                <p className="stat-value">{ABOUT.location}</p>
              </div>
            </div>

            <div className="pixel-box stat-card stat-yellow">
              <span className="stat-icon" aria-hidden="true"></span>
              <div>
                <h3 className="stat-label">EDUCATION</h3>
                <p className="stat-value">{ABOUT.educationPrimary}</p>
                <p className="stat-sub">{ABOUT.educationSecondary}</p>
              </div>
            </div>

            <div className="pixel-box stat-card stat-green">
              <span className="stat-icon" aria-hidden="true"></span>
              <div>
                <h3 className="stat-label">CURRENTLY LOOKING FOR</h3>
                <p className="stat-value">{ABOUT.lookingFor}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
