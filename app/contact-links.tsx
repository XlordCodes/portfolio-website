import {profile} from './projects';
export function ContactLinks(){return <div className="contacts"><a href={`mailto:${profile.email}`}>Email <span aria-hidden>↗</span></a><a href={profile.linkedin}>LinkedIn <span aria-hidden>↗</span></a><a href={profile.github}>GitHub <span aria-hidden>↗</span></a></div>;}
