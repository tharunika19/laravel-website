import { useState } from 'react';
import groups from './links.json';

const fields = [
  {key:'firstname',label:'First name',auto:'given-name'},
  {key:'lastname',label:'Last name',auto:'family-name'},
  {key:'email',label:'Email address',auto:'email',type:'email'},
];
function validate(key,value) {
  if (!value.trim()) return key === 'email' ? 'Email is required' : `${key === 'firstname' ? 'First' : 'Last'} name is required`;
  if (key === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Please enter a valid email address';
  return '';
}
function Newsletter(){
  const [values,setValues]=useState({firstname:'',lastname:'',email:''});
  const [submitted,setSubmitted]=useState(false);
  function field(f){
    const error=submitted ? validate(f.key,values[f.key]) : '';
    return <div className="field" key={f.key}>
      <label className="sr-only" htmlFor={f.key}>{f.label}</label>
      <input id={f.key} name={f.key} placeholder={f.label} type={f.type || 'text'} autoComplete={f.auto} inputMode={f.type === 'email' ? 'email':undefined} value={values[f.key]} aria-invalid={!!error} aria-describedby={error ? `${f.key}-error`:undefined} onChange={e=>setValues(v=>({...v,[f.key]:e.target.value}))}/>
      {error && <p id={`${f.key}-error`} className="error">{error}</p>}
    </div>;
  }
  return <form noValidate onSubmit={e=>{e.preventDefault();setSubmitted(true)}}>
    <div className="names">{fields.slice(0,2).map(field)}</div>
    {field(fields[2])}
    <div className="verification-space">{submitted && <p className="error" role="status">Please complete the verification.</p>}</div>
    <button type="submit">Stay updated</button>
    <p className="terms">By submitting this form, you agree to our <a href="https://laravel.com/legal" target="_blank" rel="noreferrer">terms</a>. You can opt-out anytime.</p>
  </form>;
}
export default function App(){return <footer className="footer-section">
  <div className="footer-container"><div className="footer-content">
    <div className="newsletter">
      <div className="brand"><img src="https://assets.21st.dev/42nd/studio/fac57a2e748461aea24dd438557cc4e7b54b058fb82379616ff2557d05fb4478/assets/laravel.svg" alt="Laravel" width="42" height="42"/></div>
      <p className="intro">Laravel is the most productive way to&nbsp;build, deploy, and monitor software.</p>
      <Newsletter/>
      <ul className="socials">
        <li><a href="https://github.com/laravel" target="_blank" rel="noreferrer" title="Laravel on GitHub"><span className="social-icon github"/></a></li>
        <li><a href="https://x.com/laravel" target="_blank" rel="noreferrer" title="Laravel on X"><span className="social-icon x"/></a></li>
        <li><a href="https://www.youtube.com/@LaravelPHP" target="_blank" rel="noreferrer" title="Laravel on YouTube"><span className="social-icon youtube"/></a></li>
      </ul>
      <ul className="legal"><li>© 2026 Laravel</li><li><a href="https://laravel.com/legal">Legal</a></li><li><a href="https://status.laravel.com/">Status</a></li></ul>
    </div>
    <nav className="link-groups" aria-label="Footer">{groups.map(g=><div className="link-group" key={g.name}><h2>{g.name}</h2><ul>{g.items.map(link=><li key={link.text}><a href={link.href}>{link.text}</a></li>)}</ul></div>)}</nav>
  </div></div>
</footer>}
