import React from 'react';
import useEmblaCarousel from 'embla-carousel-react';

function Arrow(){return <svg viewBox="0 0 20 20" aria-hidden="true"><path fillRule="evenodd" d="M5.22 14.78a.75.75 0 0 0 1.06 0l7.22-7.22v5.69a.75.75 0 0 0 1.5 0v-7.5a.75.75 0 0 0-.75-.75h-7.5a.75.75 0 0 0 0 1.5h5.69l-7.22 7.22a.75.75 0 0 0 0 1.06Z" clipRule="evenodd"/></svg>}
export default function App(){
 const [carouselRef]=useEmblaCarousel({align:'center',loop:false});
 return <main className="community-section">
  <div className="intro-border"><div className="intro container">
   <div className="intro-content">
    <span className="badge"><span className="bracket">[&nbsp;</span><span>Events</span><span className="bracket">&nbsp;]</span></span>
    <h1>We’ll see you in Amsterdam</h1>
    <p>Laravel is best known for its amazing community, where online friendships transform into real-world connections at Laracons, Lives, and meetups in over 34 countries.</p>
    <a className="button meetups" href="https://laravel.com/events">Find nearby meetups<Arrow/></a>
   </div><i className="corner left"/><i className="corner right"/>
  </div></div>
  <div className="event-carousel container" ref={carouselRef} aria-label="Community events">
   <div className="event-track"><article className="event-card">
    <img src="https://assets.21st.dev/42nd/studio/8efb367da09bba5b140238e23a5d23833c2868a7e2a5e90b3823df34281b9bb5/assets/amsterdam.jpg" alt="" draggable="false"/>
    <div className="event-shade"><div className="event-row">
     <div className="event-details"><span className="event-name">Laracon EU</span><div className="event-date"><span>Apr 5-7</span><span className="muted">2027</span><span>Amsterdam</span><span className="muted">NL</span></div></div>
     <a className="button tickets" href="https://laracon.eu/">Claim your ticket<Arrow/></a>
    </div></div>
   </article></div>
  </div>
 </main>
}
