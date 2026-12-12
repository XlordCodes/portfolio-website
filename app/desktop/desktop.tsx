'use client';
import {useEffect,useRef,useState,type PointerEvent as ReactPointer} from 'react';
import {projects,profile} from '../projects';
import Link from 'next/link';
import {ContactLinks} from '../contact-links';
const entries=[...projects.map(p=>({id:p.slug,label:p.title,kind:'folder'})),{id:'readme',label:'README.txt',kind:'file'},{id:'contact',label:'contact.txt',kind:'file'}];
type WindowState={id:string;x:number;y:number;max:boolean};
export default function Desktop(){
 const [windows,setWindows]=useState<WindowState[]>([]),[selected,setSelected]=useState<string|null>(null);
 const [notice,setNotice]=useState('');
 const surface=useRef<HTMLDivElement>(null),opener=useRef(new Map<string,HTMLElement>()),titles=useRef(new Map<string,HTMLElement>());
 const drag=useRef<{id:string;dx:number;dy:number;pointer:number}|null>(null);
 const attempts=useRef(0),moveFocus=useRef<string|null>(null);
 const active=windows.at(-1)?.id;
 useEffect(()=>{if(active&&moveFocus.current===active){titles.current.get(active)?.focus();moveFocus.current=null;}},[active,windows]);
 function open(id:string,target:HTMLElement){opener.current.set(id,target); moveFocus.current=id;setWindows(ws=>{const saved=ws.find(w=>w.id===id);const offset=20*(ws.length%4);return [...ws.filter(w=>w.id!==id),saved??{id,x:Math.min(240,Math.max(12,(surface.current?.clientWidth??600)-530))+offset,y:46+offset,max:false}];});}
 function close(id:string){setWindows(ws=>ws.filter(w=>w.id!==id));requestAnimationFrame(()=>opener.current.get(id)?.focus());}
 function bringForward(id:string){setWindows(ws=>{const w=ws.find(item=>item.id===id);return !w||ws.at(-1)?.id===id?ws:[...ws.filter(item=>item.id!==id),w];});}
 function onDragStart(e:ReactPointer,w:WindowState){if(e.button!==0||w.max||(e.target as HTMLElement).closest('button'))return;const box=surface.current?.getBoundingClientRect();if(!box)return;drag.current={id:w.id,dx:e.clientX-box.left-w.x,dy:e.clientY-box.top-w.y,pointer:e.pointerId};e.currentTarget.setPointerCapture(e.pointerId);}
 function onDragMove(e:ReactPointer){const d=drag.current,box=surface.current?.getBoundingClientRect();if(!d||!box||d.pointer!==e.pointerId)return;const width=(e.currentTarget.parentElement?.clientWidth??0),height=(e.currentTarget.parentElement?.clientHeight??0);const x=Math.max(0,Math.min(box.width-width,e.clientX-box.left-d.dx)),y=Math.max(40,Math.min(box.height-height-36,e.clientY-box.top-d.dy));setWindows(ws=>ws.map(w=>w.id===d.id?{...w,x,y}:w));}
 function onDragEnd(e:ReactPointer){if(drag.current?.pointer===e.pointerId)drag.current=null;}
 function rebuke(){if(attempts.current>=2)return;setNotice(attempts.current++===0?'That is the only copy. I would rather you did not.':'Still no.');}
 return <main className="desk-page"><div className="desk-laptop"><div className="desk-screen" ref={surface} onKeyDown={e=>{if(e.key==='Escape'&&active){e.preventDefault();close(active);}}}>
 <header className="desk-bar"><span>{profile.name}</span><Link href="/classic">Classic view ↗</Link></header>
 <div className="desk-icons" aria-label="Desktop files">{entries.map((item,i)=><button className="desk-icon" data-selected={selected===item.id} key={item.id} onClick={e=>{setSelected(item.id);if(e.detail===0||matchMedia('(pointer: coarse)').matches)open(item.id,e.currentTarget);}} onDoubleClick={e=>open(item.id,e.currentTarget)} onKeyDown={e=>{if(e.key==='Delete'&&item.kind==='folder'){e.preventDefault();rebuke();}const step:Record<string,number>={ArrowRight:1,ArrowDown:2,ArrowLeft:-1,ArrowUp:-2};if(e.key in step){e.preventDefault();const j=i+step[e.key];(e.currentTarget.parentElement?.children[j] as HTMLElement|undefined)?.focus();}}}><svg width="36" height="32" viewBox="0 0 36 32" fill="none" aria-hidden="true">{item.kind==='folder'?<path d="M2 6h12l4 4h16v18H2V6Z" fill="currentColor"/>:<><path d="M9 2h12l6 7v21H9V2Z" stroke="currentColor" strokeWidth="2"/><path d="M14 15h8m-8 5h8" stroke="currentColor" strokeWidth="2"/></>}</svg><span>{item.label}</span></button>)}</div>
 {windows.map((w,i)=>{const p=projects.find(p=>p.slug===w.id),item=entries.find(entry=>entry.id===w.id)!;return <section key={w.id} aria-labelledby={`window-${w.id}`} role="dialog" className={`desk-window${w.max?' is-max':''}`} style={{left:w.x,top:w.y,zIndex:i+2}} onPointerDown={()=>bringForward(w.id)} onFocus={()=>bringForward(w.id)}>
 <div className="desk-titlebar" onPointerDown={e=>onDragStart(e,w)} onPointerMove={onDragMove} onPointerUp={onDragEnd} onPointerCancel={onDragEnd}><h2 id={`window-${w.id}`} ref={node=>{if(node)titles.current.set(w.id,node);else titles.current.delete(w.id);}} tabIndex={-1}>{item.label}</h2><div className="desk-controls"><button type="button" aria-label={w.max?'Restore window':'Maximise window'} onClick={()=>setWindows(ws=>ws.map(x=>x.id===w.id?{...x,max:!x.max}:x))}>□</button><button type="button" aria-label="Close window" onClick={()=>close(w.id)}>×</button></div></div>
 <div className="desk-content">{p?<><p className="kicker">{p.kind} / {p.status}</p><p className="desk-lead">{p.summary}</p><p>{p.detail}</p>{'note' in p&&<p>{p.note}</p>}<p className="mono">{p.stack}</p><div className="contacts"><Link href={`/projects/${p.slug}`}>Open classic page ↗</Link><a href={`https://github.com/XlordCodes/${p.repo}`}>View source ↗</a></div></>:w.id==='contact'?<ContactLinks/>:<><p className="desk-lead">Welcome to my project files.</p><p>Double-click a folder or focus it and press Enter. You can drag the window by its title bar. Escape closes the active window.</p><Link href="/classic">Browse in classic view ↗</Link></>}</div></section>;})}
 <div className="desk-notice" aria-live="polite">{notice&&<><span>{notice}</span><button onClick={()=>setNotice('')} aria-label="Dismiss message">×</button></>}</div>
 <footer className="desk-status">{windows.length?`${windows.length} open`:'Double-click a folder to open it'}<span>Chennai, India</span></footer></div></div><div className="desk-base" aria-hidden="true"/></main>;
}
