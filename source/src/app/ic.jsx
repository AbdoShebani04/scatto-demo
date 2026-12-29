import ICONS from 'virtual:icons';
const miss=new Set();
export const icS=(n,s=22,c='currentColor',w='bold')=>{const b=ICONS[n];if(!b){if(!miss.has(n)){miss.add(n);console.error('no icon',n)}return ''}return `<svg class="ic" viewBox="0 0 256 256" width="${s}" height="${s}" style="color:${c}" fill="currentColor" aria-hidden="true">${b[w=='fill'?1:0]}</svg>`};
export const Ic=({n,s=22,c,f})=>{const b=ICONS[n];if(!b&&!miss.has(n)){miss.add(n);console.error('no icon',n)}return <svg class="ic" viewBox="0 0 256 256" width={s} height={s} style={c?{color:c}:undefined} fill="currentColor" aria-hidden="true" dangerouslySetInnerHTML={{__html:b?b[f?1:0]:''}}/>};
export const H=({h,style,cls})=><div class={cls} style={style} dangerouslySetInnerHTML={{__html:h}}/>;
