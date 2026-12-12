import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import '@fontsource-variable/archivo/wght.css';
import '@fontsource-variable/jetbrains-mono/wght.css';
import './globals.css';
const deploymentHost = process.env.VERCEL_ENV === 'production' ? process.env.VERCEL_PROJECT_PRODUCTION_URL : process.env.VERCEL_URL;
const siteURL = process.env.SITE_URL || (deploymentHost ? `https://${deploymentHost}` : undefined);
export const metadata: Metadata = {
 ...(siteURL ? {metadataBase:new URL(siteURL)} : {}),
 title:{default:'Syed Muksid Ali B | Portfolio',template:'%s | Syed Muksid Ali B'},
 description:'Projects by Syed Muksid Ali B: backend systems, machine learning and software prototypes.',
 openGraph:{type:'website',title:'Syed Muksid Ali B | Portfolio',description:'Backend systems, machine learning and software prototypes.'},
};
export default function RootLayout({children}:{children:ReactNode}) {
 return <html lang="en"><body><a className="skip" href="#main">Skip to main content</a>{children}</body></html>;
}
