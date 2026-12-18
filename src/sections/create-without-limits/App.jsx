function Arrow({ diagonal = false }) {
  return <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fillRule="evenodd" clipRule="evenodd" d={diagonal ? 'M5.22 14.78a.75.75 0 0 0 1.06 0l7.22-7.22v5.69a.75.75 0 0 0 1.5 0v-7.5a.75.75 0 0 0-.75-.75h-7.5a.75.75 0 0 0 0 1.5h5.69l-7.22 7.22a.75.75 0 0 0 0 1.06Z' : 'M2 10a.75.75 0 0 1 .75-.75h12.59l-2.1-1.95a.75.75 0 1 1 1.02-1.1l3.5 3.25a.75.75 0 0 1 0 1.1l-3.5 3.25a.75.75 0 1 1-1.02-1.1l2.1-1.95H2.75A.75.75 0 0 1 2 10Z'} /></svg>;
}

export default function App() {
  return <main>
    <section className="create-section" aria-labelledby="create-heading">
      <div className="create-container">
        <div className="grid-mask" aria-hidden="true"><div className="grid-plane">
          <svg className="grid" width="100%" height="100%"><defs><pattern id="diagonal-grid" x="-1" y="-1" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M 40 0 L 0 0 0 40" fill="transparent" stroke="currentColor" strokeWidth="1" /></pattern></defs><rect width="100%" height="100%" fill="url(#diagonal-grid)" /></svg>
        </div></div>
        <h2 id="create-heading">Create without limits. What will you ship?</h2>
        <div className="actions">
          <a className="button cloud" href="https://laravel.com/cloud">Deploy on Cloud <Arrow /></a>
          <a className="button docs" href="https://laravel.com/framework/docs">View framework docs<Arrow diagonal /></a>
        </div>
        <i className="corner top-left" aria-hidden="true" /><i className="corner top-right" aria-hidden="true" />
        <i className="corner bottom-left" aria-hidden="true" /><i className="corner bottom-right" aria-hidden="true" />
      </div>
    </section>
  </main>;
}
