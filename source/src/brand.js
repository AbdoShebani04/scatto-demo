// The official shapes, exactly as the designer drew them. Only the fill changes.
import L from './logo.json';
export const NAVY='#243C7E',BLUE='#056CAD',INK='#101D42',NIGHT='#0A1230',SKY='#6EC1FF',WHITE='#fff';
const st=`<stop offset="0" stop-color="#243c7e"/><stop offset="1" stop-color="#076bac"/>`;
const lg=(id,a,b)=>`<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${a}" y1="0" x2="${b}" y2="0">${st}</linearGradient>`;
export const DEFS=`<linearGradient id="sg" x1="0" y1="0" x2="1" y2="0">${st}</linearGradient><linearGradient id="sgd" x1="0" y1="0" x2="1" y2=".35">${st}</linearGradient>${lg('sm0',167.76,806.8)}${lg('sm1',92.7,438.56)}${lg('sm2',35.09,674.04)}${lg('sw0',0,762.22)}${lg('sw1',66.16,239.15)}${lg('ss0',0,746.32)}`;
export const defsSvg=`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${DEFS}</defs></svg>`;
const r=v=>+v.toFixed(1);
/** the S mark. c: a colour, or 'g' for the official gradient */
export const markG=(c='g')=>L.mark.map((d,i)=>`<path class="m${i}" d="${d}" fill="${c=='g'?`url(#sm${i})`:c}"/>`).join('');
export const mark=(h,c='g',cls='')=>`<svg class="mk ${cls}" viewBox="35 184 772 474" width="${r(h*772/474)}" height="${r(h)}" aria-hidden="true">${markG(c)}</svg>`;
/** the mark placed inside another drawing: left top corner and height */
export const markAt=(x,y,h,c='g',o=1)=>`<g transform="translate(${x} ${y}) scale(${h/474}) translate(-35 -184)" opacity="${o}">${markG(c)}</g>`;
export const word=(h,c='g',c2=c,cls='')=>`<svg class="wd ${cls}" viewBox="0 0 762.22 433.84" width="${r(h*762.22/433.84)}" height="${r(h)}" role="img" aria-label="سكاتّو"><path class="w0" d="${L.word[0]}" fill="${c=='g'?'url(#sw0)':c}"/><path class="w1" d="${L.word[1]}" fill="${c2=='g'?'url(#sw1)':c2}"/></svg>`;
// the line that runs through the middle of the shadda: a pen that uncovers the official shape
const PEN='M62 150C78 262 120 354 176 354C250 354 250 184 302 184C356 184 326 352 442 352C560 352 664 150 712 -30';
export const shadda=(h,c='g',cls='')=>{const id='sp'+Math.round(h);return `<svg class="sh ${cls}" viewBox="0 0 746.32 417.9" width="${r(h*746.32/417.9)}" height="${r(h)}" aria-hidden="true"><mask id="${id}" maskUnits="userSpaceOnUse" x="-40" y="-60" width="830" height="530"><path class="pen" d="${PEN}" fill="none" stroke="#fff" stroke-width="210" pathLength="100"/></mask><path d="${L.sh}" fill="${c=='g'?'url(#ss0)':c}" mask="url(#${id})"/></svg>`};
export const shAt=(x,y,h,c='g',o=1,rot=0)=>`<g transform="translate(${x} ${y}) rotate(${rot}) scale(${h/417.9})" opacity="${o}"><path d="${L.sh}" fill="${c=='g'?'url(#ss0)':c}"/></g>`;
/** app icon: white mark on the gradient */
export const icon=(s,k=0)=>`<svg viewBox="0 0 120 120" width="${s}" height="${s}" style="display:block"><rect width="120" height="120" rx="${k?0:27}" fill="${k==2?'#fff':'url(#sgd)'}"/>${markAt(k==2?17:19,k==2?33.6:34.6,k==2?52.8:50.8,k==2?'g':'#fff')}</svg>`;
/** the cut of the mark as a pattern: long bars that run the way it runs */
export const bars=(w,h,c='#fff',o=.08)=>`<svg class="brs" viewBox="0 0 390 300" preserveAspectRatio="xMidYMid slice" style="position:absolute;inset:0;width:100%;height:100%" aria-hidden="true"><g fill="${c}" opacity="${o}"><path d="M150 28H470L424 82H122Q130 28 150 28Z"/><path d="M-60 104H300Q322 104 318 134L292 158H-30Q-50 140 -60 104Z"/><path d="M60 180H260L214 226H88Z"/><path d="M-40 246H190L150 292H-10Z"/></g></svg>`;
