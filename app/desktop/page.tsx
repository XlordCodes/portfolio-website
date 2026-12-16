import type { Metadata } from 'next';
import { DesktopShell } from './shell';
export const metadata:Metadata={title:'Desktop view'};
export default function Page(){return <DesktopShell/>;}
