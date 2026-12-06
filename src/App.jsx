import { useCallback, useEffect, useState } from "react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import AboutLevel from "./components/AboutLevel";
import ContactLevel from "./components/ContactLevel";
import ContactModal from "./components/ContactModal";
import Hud from "./components/Hud";
import InternshipLevel from "./components/InternshipLevel";
import ProjectsLevel from "./components/ProjectsLevel";
import SkillsLevel from "./components/SkillsLevel";
import StartScreen from "./components/StartScreen";
import { playSfx } from "./utils/audio";
import "./styles/theme.css";
import "./styles/base.css";
import "./styles/hud-hero.css";
import "./styles/sections.css";

export default function App() {
  const [coins, setCoins] = useState(0);
  const [sfxOn, setSfxOn] = useState(false);
  const [activeSection, setActiveSection] = useState("start");
  const [activeWorld, setActiveWorld] = useState("WORLD 1-0");
  const [contactOpen, setContactOpen] = useState(false);

  const onClickSfx = useCallback(() => playSfx("click", sfxOn), [sfxOn]);
  const onCoinSfx = useCallback(() => playSfx("coin", sfxOn), [sfxOn]);
  const onCollectCoin = useCallback(() => {
    setCoins((count) => count + 1);
    onCoinSfx();
  }, [onCoinSfx]);

  useEffect(() => {
    const sections = document.querySelectorAll(".level-section");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          setActiveSection(entry.target.id);
          setActiveWorld(entry.target.dataset.world || "");
        });
      },
      { rootMargin: "-20% 0px -65% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const handleToggleSfx = () => {
    setSfxOn((enabled) => {
      playSfx("click", enabled);
      return !enabled;
    });
  };

  const handleStartSfx = () => playSfx("start", sfxOn);
  const handleCloseContact = useCallback(() => setContactOpen(false), []);

  return (
    <div className="app">
      <Hud
        coins={coins}
        activeWorld={activeWorld}
        activeSection={activeSection}
        sfxOn={sfxOn}
        onToggleSfx={handleToggleSfx}
        onCollectCoin={onCollectCoin}
        onClickSfx={onClickSfx}
      />
      <main>
        <StartScreen
          onStartSfx={handleStartSfx}
          onClickSfx={onClickSfx}
          onCollectCoin={onCollectCoin}
        />
        <AboutLevel />
        <InternshipLevel onClickSfx={onClickSfx} />
        <ProjectsLevel onClickSfx={onClickSfx} />
        <SkillsLevel onClickSfx={onClickSfx} />
        <ContactLevel
          onOpenModal={() => setContactOpen(true)}
          onClickSfx={onClickSfx}
          onCoinSfx={onCoinSfx}
        />
      </main>
      <ContactModal
        isOpen={contactOpen}
        onClose={handleCloseContact}
        onClickSfx={onClickSfx}
        onCoinSfx={onCoinSfx}
      />
      <SpeedInsights />
    </div>
  );
}
