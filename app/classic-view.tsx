import Link from 'next/link';
import {resumeUrl,sdeResumeUrl} from './resume';
import {ContactLinks} from './contact-links';
import { profile, projects } from './projects';
import { shotUrl } from './shots';
import { about, stack } from './about';
export function ClassicView({desktopLink=false,mainId="main"}:{desktopLink?:boolean,mainId?:string}){return <main id={mainId} className="frame">
 <header className="topline mono"><span>SM / Portfolio</span>{desktopLink ? <Link href="/">Desktop view ↗</Link> : <span>Classic view</span>}</header>
 <div className="intro"><div><h1>{profile.name}</h1><p className="role">Final-year B.Tech student in AI &amp; Data Science. I build backend systems and applied machine learning projects.</p></div><div><ContactLinks/><div className="contacts"><a href={resumeUrl} download>Resume <span aria-hidden>↓</span></a></div></div></div>
 <section aria-labelledby="about"><div className="section-head"><h2 id="about">About</h2><span className="mono">Profile</span></div>
 <div className="about"><div className="about-copy">{about.map(p=><p key={p.slice(0,24)}>{p}</p>)}</div><dl className="about-facts"><div><dt>Location</dt><dd>Chennai, India</dd></div><div><dt>Studying</dt><dd>B.Tech, AI and Data Science</dd></div><div><dt>Email</dt><dd><a href={`mailto:${profile.email}`}>{profile.email}</a></dd></div></dl></div></section>
 <section aria-labelledby="stack"><div className="section-head"><h2 id="stack">Stack</h2><span className="mono">{String(stack.length).padStart(2,'0')} groups</span></div>
 <dl className="stack">{stack.map(s=><div key={s.label}><dt>{s.label}</dt><dd>{s.items}</dd></div>)}</dl></section>
 <section aria-labelledby="work"><div className="section-head"><h2 id="work">Projects</h2><span className="mono">{String(projects.length).padStart(2,'0')} entries</span></div><ol className="ledger">
 {projects.map((p,i)=><li key={p.slug}><Link className="project-link" href={`/projects/${p.slug}`}><span className="index mono" aria-hidden>{String(i+1).padStart(2,'0')}</span>{p.shots.length ? <img className="project-thumb" src={shotUrl(`${p.shots[0].file}-card.webp`)} alt={p.shots[0].alt} width={480} height={300} loading="lazy" decoding="async"/> : <span className="project-thumb-gap" aria-hidden="true"/>}<span className="project-copy"><strong>{p.title}</strong><span>{p.summary}</span></span><span className="project-fact mono">{'metric' in p ? p.metric : null}</span><span className="project-arrow" aria-hidden>↗</span></Link></li>)}
 </ol></section>
 <section aria-labelledby="contact"><div className="section-head"><h2 id="contact">Contact</h2><span className="mono">Direct</span></div>
 <div className="contact"><ContactLinks/><div className="contacts"><a href={resumeUrl} download>Resume, data science <span aria-hidden>↓</span></a><a href={sdeResumeUrl} download>Resume, software <span aria-hidden>↓</span></a></div></div></section>
 <footer className="footer"><span className="mono">End of index</span><a href={`mailto:${profile.email}`}>Get in touch <span aria-hidden>↗</span></a></footer>
 </main>;}
