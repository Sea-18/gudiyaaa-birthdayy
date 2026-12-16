import React, { useEffect, useRef, useState } from "react";
import { letterContent as copy } from "./letterContent.js";
import HeartCursor from "./HeartCursor.jsx";

const OPENING_MS = 2100;

export default function App() {
  const [phase, setPhase] = useState("closed");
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
      <main className={`page page--${phase}`}>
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
