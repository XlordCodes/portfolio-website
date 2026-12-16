'use client';
import {useCallback,useEffect,useRef,useState} from 'react';
import {shotUrl} from './shots';
import type {Shot} from './projects';

export function ShotCarousel({shots}:{shots:Shot[]}){
 const track=useRef<HTMLDivElement>(null);
 const [index,setIndex]=useState(0);
 const count=shots.length;
 const go=useCallback((i:number)=>{
  const t=track.current;
  if(!t) return;
  const next=Math.max(0,Math.min(count-1,i));
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  t.scrollTo({left:t.clientWidth*next,behavior:reduce?'auto':'smooth'});
  setIndex(next);
 },[count]);
 useEffect(()=>{
  const t=track.current;
  if(!t) return;
  const sync=()=>{const i=Math.max(0,Math.min(count-1,Math.round(t.scrollLeft/Math.max(1,t.clientWidth))));setIndex(prev=>prev===i?prev:i);};
  t.addEventListener('scroll',sync,{passive:true});
  return ()=>t.removeEventListener('scroll',sync);
 },[count]);
 return <section className="carousel" aria-roledescription="carousel" aria-label="Screenshots">
  <div className="carousel-track" ref={track} tabIndex={0} aria-label="Screenshot frames, use the left and right arrow keys to page" onKeyDown={e=>{if(e.key==='ArrowRight'){e.preventDefault();go(index+1);}else if(e.key==='ArrowLeft'){e.preventDefault();go(index-1);}}}>
  {shots.map((s,i)=><figure className="carousel-slide" key={s.file} aria-roledescription="slide" aria-label={`${i+1} of ${count}`}>
   <img src={shotUrl(`${s.file}-full.webp`)} alt={s.alt} width={s.w} height={s.h} loading={i===0?'eager':'lazy'} decoding="async"/>
  </figure>)}
  </div>
  <div className="carousel-controls">
   <button type="button" className="carousel-arrow" aria-label="Previous screenshot" onClick={()=>go(index-1)} disabled={index===0}>←</button>
   <div className="carousel-dots">{shots.map((s,i)=><button type="button" className="carousel-dot" key={s.file} aria-label={`Screenshot ${i+1} of ${count}`} aria-current={i===index} onClick={()=>go(i)}><span aria-hidden="true"/></button>)}</div>
   <button type="button" className="carousel-arrow" aria-label="Next screenshot" onClick={()=>go(index+1)} disabled={index===count-1}>→</button>
   <p className="mono carousel-count" aria-live="polite">{index+1} / {count}</p>
  </div>
 </section>;
}
