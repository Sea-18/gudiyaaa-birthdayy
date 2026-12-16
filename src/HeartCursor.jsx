import { useEffect } from "react";
import "./cursor.css";

export default function HeartCursor() {
  useEffect(() => {
    // Avoid creating a dense trail when the pointer moves very quickly.
    let lastHeartAt = 0;

    const createHeart = (event) => {
      const now = performance.now();
      if (now - lastHeartAt < 38) return;
      lastHeartAt = now;

      const heart = document.createElement("span");
      heart.className = "cursor-heart";
      heart.textContent = "💜";
      heart.style.left = `${event.clientX}px`;
      heart.style.top = `${event.clientY}px`;
      document.body.appendChild(heart);

      window.setTimeout(() => heart.remove(), 900);
    };

    window.addEventListener("mousemove", createHeart, { passive: true });
    return () => window.removeEventListener("mousemove", createHeart);
  }, []);

  return null;
}
