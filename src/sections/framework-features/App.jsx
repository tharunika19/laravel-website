import {useState,useRef,useLayoutEffect} from 'react';
import examples from './examples.json';
const features=Object.keys(examples);
const benefits=['Starter kits for React, Vue, and Svelte','AI SDK and Boost AI assistant','Database ORM, queues, routing, and more','Open source ecosystem of over 30 packages'];
function Check(){return <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z"/></svg>}
export default function App(){
 const [feature,setFeature]=useState('Auth'); const [file,setFile]=useState(0);
 const [pill,setPill]=useState({left:4,width:66}); const buttons=useRef([]);
 useLayoutEffect(()=>{const b=buttons.current[features.indexOf(feature)];const update=()=>{if(b)setPill({left:b.offsetLeft,width:b.offsetWidth})};update();const observer=new ResizeObserver(update);if(b)observer.observe(b);document.fonts.ready.then(update);return ()=>observer.disconnect();},[feature]);
 const files=examples[feature];
 function choose(name){if(name!==feature){setFeature(name);setFile(0)}}
 function tabKey(e,i){let next=i;if(e.key==='ArrowRight')next=(i+1)%files.length;else if(e.key==='ArrowLeft')next=(i+files.length-1)%files.length;else if(e.key==='Home')next=0;else if(e.key==='End')next=files.length-1;else return;e.preventDefault();setFile(next);e.currentTarget.parentElement.children[next].focus()}
 return <main><section id="framework-features" aria-label="Framework features"><div className="section-container">
 <div className="backdrop"><svg aria-hidden="true" width="100%" height="100%" preserveAspectRatio="none"><filter id="grain"><feTurbulence type="turbulence" baseFrequency="3" numOctaves="1" stitchTiles="stitch"/><feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 3 0"/></filter><rect width="100%" height="100%" filter="url(#grain)"/></svg></div>
 <div className="intro"><div className="intro-content"><h3>A framework for developers and agents</h3><p>Laravel has opinions on everything: routing, queues, authentication, and more. That's thousands of decisions an agent doesn't have to make. The result? Clean code that anyone can understand.</p><ul className="benefits">{benefits.map(b=><li key={b}><Check/><span>{b}</span></li>)}</ul><a className="explore" href="https://laravel.com/docs/">Explore the framework<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5.22 14.78a.75.75 0 0 0 1.06 0l7.22-7.22v5.69a.75.75 0 0 0 1.5 0v-7.5a.75.75 0 0 0-.75-.75h-7.5a.75.75 0 0 0 0 1.5h5.69l-7.22 7.22a.75.75 0 0 0 0 1.06Z"/></svg></a></div></div>
 <div className="showcase"><div className="feature-nav" aria-label="Framework features"><div className="selection" style={pill}/>{features.map((name,i)=><button key={name} ref={e=>buttons.current[i]=e} aria-pressed={feature===name} onClick={()=>choose(name)}>{name}</button>)}</div>
 <div className="editor-frame"><div className="editor"><div role="tablist" aria-label="Code examples" className="file-tabs">{files.map((f,i)=><button key={f.name} role="tab" id={'file-'+i} aria-selected={i===file} aria-controls="code-panel" tabIndex={i===file?0:-1} onClick={()=>setFile(i)} onKeyDown={e=>tabKey(e,i)}><img src="https://assets.21st.dev/42nd/studio/49c807bd7142e891d889981a800580cd395206a44a006bb1c5dfda04eca88601/assets/laravel.svg" alt=""/><span>{f.name}</span></button>)}<div className="tab-fill"/></div><div id="code-panel" role="tabpanel" aria-labelledby={'file-'+file} className="code-panel" key={feature+'-'+file}><pre tabIndex={0}><code dangerouslySetInnerHTML={{__html:files[file].html}}/></pre></div></div></div>
 </div></div></section></main>
}
