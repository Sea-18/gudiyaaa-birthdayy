import React, { useEffect, useRef, useState } from "react";
import { letterContent as copy } from "./letterContent.js";
import HeartCursor from "./HeartCursor.jsx";

const OPENING_MS = 2100;

function Rain({ weather }) {
  if (weather !== "rain") return null;

  return (
    <div className="rain" aria-hidden="true">
      {Array.from({ length: 120 }).map((_, i) => (
        <span
          key={i}
          className="drop"
          style={{
            left: `${Math.random() * 100}%`,
            height: `${12 + Math.random() * 16}px`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${0.8 + Math.random() * 0.8}s`,
            opacity: `${0.25 + Math.random() * 0.4}`,
          }}
        />
      ))}
    </div>
  );
}

export default function App() {
  const [phase, setPhase] = useState("closed");
  const [weather, setWeather] = useState("clear");
  const timer = useRef(null);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  function openLetter() {
    if (phase !== "closed") return;
    setPhase("opening");
    timer.current = window.setTimeout(() => setPhase("open"), OPENING_MS);
  }

  const opening = phase === "opening";
  const opened = phase === "open";

  return (
    <>
      <HeartCursor />
      <main className={`page page--${phase} weather--${weather}`}>
      <div className={`weather-layer weather-layer--${weather}`} aria-hidden="true" />
      <Rain weather={weather} />
      <nav className="weather-picker" aria-label="Choose the atmosphere">
        <span>THE SKY</span>
        {["clear", "rain", "snow"].map((mode) => (
          <button
            key={mode}
            type="button"
            className={weather === mode ? "active" : ""}
            onClick={() => setWeather(mode)}
            aria-pressed={weather === mode}
          >
            {mode === "clear" ? "✦ Clear" : mode === "rain" ? "☂ Rain" : "❄ Snow"}
          </button>
        ))}
      </nav>
      <div className="ambient" aria-hidden="true">
        <i className="glow glow--one" /><i className="glow glow--two" />
        <span className="star star--one">✦</span><span className="star star--two">✧</span>
        <span className="star star--three">✦</span>
        <span className="rose rose--one">🤍</span><span className="rose rose--two">🤍</span>
      </div>

      {!opened ? (
        <section className={`envelope-stage ${opening ? "is-opening" : ""}`}>
          <p className="kicker">{copy.kicker}</p>
          <div className="focus" aria-hidden="true" />
          <div className={`envelope ${opening ? "is-opening" : ""}`} aria-hidden="true">
            <div className="envelope-back" />
            <div className="paper-peek">
              <div className="paper-lines" />
              <span>for you</span><small>open this first</small>
            </div>
            <div className="envelope-front" />
            <div className="envelope-flap" />
            <div className="seal"><span>♥</span><i className="crack crack--one" /><i className="crack crack--two" /></div>
            <div className="wax-pieces"><i /><i /><i /></div>
            <div className="spark-ring"><i /><i /><i /><i /><i /><i /></div>
          </div>
          <div className="intro">
            <h1>{copy.introTitle}</h1>
            <p>{copy.introText}</p>
            <button className="primary" onClick={openLetter} disabled={opening}>
              {opening ? <><span className="button-dot" />{copy.openingLabel}</> : copy.openButton}
            </button>
          </div>
          {opening && <p className="whisper">{copy.whisper}</p>}
        </section>
      ) : (
        <section className="letter-shell">
          <article className="letter">
            <header>
              <div><p>{copy.paperEyebrow}</p><small>{copy.date}</small></div>
              <span>{copy.paperLabel}</span>
            </header>
                        <div className="letter-copy">
              {copy.paragraphs.map((paragraph, index) =>
                <p key={index} style={{ "--line": index }}>{paragraph}</p>
              )}
            </div>

            <div className="letter-photo-container">

  <div className="photo-thread" aria-hidden="true">
    <svg viewBox="0 0 600 150" preserveAspectRatio="none">
      <path d="M 75 65 Q 180 115 300 65 Q 420 15 525 65" />
    </svg>
  </div>

  <div className="polaroid polaroid--one">
    <img src="/letter-photo-1.jpg" alt="A little memory" />
  </div>

  <div className="polaroid polaroid--two">
    <img src="/letter-photo-2.jpg" alt="Another little memory" />
  </div>

  <div className="polaroid polaroid--three">
    <img src="/letter-photo-3.jpg" alt="One more little memory" />
  </div>

</div>
            <footer>
              <div className="signature">
                <span>{copy.signatureLine}</span><strong>{copy.signatureName}</strong>
              </div>
              <button className="enter" onClick={() => {}}> {copy.finalButton} </button>
            </footer>
          </article>
        </section>
      )}
      </main>
    </>
  );
}
