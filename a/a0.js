var e={inflatables:{en:`Inflatables`,es:`Inflables`},bull:{en:`Mechanical bull`,es:`Toro mecánico`},water:{en:`Water slide`,es:`Resbaladilla de agua`},tables:{en:`Tables and chairs`,es:`Mesas y sillas`}},t=[`inflatables`,`bull`,`water`,`tables`];function n(e,t,n=1){return`<g transform="translate(${e} ${t}) scale(${n})">
    <rect x="-7" y="16" width="14" height="58" rx="4" fill="#7a4a2a"/>
    <circle cx="0" cy="4" r="32" fill="#2c7346"/>
    <circle cx="-22" cy="16" r="20" fill="#3b8a55"/>
    <circle cx="22" cy="14" r="20" fill="#245f3a"/>
    <circle cx="-8" cy="-10" r="14" fill="#4c9a64"/>
  </g>`}function r(e,t,n=1){return`<g transform="translate(${e} ${t}) scale(${n})">
    <ellipse cx="128" cy="248" rx="124" ry="16" fill="#1d4a38" opacity=".22"/>
    <rect x="16" y="86" width="36" height="150" rx="16" fill="#c44524"/>
    <rect x="204" y="86" width="36" height="150" rx="16" fill="#c44524"/>
    <circle cx="34" cy="78" r="22" fill="#f2b134"/>
    <circle cx="222" cy="78" r="22" fill="#2a9d8f"/>
    <path d="M40 108 Q128 18 216 108 L216 150 L40 150 Z" fill="#1f7a72"/>
    <path d="M62 108 Q128 46 194 108" fill="#f6d36b"/>
    <rect x="40" y="140" width="176" height="96" rx="10" fill="#f0b429"/>
    <rect x="54" y="154" width="42" height="52" rx="8" fill="#fff6df" opacity=".85"/>
    <rect x="160" y="154" width="42" height="52" rx="8" fill="#fff6df" opacity=".85"/>
    <path d="M104 236 V176 Q128 150 152 176 V236" fill="#1f4d45"/>
    <rect x="8" y="226" width="240" height="22" rx="10" fill="#e4572e"/>
    <circle cx="34" cy="78" r="8" fill="#fff8ee"/>
    <circle cx="222" cy="78" r="8" fill="#fff8ee"/>
  </g>`}function i(e,t,n=1){return`<g transform="translate(${e} ${t}) scale(${n})">
    <ellipse cx="120" cy="236" rx="108" ry="16" fill="#1d4a38" opacity=".22"/>
    <ellipse cx="120" cy="214" rx="104" ry="28" fill="#b56a28"/>
    <ellipse cx="120" cy="206" rx="88" ry="20" fill="#e0a045"/>
    <ellipse cx="120" cy="206" rx="62" ry="12" fill="#f0c36a"/>
    <path d="M62 168 C58 118 92 96 128 104 C168 112 186 142 176 176 C150 196 86 196 62 168 Z" fill="#6d3b24"/>
    <path d="M168 128 C196 112 214 124 206 146 C188 150 176 142 168 128 Z" fill="#5c301c"/>
    <path d="M198 118 C214 96 232 104 226 122" fill="none" stroke="#f7f1e4" stroke-width="7" stroke-linecap="round"/>
    <path d="M176 108 C172 82 196 74 206 92" fill="none" stroke="#f7f1e4" stroke-width="7" stroke-linecap="round"/>
    <circle cx="196" cy="132" r="3.4" fill="#1c140f"/>
    <ellipse cx="206" cy="142" rx="6" ry="4" fill="#3d2116"/>
    <path d="M78 150 C52 142 46 168 62 176" fill="none" stroke="#5c301c" stroke-width="7" stroke-linecap="round"/>
    <rect x="86" y="168" width="16" height="42" rx="7" fill="#4a2818"/>
    <rect x="146" y="170" width="16" height="40" rx="7" fill="#4a2818"/>
    <path d="M108 128 h36 a8 8 0 0 1 0 16 h-36 a8 8 0 0 1 0-16z" fill="#c44524"/>
    <circle cx="126" cy="136" r="4" fill="#f2b134"/>
  </g>`}function a(e,t,n=1){return`<g transform="translate(${e} ${t}) scale(${n})">
    <ellipse cx="140" cy="246" rx="130" ry="16" fill="#1d4a38" opacity=".22"/>
    <rect x="18" y="78" width="54" height="156" rx="12" fill="#1f7a72"/>
    <path d="M30 214 h30 M30 190 h30 M30 166 h30 M30 142 h30 M30 118 h30" stroke="#d7f4f7" stroke-width="5" stroke-linecap="round"/>
    <rect x="14" y="58" width="66" height="28" rx="8" fill="#f2b134"/>
    <path d="M72 78 C120 78 128 120 168 156 C198 184 230 196 258 204 L258 228 L78 228 Z" fill="#2aa7b8"/>
    <path d="M86 92 C126 96 136 132 172 164 C198 186 226 196 250 204 L236 214 C206 206 176 190 150 164 C122 136 112 108 86 104 Z" fill="#d9f6fa"/>
    <path d="M78 214 h186 a16 16 0 0 1 0 28 h-186 a16 16 0 0 1 0-28z" fill="#176874"/>
    <ellipse cx="176" cy="220" rx="62" ry="10" fill="#8fd4e0"/>
    <circle cx="48" cy="70" r="6" fill="#e4572e"/>
  </g>`}function o(e,t){return`<g transform="translate(${e} ${t})">
    <rect x="-9" y="-16" width="18" height="16" rx="4" fill="#f7f1e4" stroke="#8a5a32" stroke-width="2"/>
    <rect x="-11" y="-2" width="22" height="8" rx="3" fill="#efe2cc" stroke="#8a5a32" stroke-width="2"/>
    <path d="M-8 6 v10 M8 6 v10" stroke="#8a5a32" stroke-width="2"/>
  </g>`}function s(e,t,n,r=1){let i=Math.max(1,n),a=``;for(let e=0;e<i;e++){let t=Math.PI*2*e/i-Math.PI/2;a+=o(Math.cos(t)*52,Math.sin(t)*34)}return`<g transform="translate(${e} ${t}) scale(${r})">
    <ellipse cx="0" cy="18" rx="64" ry="16" fill="#1d4a38" opacity=".16"/>
    ${a}
    <ellipse cx="0" cy="2" rx="34" ry="22" fill="#fff8ee" stroke="#e4572e" stroke-width="4"/>
    <ellipse cx="0" cy="2" rx="14" ry="8" fill="#f2b134"/>
    <rect x="-3" y="20" width="6" height="16" fill="#8a5a32"/>
  </g>`}function c(e){let t=Math.max(0,Math.floor(Number(e)||0));if(!t)return{tables:0,chairs:0,shownGuests:0,capped:!1,guests:0,totalTables:0};let n=Math.ceil(t/8),r=Math.min(n,6);return{tables:r,chairs:Math.min(t,r*8),totalTables:n,capped:n>6,guests:t}}function l({picks:e=[],guests:t=0,lang:o=`en`}={}){let l=t=>e.includes(t),u=c(t),d=o===`es`?`Ilustración del día de la fiesta`:`Illustration of the party day`,f=``;if(l(`inflatables`)&&(f+=r(28,150,1.15)),l(`bull`)&&(f+=i(330,168,1.12)),l(`water`)&&(f+=a(680,148,1.12)),l(`tables`)&&u.tables){let e=[[210,500],[400,530],[590,500],[300,575],[500,580],[690,545]],t=u.chairs;for(let n=0;n<u.tables;n++){let r=Math.min(8,t);t-=r,f+=s(e[n][0],e[n][1],r,u.tables>4?.9:1)}}return`<svg class="scene" viewBox="0 0 1000 680" role="img" aria-label="${d}" xmlns="http://www.w3.org/2000/svg">
    <rect width="1000" height="680" fill="#8ecae6"/>
    <circle cx="880" cy="86" r="46" fill="#f6d36b"/>
    <ellipse cx="170" cy="96" rx="78" ry="26" fill="#fff" opacity=".85"/>
    <ellipse cx="226" cy="86" rx="48" ry="22" fill="#fff" opacity=".85"/>
    <path d="M0 250 Q200 188 400 252 T780 236 T1000 262 V680 H0 Z" fill="#74c476"/>
    <path d="M0 360 Q260 318 540 368 T1000 348 V680 H0 Z" fill="#5eae64"/>
    ${n(64,214,1.15)}
    ${n(940,206,1.25)}
    ${function(){let e=`<path d="M30 70 Q500 124 970 70" fill="none" stroke="#fff8ee" stroke-width="3"/>`,t=[`#e4572e`,`#f2b134`,`#1f7a72`,`#fff8ee`,`#c44569`,`#e4572e`];for(let n=0;n<18;n++){let r=n/17,i=42+r*916,a=70+Math.sin(r*Math.PI)*46;e+=`<path d="M${i-11} ${a} L${i+11} ${a} L${i} ${a+24} Z" fill="${t[n%t.length]}"/>`}return e}()}
    <ellipse cx="120" cy="620" rx="36" ry="12" fill="#e7c36a" opacity=".7"/>
    <ellipse cx="900" cy="610" rx="42" ry="14" fill="#e7c36a" opacity=".65"/>
    ${f}
  </svg>`}var u=document.querySelector(`#planner`).dataset.lang,d=document.querySelector(`#scene`),f=document.querySelector(`#guests`),p=document.querySelector(`#date`),m=document.querySelector(`#town`),h=document.querySelector(`#message`),g=document.querySelector(`#status`),_=u,v=new Set([`inflatables`,`tables`]),y=()=>{let e=new Date;return e.getFullYear()+`-`+String(e.getMonth()+1).padStart(2,`0`)+`-`+String(e.getDate()).padStart(2,`0`)};p.min=y();var b=e=>String(e||``).replace(/<[^>]*>/g,``).replace(/[<>]/g,``).replace(/\s+/g,` `).trim().slice(0,40);function x(e,t){let[n,r,i]=e.split(`-`).map(Number);return!n||!r||!i?``:new Date(n,r-1,i).toLocaleDateString(t===`es`?`es-US`:`en-US`,{month:`long`,day:`numeric`,year:`numeric`})}function S(){g.textContent=``;let n=u===`es`,r=function(){let e=f.value.trim();if(!e)return{ok:!1,n:0,reason:`empty`};if(!/^\d+$/.test(e))return{ok:!1,n:0,reason:`bad`};let t=Number(e);return t<1||t>300?{ok:!1,n:t,reason:`range`}:{ok:!0,n:t}}();document.querySelector(`#guest-err`).textContent=r.ok||r.reason===`empty`?``:n?`Escribe un número de invitados entre 1 y 300.`:`Enter a guest count from 1 to 300.`,document.querySelector(`#pick-err`).textContent=v.size?``:n?`Elige al menos una opción.`:`Choose at least one rental.`;let i=b(m.value);m.value&&i!==m.value.trim()&&(m.value=i);let a=p.value&&p.value>=y();document.querySelector(`#date-err`).textContent=p.value&&!a?n?`Elige hoy o una fecha posterior.`:`Choose today or a later date.`:``;let o=r.ok?r.n:0;d.innerHTML=l({picks:[...v],guests:v.has(`tables`)?o:0,lang:u});let s=document.querySelector(`#summary`);s.innerHTML=``;let S=[];if(S.push(v.size?t.filter(e=>v.has(e)).map(t=>e[t][u]).join(` · `):n?`Nada elegido`:`Nothing chosen`),r.ok&&S.push(n?r.n+` invitados`:r.n+` guests`),v.has(`tables`)&&r.ok){let e=c(r.n);S.push(n?`Mesas dibujadas según los invitados`:`Tables drawn to match the guests`),e.capped&&S.push(n?`El dibujo muestra solo una parte`:`The drawing shows only part of the seating`)}if(a&&S.push(x(p.value,u)),i&&S.push(i),S.forEach(e=>{let t=document.createElement(`span`);t.textContent=e,s.appendChild(t)}),document.querySelector(`#form-err`).textContent=``,!v.size||!r.ok||!a||!i){h.value=``;return}let C=function(n){let r=t.filter(e=>v.has(e)).map(t=>e[t][n].toLowerCase());if(!r.length)return``;if(r.length===1)return r[0];let i=n===`es`?` y `:` and `;return r.slice(0,-1).join(`, `)+i+r[r.length-1]}(_),w=x(p.value,_);h.value=_===`es`?`Hola, J&L Inflatables. Quiero preguntar por `+C+` para una fiesta de `+r.n+` invitados el `+w+` en `+i+`. ¿Tienen disponibilidad?`:`Hi J&L Inflatables! I would like to ask about `+C+` for a party of `+r.n+` guests on `+w+` in `+i+`. Is that date available?`}document.querySelectorAll(`[data-pick]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.pick;v.has(t)?v.delete(t):v.add(t),e.setAttribute(`aria-pressed`,String(v.has(t))),e.querySelector(`.tick`).textContent=v.has(t)?`✓`:``,S()})}),document.querySelectorAll(`[data-msg]`).forEach(e=>{e.addEventListener(`click`,()=>{_=e.dataset.msg,document.querySelectorAll(`[data-msg]`).forEach(t=>t.setAttribute(`aria-pressed`,String(t===e))),S()})}),[f,p,m].forEach(e=>{e.addEventListener(`input`,()=>S()),e.addEventListener(`change`,()=>S())}),document.querySelector(`#copy`).addEventListener(`click`,async()=>{let e=u===`es`;if(!h.value)document.querySelector(`#form-err`).textContent=e?`Completa lo que quieres rentar, los invitados, la fecha y el pueblo.`:`Add what you want to rent, the guest count, the date and the town.`,g.textContent=e?`Faltan datos antes de copiar.`:`Add the missing details before copying.`;else try{await navigator.clipboard.writeText(h.value),g.textContent=e?`Copiado.`:`Copied.`}catch{h.focus(),h.select(),g.textContent=e?`Selecciona el mensaje y cópialo.`:`Select the message and copy it.`}}),S();