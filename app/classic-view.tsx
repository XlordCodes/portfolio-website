import Link from 'next/link';
import { profile, projects } from './projects';
export function ContactLinks(){return <div className="contacts"><a href={`mailto:${profile.email}`}>Email <span aria-hidden>↗</span></a><a href={profile.linkedin}>LinkedIn <span aria-hidden>↗</span></a><a href={profile.github}>GitHub <span aria-hidden>↗</span></a></div>;}
export function ClassicView(){return <main id="main" className="frame">
 <header className="topline mono"><span>SM / Portfolio</span><span>Classic view</span></header>
 <div className="intro"><div><p className="kicker">Chennai, India</p><h1>{profile.name}</h1><p className="role">Final-year B.Tech student in AI &amp; Data Science. I build backend systems and applied machine learning projects.</p></div><ContactLinks/></div>
 <section aria-labelledby="work"><div className="section-head"><h2 id="work">Projects</h2><span className="mono">{String(projects.length).padStart(2,'0')} entries</span></div><ol className="ledger">
 {projects.map((p,i)=><li key={p.slug}><Link className="project-link" href={`/projects/${p.slug}`}><span className="index mono" aria-hidden>{String(i+1).padStart(2,'0')}</span><span className="project-copy"><strong>{p.title}</strong><span>{p.summary}</span></span><span className="project-fact mono">{'metric' in p ? p.metric : null}</span><span className="project-arrow" aria-hidden>↗</span></Link></li>)}
 </ol></section>
 <footer className="footer"><span className="mono">End of index</span><a href={`mailto:${profile.email}`}>Get in touch <span aria-hidden>↗</span></a></footer>
 </main>;}
