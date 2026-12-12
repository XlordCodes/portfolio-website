import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import '@fontsource-variable/archivo/wght.css';
import '@fontsource-variable/jetbrains-mono/wght.css';
import './globals.css';
const siteOrigin = new URL(process.env.SITE_ORIGIN ?? 'https://xlordcodes.github.io').origin;
export const metadata: Metadata = {
 metadataBase: new URL(siteOrigin),
 title:{default:'Syed Muksid Ali B | Portfolio',template:'%s | Syed Muksid Ali B'},
 description:'Projects by Syed Muksid Ali B: backend systems, machine learning and software prototypes.',
 openGraph:{type:'website',title:'Syed Muksid Ali B | Portfolio',description:'Backend systems, machine learning and software prototypes.'},
};
export default function RootLayout({children}:{children:ReactNode}) {
 return <html lang="en"><head><meta httpEquiv="Content-Security-Policy" content="base-uri 'none'; object-src 'none'; form-action 'none'" /><meta name="referrer" content="strict-origin-when-cross-origin" /></head><body><a className="skip" href="#main">Skip to main content</a>{children}</body></html>;
}
