import { useState } from "react";
import { CONTACT, PROFILE } from "../data/portfolioData";

export default function ContactLevel({ onOpenModal, onClickSfx, onCoinSfx }) {
  const [toast, setToast] = useState("");

  async function handleCopyEmail() {
    onClickSfx();
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setToast(`★ COPIED: ${CONTACT.email} ★`);
    } catch {
      setToast(`EMAIL: ${CONTACT.email}`);
    }
    setTimeout(() => setToast(""), 3000);
  }

  return (
    <section id="contact" className="level-section final-level" data-world="FINAL STAGE">
      <div className="container">
        <div className="level-header">
          <span className="level-badge badge-red">FINAL LEVEL</span>
          <h2 className="level-title">CONTACT</h2>
        </div>

        <div className="pixel-box contact-box">
          <div className="contact-top">
            <img src="/star.png" alt="" className="pixel-sprite spin-slow" width="32" height="32" />
            <div>
              <h3 className="contact-headline">{CONTACT.headline}</h3>
              <p className="body-copy">{CONTACT.description}</p>
              <div className="tag-row contact-status-tags">
                {CONTACT.statusTags.map((tag) => (
                  <span key={tag} className="tech-tag">{tag}</span>
                ))}
              </div>
            </div>
          </div>

          <div className="contact-cta">
            <button
              type="button"
              className="pixel-btn pixel-btn-red player2-btn"
              aria-haspopup="dialog"
              aria-controls="contactModal"
              onClick={() => {
                onCoinSfx();
                onOpenModal();
              }}
            >
              ► PLAYER 2 JOIN? (EMAIL ME)
            </button>
            <a
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeFilename}
              className="pixel-btn pixel-btn-green"
              onClick={onClickSfx}
            >
              DOWNLOAD RESUME ↓
            </a>
            <button
              type="button"
              className="pixel-btn pixel-btn-yellow"
              onClick={handleCopyEmail}
            >
              COPY EMAIL
            </button>
          </div>
          <p className="copy-toast" role="status" aria-live="polite">{toast}</p>

          <div className="contact-links-grid">
            <a
              href={`mailto:${CONTACT.email}`}
              className="pixel-box-sm contact-tile"
              onClick={onClickSfx}
            >
              <span className="tile-badge badge-red" aria-hidden="true">@</span>
              <div>
                <span className="tile-label">EMAIL</span>
                <span className="tile-value">{CONTACT.email}</span>
              </div>
            </a>

            <a
              href={CONTACT.phoneHref}
              className="pixel-box-sm contact-tile"
              onClick={onClickSfx}
            >
              <span className="tile-badge badge-green" aria-hidden="true">TEL</span>
              <div>
                <span className="tile-label">PHONE</span>
                <span className="tile-value">{CONTACT.phoneDisplay}</span>
              </div>
            </a>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="pixel-box-sm contact-tile"
              onClick={onClickSfx}
            >
              <span className="tile-badge badge-blue" aria-hidden="true">IN</span>
              <div>
                <span className="tile-label">LINKEDIN</span>
                <span className="tile-value">ishika-sogra-35531 ↗</span>
              </div>
            </a>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="pixel-box-sm contact-tile"
              onClick={onClickSfx}
            >
              <span className="tile-badge badge-yellow" aria-hidden="true">GH</span>
              <div>
                <span className="tile-label">GITHUB</span>
                <span className="tile-value">Ishika-bit16 ↗</span>
              </div>
            </a>
          </div>
        </div>
      </div>

      <footer className="game-footer">
        <div className="grass-ground" />
        <div className="footer-bar">
          <p>INSERT COIN TO CONTINUE &nbsp;•&nbsp; BUILT WITH REACT &amp; PIXELS BY ISHIKA SOGRA &nbsp;•&nbsp; 2026</p>
        </div>
      </footer>
    </section>
  );
}
