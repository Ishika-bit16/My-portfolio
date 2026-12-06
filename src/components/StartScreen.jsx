import { PROFILE } from "../data/portfolioData";

export default function StartScreen({ onStartSfx, onClickSfx, onCollectCoin }) {
  return (
    <section id="start" className="level-section start-screen" data-world="WORLD 1-0">
      <div className="sky-backdrop" aria-hidden="true">
        <img src="/cloud.png" alt="" className="pixel-sprite cloud cloud-1" />
        <img src="/cloud.png" alt="" className="pixel-sprite cloud cloud-2" />
        <img src="/cloud.png" alt="" className="pixel-sprite cloud cloud-3" />
        <img src="/star.png" alt="" className="pixel-sprite star star-1" />
        <img src="/star.png" alt="" className="pixel-sprite star star-2" />
        <button
          type="button"
          className="floating-coin coin-1"
          onClick={onCollectCoin}
          aria-label="Collect coin"
        >
          <span className="sprite-coin" />
        </button>
        <button
          type="button"
          className="floating-coin coin-2"
          onClick={onCollectCoin}
          aria-label="Collect coin"
        >
          <span className="sprite-coin" />
        </button>
      </div>

      <div className="container start-container">
        <div className="start-card pixel-box">
          <div className="start-banner">★ PLAYER 1 READY ★</div>

          <div className="start-hero-row">
            <div className="avatar-frame pixel-box-sm">
              <img
                src="/avatar.png"
                alt={`Pixel-art avatar of ${PROFILE.name}`}
                className="pixel-sprite avatar-img"
                width="96"
                height="96"
              />
              <span className="avatar-lv">{PROFILE.levelBadge}</span>
            </div>

            <div className="start-info">
              <p className="start-kicker">STAGE 00 // TITLE SCREEN</p>
              <h1 className="start-title">{PROFILE.name}</h1>
              <p className="start-role">{PROFILE.title}</p>
              <p className="start-tagline">&ldquo;{PROFILE.tagline}&rdquo;</p>
            </div>
          </div>

          <div className="start-cta-row">
            <a
              href="#about"
              className="pixel-btn pixel-btn-red press-start-btn"
              onClick={onStartSfx}
            >
              <span className="blink-arrow" aria-hidden="true">►</span> PRESS START
            </a>
            <a
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeFilename}
              className="pixel-btn pixel-btn-green"
              onClick={onClickSfx}
            >
              DOWNLOAD RESUME ↓
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="pixel-btn pixel-btn-blue"
              onClick={onClickSfx}
            >
              GITHUB ↗
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="pixel-btn pixel-btn-yellow"
              onClick={onClickSfx}
            >
              LINKEDIN ↗
            </a>
          </div>
        </div>
      </div>

      <div className="ground-stage" aria-hidden="true">
        <div className="walker-track">
          <div className="pixel-walker" />
        </div>
        <div className="grass-ground" />
      </div>
    </section>
  );
}
