import { useLayoutEffect, useRef, useState } from 'react';

export default function App() {
  const [enabled, setEnabled] = useState(true);
  const [wordWidth, setWordWidth] = useState(null);
  const word = useRef(null);
  useLayoutEffect(() => {
    const measure = () => setWordWidth(Math.round(word.current.getBoundingClientRect().width));
    document.fonts.ready.then(measure);
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [enabled]);

  return <main>
    <section className="ai-introduction" aria-labelledby="ai-title">
      <div className="section-container">
        <div className="introduction-copy">
          <h2 id="ai-title">Ship web apps with the<br />AI-<span className="word-mask"><span className="word-width" style={{width: wordWidth === null ? 'auto' : wordWidth}}><span className="word" ref={word}>{enabled ? 'enabled' : 'ready'}</span></span></span>{' '}
            <button type="button" className={`ai-toggle ${enabled ? 'is-enabled' : ''}`} aria-label="Toggle AI" aria-pressed={enabled} onClick={() => setEnabled(value => !value)}><span className="toggle-knob" /></button>{' '}<br className="mobile-break" />framework
          </h2>
          <p className={`caption ${enabled ? 'is-hidden' : ''}`} aria-hidden={enabled}>We’re ready when you’re ready</p>
        </div>
        <svg className="surface-noise" aria-hidden="true" width="100%" height="100%" preserveAspectRatio="none"><defs><filter id="surface-noise"><feTurbulence type="turbulence" baseFrequency="3" numOctaves="1" stitchTiles="stitch" result="noise"/><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.8 0" /></filter></defs><rect width="100%" height="100%" filter="url(#surface-noise)" /></svg>
        <i className="corner top-left"/><i className="corner top-right"/><i className="corner bottom-left"/><i className="corner bottom-right"/>
      </div>
    </section>
  </main>;
}
