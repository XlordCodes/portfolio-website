import type { Metadata } from 'next';
import { ClassicView } from '../classic-view';
import Desktop from './desktop';
import './desktop.css';
export const metadata:Metadata={title:'Desktop view'};
export default function Page(){return <div id="main"><div className="desktop-fallback"><ClassicView mainId="classic-content"/></div><div className="desktop-only"><Desktop/></div><noscript><style>{'.desktop-only{display:none!important}.desktop-fallback{display:block!important}'}</style></noscript></div>;}
