import { useState } from "react";
import { PROFILE } from "../data/portfolioData";

const NAV_ITEMS = [
  { href: "#about", label: "L1 ABOUT", id: "about" },
  { href: "#internship", label: "L2 INTERN", id: "internship" },
  { href: "#projects", label: "L3 PROJ", id: "projects" },
  { href: "#skills", label: "L4 SKILLS", id: "skills" },
  { href: "#contact", label: "L5 CONTACT", id: "contact" }
];

export default function Hud({
  coins,
  activeWorld,
  activeSection,
  sfxOn,
  onToggleSfx,
  onCollectCoin,
  onClickSfx
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="hud" role="banner">
      <div className="hud-inner">
        <a
          href="#start"
          className="hud-brand"
          onClick={onClickSfx}
          aria-label="Back to Start Screen"
        >
          <span className="hud-p1">P1</span>
          <span className="hud-name">{PROFILE.hudName}</span>
        </a>

        <div className="hud-stats" aria-label="Player HUD stats">
          <button
            type="button"
            className="coin-counter"
            onClick={onCollectCoin}
            title="Click to collect bonus coin!"
          >
            <span className="sprite-coin" aria-hidden="true" />
            <span>{`x${String(coins).padStart(2, "0")}`}</span>
          </button>
          <div className="level-indicator">{activeWorld}</div>
        </div>

        <nav
          className={`hud-nav${menuOpen ? " open" : ""}`}
          id="hudNav"
          aria-label="Level navigation"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className={`nav-link${activeSection === item.id ? " active" : ""}`}
              onClick={() => {
                onClickSfx();
                setMenuOpen(false);
              }}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hud-actions">
          <button
            type="button"
            className={`pixel-btn pixel-btn-sm sfx-toggle${sfxOn ? " is-on" : ""}`}
            aria-pressed={sfxOn}
            onClick={onToggleSfx}
          >
            {sfxOn ? "SFX: ON" : "SFX: OFF"}
          </button>
          <button
            type="button"
            className="pixel-btn pixel-btn-sm menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="hudNav"
            onClick={() => {
              onClickSfx();
              setMenuOpen((prev) => !prev);
            }}
          >
            MENU
          </button>
        </div>
      </div>
    </header>
  );
}
