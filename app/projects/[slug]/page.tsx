import Link from 'next/link';
import { notFound } from 'next/navigation';
import { projects } from '../../projects';
import { shotUrl } from '../../shots';
import { ShotCarousel } from '../../shot-carousel';
type Params = {params:Promise<{slug:string}>};
export function generateStaticParams(){return projects.map(({slug})=>({slug}));}
const getProject = (slug:string)=> projects.find(p=>p.slug===slug);
export async function generateMetadata({params}:Params){const p=getProject((await params).slug); return p ? {title:p.title,description:p.summary} : {};}
export default async function Project({params}:Params){
 const p=getProject((await params).slug); if(!p) notFound();
 return <main id="main" className="frame case"><header className="topline mono"><Link href="/classic">← Project index</Link><span>{String(projects.indexOf(p)+1).padStart(2,'0')} / {String(projects.length).padStart(2,'0')}</span></header>
 <div className="intro case-intro"><div><p className="kicker">{p.kind}</p><h1>{p.title}</h1><p className="role">{p.summary}</p></div></div>
 <dl className={'metric' in p ? "case-facts" : "case-facts no-metric"}><div><dt>Status</dt><dd>{p.status}</dd></div><div><dt>Stack</dt><dd>{p.stack}</dd></div>{'metric' in p && <div><dt>At a glance</dt><dd>{p.metric}</dd></div>}</dl>
 {p.shots.length > 1 && <ShotCarousel shots={p.shots}/>}
 {p.shots.length === 1 && <section className="case-shots" aria-label="Screenshots">{p.shots.map(s=><figure key={s.file}><img src={shotUrl(`${s.file}-full.webp`)} alt={s.alt} width={s.w} height={s.h} loading="lazy" decoding="async"/></figure>)}</section>}
 <section className="case-section"><h2>What it does</h2><p>{p.detail}</p></section>
 {'note' in p && <section className="case-section"><h2>Project notes</h2><p>{p.note}</p></section>}
 <div className="footer"><Link href="/classic">← All projects</Link><div className="contacts">{'live' in p && <a href={p.live}>Open the app <span aria-hidden>↗</span></a>}{'repo' in p ? <a href={`https://github.com/XlordCodes/${p.repo}`}>View source <span aria-hidden>↗</span></a> : <span className="mono">Source not public</span>}</div></div></main>;
}
