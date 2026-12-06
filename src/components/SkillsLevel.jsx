import { useState } from "react";
import { SKILL_CATEGORIES, SKILLS } from "../data/portfolioData";

function HpBar({ level, name }) {
  return (
    <div
      className="hp-bar"
      role="progressbar"
      aria-label={`${name} proficiency`}
      aria-valuemin={0}
      aria-valuemax={10}
      aria-valuenow={level}
    >
      {Array.from({ length: 10 }, (_, idx) => {
        const filled = idx + 1 <= level;
        const tierClass = level >= 9 ? " tier-max" : level >= 8 ? " tier-high" : "";
        return (
          <span
            key={idx}
            className={`hp-pip${filled ? ` filled${tierClass}` : ""}`}
          />
        );
      })}
    </div>
  );
}

export default function SkillsLevel({ onClickSfx }) {
  const [category, setCategory] = useState("all");

  const visibleSkills =
    category === "all" ? SKILLS : SKILLS.filter((skill) => skill.category === category);

  return (
    <section id="skills" className="level-section" data-world="WORLD 1-4">
      <div className="container">
        <div className="level-header">
          <span className="level-badge badge-yellow">LEVEL 4</span>
          <h2 className="level-title">SKILLS INVENTORY</h2>
        </div>

        <div className="filter-bar" role="tablist" aria-label="Filter skills by category">
          {SKILL_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className={`pixel-btn pixel-btn-sm filter-btn${category === cat.id ? " active" : ""}`}
              onClick={() => {
                onClickSfx();
                setCategory(cat.id);
              }}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="inventory-grid">
          {visibleSkills.map((skill) => (
            <div key={skill.name} className="skill-slot">
              <div className="skill-top">
                <span className="skill-name">{skill.name}</span>
                <span className="skill-score">{skill.level}/10</span>
              </div>
              <HpBar level={skill.level} name={skill.name} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
