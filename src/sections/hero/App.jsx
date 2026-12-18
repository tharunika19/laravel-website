import { useEffect, useRef, useState } from 'react';
import artwork from './hero.svg?raw';

const tools = ['ChatGPT', 'Gemini', 'Claude'];
const frontends = ['Livewire', 'Vue', 'React', 'Svelte'];
const toolColors = ['#222', '#1a73e8', '#D97757'];
const frontendColors = ['#4E243D', '#B2EDD3', '#087EA4', '#FE640B'];

function StackIllustration() {
  const root = useRef(null);
  const [tool, setTool] = useState(0);
  const [frontend, setFrontend] = useState(0);
  const [selected, setSelected] = useState(false);
  useEffect(() => {
    if (selected) return;
    const timer = setInterval(() => {
      setTool(n => (n + 1) % tools.length);
      setFrontend(n => (n + 1) % frontends.length);
    }, 2000);
    return () => clearInterval(timer);
  }, [selected]);
  useEffect(() => {
    const el = root.current;
    for (const [type, index, colors] of [['tool', tool, toolColors], ['frontend', frontend, frontendColors]]) {
      el.querySelectorAll(`[data-color="${type}"]`).forEach(n => n.setAttribute('fill', colors[index]));
      el.querySelectorAll(`[data-logo="${type}"]`).forEach(n => n.classList.toggle('hidden-logo', +n.dataset.index !== index));
    }
    el.querySelectorAll('[data-control]').forEach(n => n.setAttribute('aria-pressed', +n.dataset.control === tool || +n.dataset.control === frontend + 3));
    const markers = el.querySelectorAll('[data-marker]');
    [frontend + 1, tool - 2].forEach((n, i) => markers[i].style.transform = `translate(${n * 46.0123 * .866041}px, ${n * 46.0123 * -.499972}px)`);
  }, [tool, frontend]);
  function choose(event) {
    const target = event.target.closest('[data-control]');
    if (!target) return;
    if (event.type === 'keydown' && !['Enter', ' '].includes(event.key)) return;
    event.preventDefault();
    const index = +target.dataset.control;
    if (index < 3) setTool(index); else setFrontend(index - 3);
    setSelected(true);
  }
  return <div className="artwork" ref={root} onClick={choose} onKeyDown={choose} dangerouslySetInnerHTML={{ __html: artwork }} />;
}

export default function App() {
  return <main>
    <section className="hero" aria-labelledby="hero-heading">
      <div className="mobile-grid" aria-hidden="true"><svg width="1200" height="1200"><defs><pattern id="mobile-lines" x="-1" y="-1" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="transparent" stroke="currentColor" strokeWidth="1"/></pattern></defs><rect width="100%" height="100%" fill="url(#mobile-lines)"/></svg></div>
      <div className="container">
        <div className="copy">
          <h1 id="hero-heading">The clean stack for Artisans and agents.</h1>
          <p>Laravel is batteries-included so everyone can build and ship web apps at ridiculous speed.</p>
          <div className="actions">
            <a className="button primary" href="https://laravel.com/cloud">Deploy on Cloud <svg viewBox="0 0 20 20" aria-hidden="true"><path fill="currentColor" d="M2 10a.75.75 0 0 1 .75-.75h12.59l-2.1-1.95a.75.75 0 1 1 1.02-1.1l3.5 3.25a.75.75 0 0 1 0 1.1l-3.5 3.25a.75.75 0 1 1-1.02-1.1l2.1-1.95H2.75A.75.75 0 0 1 2 10Z"/></svg></a>
            <a className="button secondary" href="https://laravel.com/framework/docs">View framework docs</a>
          </div>
        </div>
      </div>
      <StackIllustration />
    </section>
  </main>;
}
