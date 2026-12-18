const testimonials = [
  {
    "quote": "I've been using Laravel for nearly a decade and have never been tempted to switch to anything else.",
    "name": "Adam Wathan",
    "role": "Founder, Tailwind",
    "image": "https://assets.21st.dev/42nd/studio/396d0fa852b9d2801a11499a6bff122f76d355dfda887582a3deaa160d0fb072/assets/adam-wathan.png",
    "logo": "https://assets.21st.dev/42nd/studio/396d0fa852b9d2801a11499a6bff122f76d355dfda887582a3deaa160d0fb072/assets/tailwind.svg"
  },
  {
    "quote": "Laravel is our sourdough starter and multitool for web projects large and small. 10 years in, it remains fresh and useful.",
    "name": "Ian Callahan",
    "role": "Harvard Art Museums",
    "image": "https://assets.21st.dev/42nd/studio/396d0fa852b9d2801a11499a6bff122f76d355dfda887582a3deaa160d0fb072/assets/ian-callahan.jpg",
    "logo": null
  },
  {
    "quote": "Laravel takes the pain out of building modern, scalable web apps.",
    "name": "Aaron Francis",
    "role": "Co-founder, Try Hard Studios",
    "image": "https://assets.21st.dev/42nd/studio/396d0fa852b9d2801a11499a6bff122f76d355dfda887582a3deaa160d0fb072/assets/aaron-francis.png",
    "logo": null
  },
  {
    "quote": "Laravel's elegance, performance, and developer experience are unmatched.",
    "name": "Chandresh Patel",
    "role": "CEO, Bacancy",
    "image": "https://assets.21st.dev/42nd/studio/396d0fa852b9d2801a11499a6bff122f76d355dfda887582a3deaa160d0fb072/assets/chandresh-patel.jpg",
    "logo": null
  },
  {
    "quote": "The Laravel ecosystem has been integral to the success of our business. The framework allows us to move fast and ship regularly.",
    "name": "Jack Ellis",
    "role": "Founder, Fathom Analytics",
    "image": "https://assets.21st.dev/42nd/studio/396d0fa852b9d2801a11499a6bff122f76d355dfda887582a3deaa160d0fb072/assets/jack-ellis.png",
    "logo": "https://assets.21st.dev/42nd/studio/396d0fa852b9d2801a11499a6bff122f76d355dfda887582a3deaa160d0fb072/assets/fathom.svg"
  },
  {
    "quote": "Laravel is a breath of fresh air in the PHP ecosystem, with a brilliant community around it.",
    "name": "Erika Heidi",
    "role": "Creator, Minicli",
    "image": "https://assets.21st.dev/42nd/studio/396d0fa852b9d2801a11499a6bff122f76d355dfda887582a3deaa160d0fb072/assets/erika-heidi.png",
    "logo": null
  },
  {
    "quote": "The framework, the ecosystem and the community - it's the perfect package.",
    "name": "Zuzana Kunckova",
    "role": "Founder, Larabelles",
    "image": "https://assets.21st.dev/42nd/studio/396d0fa852b9d2801a11499a6bff122f76d355dfda887582a3deaa160d0fb072/assets/zuzana-kunckova.jpg",
    "logo": null
  }
];

function Testimonial({ quote, name, role, image, logo }) {
  return <figure className={logo ? 'testimonial featured' : 'testimonial'}>
    {logo && <div className="brand"><img src={logo} alt={name === 'Adam Wathan' ? 'tailwindcss' : 'fathom analytics/'} /></div>}
    <blockquote>“{quote}”</blockquote>
    <figcaption><div className="person"><span className="name">{name}</span><span className="role">{role}</span></div><img className="portrait" src={image} alt={name} /></figcaption>
  </figure>;
}

export default function App() {
  return <main><section id="testimonials" aria-labelledby="testimonials-title">
    <div className="backdrop" aria-hidden="true"><svg className="noise" width="100%" height="100%" preserveAspectRatio="none"><filter id="grain"><feTurbulence type="turbulence" baseFrequency="3" numOctaves="1" stitchTiles="stitch" result="noise"/><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 3 0" /></filter><rect width="100%" height="100%" filter="url(#grain)"/></svg></div>
    <div className="container">
      <h2 id="testimonials-title">Trusted by millions of developers all over the world</h2>
      <div className="testimonials-grid">{testimonials.map(t => <Testimonial key={t.name} {...t}/>)}</div>
      <span className="corner left" aria-hidden="true"/><span className="corner right" aria-hidden="true"/>
    </div>
  </section></main>;
}
