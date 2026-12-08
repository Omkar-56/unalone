import { createElement, useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, Coffee, Disc3, Footprints, Globe, MapPin, Music2, RotateCw, Sparkle, Utensils } from 'lucide-react';
import { Link } from 'react-router-dom';
import Wordmark from '../components/Wordmark';
import './LandingPage.css';

const plans = [
  { name: 'Coffee break', detail: 'Grab a flat white and share a table.', icon: Coffee },
  { name: 'Park walk', detail: 'Take the scenic route with someone new.', icon: Footprints },
  { name: 'Record digging', detail: 'Flip through the crates at a record shop.', icon: Music2 },
  { name: 'Dinner crew', detail: 'Find company for a bite around the corner.', icon: Utensils },
];


function PlanDisc({ index, onSpin }) {
  const plan = plans[index];
  const Icon = plan.icon;
  return <div className="ua-art">
    <div className="ua-wash" aria-hidden="true" />
    <div className="ua-orbit" aria-hidden="true" />
    <span className="ua-star star-one" aria-hidden="true">✦</span>
    <span className="ua-star star-two" aria-hidden="true">✦</span>
    <button className="ua-spin" onClick={onSpin} aria-label="Spin the disc to preview another meetup">
      <span key={index} className="ua-disc"><span className="ua-disc-face"><i /><i /><b /></span></span>
    </button>
    <span className="ua-sticker" aria-hidden="true">IRL CLUB</span>
    <div className="ua-player">
      <span className="ua-player-icon"><Icon size={22}/></span>
      <span aria-live="polite"><small>PLAN PREVIEW · {String(index+1).padStart(2,'0')}/04</small><strong>{plan.name}</strong></span>
      <button onClick={onSpin} aria-label="Next sample plan"><RotateCw size={19}/></button>
    </div>
  </div>;
}

export default function LandingPage() {
  const [index, setIndex] = useState(0);
  return <div className="ua-landing">
    <header className="ua-header"><div className="ua-wrap ua-nav">
      <Wordmark/><nav aria-label="Landing page"><a href="#features">How it works</a><a href="#screenshots">Plan preview</a></nav>
      <div className="ua-account"><Link to="/login">Sign in</Link><Link className="ua-nav-join" to="/register">Join Unalone <ArrowUpRight size={15}/></Link></div>
    </div></header>
    <main>
      <section className="ua-poster"><div className="ua-wrap ua-hero">
        <div className="ua-copy">
          <h1>GET<br/><em>TOGETHER<span>.</span></em></h1>
          <p>Find people nearby who are up for the same thing. Coffee, a walk, a last-minute plan. Take it offline.</p>
          <div className="ua-actions"><Link className="ua-primary" to="/register">Find my people <ArrowUpRight size={21}/></Link><a href="#features">How it works <ArrowDown size={16}/></a></div>
        </div>
        <PlanDisc index={index} onSpin={() => setIndex(i => (i + 1) % plans.length)}/>
      </div></section>
      <div className="ua-strip" aria-hidden="true">{[0,1,2].map(n=><div key={n}><Globe/> COFFEE RUNS <Sparkle/> PARK HANGS <Disc3/> RECORD DIGS <Sparkle/> DINNER PLANS </div>)}</div>
      <section className="ua-wrap ua-guide" id="features">
        <h2>How it <em>works.</em></h2>
        <ol>{[['Find a plan','Explore the map for meetups near you. Filter by time or activity.'],['Make a move','Request to join a plan, or drop a pin and start your own.'],['Meet in real life','Check the time and meeting spot, then head out and say hi.']].map(([title, detail],i)=><li key={title}><span>0{i+1}</span><div><h3>{title}</h3><p>{detail}</p></div></li>)}</ol>
      </section>
      <section className="ua-preview" id="screenshots"><div className="ua-wrap">
        <h2>Pick a <em>plan.</em></h2><p>Try a sample meetup.</p>
        <div className="ua-options">{plans.map(({name,icon},i)=><button key={name} aria-pressed={index===i} onClick={()=>setIndex(i)}>{createElement(icon, { size: 18 })}{name}</button>)}</div>
        <div className="ua-ticket"><div aria-live="polite"><MapPin size={22}/><h3>{plans[index].name}</h3><p>{plans[index].detail}</p></div><Link className="ua-primary" to="/register">Explore nearby <ArrowRight size={18}/></Link></div>
      </div></section>
    </main>
    <footer className="ua-wrap ua-footer"><Wordmark/><div><a href="mailto:unalone.app@gmail.com">Contact</a><a href="https://omkar-pansare.vercel.app/">Portfolio</a><a href="https://www.linkedin.com/in/omkar-pansare-3b8a91292">LinkedIn</a><a href="https://github.com/Omkar-56/">GitHub</a></div></footer>
  </div>;
}
