import { useEffect, useRef } from "react";
import Lottie from "lottie-react";
import animationData from "../HoneyBee.json";

function CursorFollower() {
  const beeRef = useRef(null);

  useEffect(() => {
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;

    let x = mouseX;
    let y = mouseY;

    const handleMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY+window.scrollY;
    };

    window.addEventListener("mousemove", handleMouseMove);

    const animate = () => {
      // Smaller number = slower movement
      x += (mouseX - x) * 0.02;
      y += (mouseY - y) * 0.02;

      if (beeRef.current) {
        beeRef.current.style.left = `${x}px`;
        beeRef.current.style.top = `${y}px`;
      }

      requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <div
      ref={beeRef}
      style={{
        cursor: "none",
        position: "fixed",
        left: 0,
        top: 0,
        width: "80px",
        height: "80px",
        transform: "translate(-50%, -50%)",
        pointerEvents: "none",
        zIndex: 9999,
      }}
    >
      <Lottie animationData={animationData} loop />
    </div>
  );
}

export default CursorFollower;