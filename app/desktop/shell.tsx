import { ClassicView } from '../classic-view';
import Desktop from './desktop';
import './desktop.css';

export function DesktopShell(){return <div id="main"><div className="desktop-fallback"><ClassicView mainId="classic-content"/></div><div className="desktop-only"><Desktop/></div><noscript><style>{'.desktop-only{display:none!important}.desktop-fallback{display:block!important}'}</style></noscript></div>;}
