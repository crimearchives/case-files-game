export const sorted=a=>[...new Set(a||[])].sort();
export const equal=(a,b)=>JSON.stringify(sorted(a))===JSON.stringify(sorted(b));
export function grade(d,s){const suspects=equal(d.suspects,s.suspects),motive=d.motive===s.motive,evidence=equal(d.evidence,s.required),timeline=JSON.stringify(d.timeline)===JSON.stringify(s.timeline);return {suspects,motive,evidence,timeline,solved:suspects&&motive&&evidence};}
export function propose(f,d){if(f?.locked)return;return {revision:(f?.revision||0)+1,draft:d};}
export function confirm(f,role,revision){if(!f?.draft||f.locked||f.revision!==revision)return;const votes={...(f.votes||{}),[role]:true};return {...f,votes,locked:!!(votes.A&&votes.B)};}
export const normalize=s=>s.trim().toUpperCase().replace(/\s/g,'');
