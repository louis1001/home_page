import{f as g,a as b}from"../chunks/CTTEwkP7.js";import{c as f,s as w,r as h,Z as q,t as S,p as T,a as R,y as x,aQ as C,u as E,af as N,a7 as O}from"../chunks/DbyPJAwz.js";import{s as B}from"../chunks/nh1mg5vw.js";import{h as W}from"../chunks/DcefbIhY.js";import{s as A}from"../chunks/DaANC7eX.js";import{i as D}from"../chunks/8lkXdrje.js";import{d as J}from"../chunks/Cb4VAcvR.js";import{p as G,b as Q}from"../chunks/V5X1PHBL.js";import{s as U}from"../chunks/t5Z3Jut0.js";import{p as V}from"../chunks/D2rRdsqD.js";import{o as X}from"../chunks/Siw6U0SO.js";const Y=!0,Z="always",ye=Object.freeze(Object.defineProperty({__proto__:null,prerender:Y,trailingSlash:Z},Symbol.toStringTag,{value:"Module"}));var K=g('<button type="button" class="seed-btn svelte-1ejcm4f" title="Generate a new background sketch"> </button>'),ee=g('<footer class="site-footer svelte-1ejcm4f"><div class="footer-inner svelte-1ejcm4f"><div class="footer-left svelte-1ejcm4f"><small>&copy; 2021-2026 Luis Gonz&aacute;lez</small> <!></div> <nav class="footer-nav svelte-1ejcm4f" aria-label="Footer"><a href="https://sofuer.artesanal.dev" class="svelte-1ejcm4f">Sofuer Artesanal</a> <a href="/demo" class="svelte-1ejcm4f">Demos</a> <a href="/interests" class="svelte-1ejcm4f">Interests</a></nav></div></footer>');function te(u,i){let l=G(i,"seed",3,4821);var o=ee(),s=f(o),c=f(s),v=w(f(c),2);{var a=e=>{var r=K();r.__click=function(...n){var d;(d=i.onRedraw)==null||d.apply(this,n)};var m=f(r);h(r),S(()=>A(m,`Seed #${l()??""} · Redraw`)),b(e,r)};D(v,e=>{i.onRedraw&&e(a)})}h(c),q(2),h(s),h(o),b(u,o)}J(["click"]);var ae=g('<header class="site-header svelte-1hbztu5"><div class="header-inner svelte-1hbztu5"><a id="my-name" href="/" class="svelte-1hbztu5">louis1001</a> <nav aria-label="Primary" class="svelte-1hbztu5"><ul class="svelte-1hbztu5"><li><a href="https://sofuer.artesanal.dev" class="svelte-1hbztu5">Services</a></li> <li><a href="/cv" class="svelte-1hbztu5">CV</a></li> <li><a href="https://github.com/louis1001" class="svelte-1hbztu5">GitHub</a></li></ul></nav></div></header>');function oe(u,i){T(i,!0);const l=C(()=>V.url.pathname==="/");var o=ae(),s=f(o),c=f(s);q(2),h(s),h(o),S(()=>U(c,"aria-current",x(l)?"page":void 0)),b(u,o),R()}var re=g('<canvas class="gen-bg svelte-udj6ig" aria-hidden="true"></canvas>');function ne(u,i){T(i,!0);let l=G(i,"seed",3,4821),o;function s(a){return()=>{a|=0,a=a+1831565813|0;let e=Math.imul(a^a>>>15,1|a);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function c(a){if(!o)return;const e=Math.min(window.devicePixelRatio||1,2),r=window.innerWidth,m=window.innerHeight;o.width=Math.floor(r*e),o.height=Math.floor(m*e),o.style.width=`${r}px`,o.style.height=`${m}px`;const n=o.getContext("2d");if(!n)return;n.setTransform(e,0,0,e,0,0),n.clearRect(0,0,r,m);const d=s(a),L=r>760?r*.78:r*.85,F=m*.56,P=Math.max(46,Math.min(r,m)*.12),p=[],k=5;for(let t=0;t<k;t++){const y=Math.PI*2*t/k+(d()-.5)*.55;p.push({x:L,y:F,angle:y,len:P*(.8+d()*.45),depth:0})}n.lineCap="round";let _=0;const H=r>760?220:120;for(;p.length>0&&_<H;){const t=p.shift(),y=t.x+Math.cos(t.angle)*t.len,z=t.y+Math.sin(t.angle)*t.len,M=Math.max(.035,.16-t.depth*.024);if(n.strokeStyle=t.depth%2===0?`rgba(224, 142, 85, ${M.toFixed(3)})`:`rgba(245, 242, 236, ${(M*.65).toFixed(3)})`,n.lineWidth=Math.max(.7,1.8-t.depth*.25),n.beginPath(),n.moveTo(t.x,t.y),n.lineTo(y,z),n.stroke(),_++,t.depth<5&&t.len>14){const I=d()>.35?2:3;for(let j=0;j<I;j++){const $=(d()-.5)*.95;p.push({x:y,y:z,angle:t.angle+$,len:t.len*(.68+d()*.22),depth:t.depth+1})}}}}E(()=>{c(l())}),X(()=>{let a;const e=()=>{clearTimeout(a),a=setTimeout(()=>c(l()),180)};return window.addEventListener("resize",e,{passive:!0}),()=>{clearTimeout(a),window.removeEventListener("resize",e)}});var v=re();Q(v,a=>o=a,()=>o),b(u,v),R()}var se=g(`<style lang="sass">/* http://meyerweb.com/eric/tools/css/reset/
   v2.0 | 20110126
   License: none (public domain)
*/
html,
body,
div,
span,
applet,
object,
iframe,
h1,
h2,
h3,
h4,
h5,
h6,
p,
blockquote,
pre,
a,
abbr,
acronym,
address,
big,
cite,
code,
del,
dfn,
em,
img,
ins,
kbd,
q,
s,
samp,
small,
strike,
strong,
sub,
sup,
tt,
var,
b,
u,
i,
center,
dl,
dt,
dd,
ol,
ul,
li,
fieldset,
form,
label,
legend,
table,
caption,
tbody,
tfoot,
thead,
tr,
th,
td,
article,
aside,
canvas,
details,
embed,
figure,
figcaption,
footer,
header,
hgroup,
menu,
nav,
output,
ruby,
section,
summary,
time,
mark,
audio,
video {
  margin: 0;
  padding: 0;
  border: 0;
  font-size: 100%;
  font: inherit;
  vertical-align: baseline;
}
/* HTML5 display-role reset for older browsers */
article,
aside,
details,
figcaption,
figure,
footer,
header,
hgroup,
menu,
nav,
section {
  display: block;
}
body {
  line-height: 1;
}
ol,
ul {
  list-style: none;
}
blockquote,
q {
  quotes: none;
}
blockquote:before,
blockquote:after,
q:before,
q:after {
  content: "";
  content: none;
}
table {
  border-collapse: collapse;
  border-spacing: 0;
}
html {
  --background-col: #141312;
  --surface-col: #1d1b19;
  --border-col: rgba(245, 242, 236, 0.14);
  --main-col: #e08e55;
  --ink-col: #f5f2ec;
  --sub-heading-col: #c7c1b8;
  --sec-heading-col: #f0b67f;
  --sec-heading-darker-col: #7c2d2d;
  --h4-col: #a8a29e;
  --link-col: #f0b67f;
  --padding-sm: 8pt;
  --padding-md: 12pt;
  --padding-lg: 16pt;
  --regular-radius: 8pt;
  --nav-bar-height: 60px;
  --glass-bg-col: rgba(29, 27, 25, 0.85);
  --glass-border-col: rgba(245, 242, 236, 0.14);
  --glass-blur-filter: blur(8px);
  --glass-box-shadow: 0 8px 24px rgba(0, 0, 0, 0.28);
  position: relative;
}
*,
*::before,
*::after {
  box-sizing: border-box;
}
body {
  background: var(--background-col);
  color: var(--ink-col);
  -webkit-font-smoothing: antialiased;
}
p {
  padding: 0.4em 0;
}
a {
  color: var(--link-col);
  text-decoration: none;
}
a:visited {
  color: var(--link-col);
}
a:hover,
a:focus-visible {
  text-decoration: underline;
  text-underline-offset: 0.25em;
}
a:focus-visible {
  outline: 2px solid var(--main-col);
  outline-offset: 3px;
  border-radius: 4px;
}
*::selection {
  background-color: rgba(224, 142, 85, 0.28);
  color: var(--ink-col);
}
main {
  padding-inline: 1em;
  max-width: 1200px;
  margin: 0 auto;
  color: white;
}
h1 {
  text-align: center;
  margin-top: 4rem;
  margin-bottom: 3rem;
}
p {
  margin-bottom: 2rem;
  line-height: 1.4;
}
ul {
  margin-inline: 2rem;
}
body {
  font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  font-weight: 400;
  line-height: 1.6;
}
h1 {
  font-size: clamp(2.15rem, 1.4rem + 3vw, 3.6rem);
  font-family: "Newsreader", Georgia, serif;
  font-weight: 500;
  line-height: 1.12;
  color: var(--ink-col);
}
h2 {
  font-size: clamp(1.35rem, 1.1rem + 1vw, 1.85rem);
  font-family: "Newsreader", Georgia, serif;
  font-weight: 500;
  color: var(--sub-heading-col);
}
h3 {
  color: var(--sec-heading-col);
  font-weight: 500;
  font-size: 1.25rem;
}
h4 {
  color: var(--h4-col);
  font-weight: 400;
  margin: 10px 0;
  font-style: italic;
}
code {
  padding: 0.1em 0.45em;
  display: inline-block;
  border-radius: 0.35em;
  font-family: "JetBrains Mono", ui-monospace, monospace;
  font-size: 0.9em;
  color: var(--sec-heading-col);
  background: rgba(245, 242, 236, 0.08);
}
strong {
  font-weight: 600;
}
em {
  font-style: italic;
}</style>`),ie=g('<div class="site-shell svelte-12jl182"><!> <div class="content-layer svelte-12jl182"><!> <main id="internal-layout" class="svelte-12jl182"><!></main> <!></div></div>');function we(u,i){let l=N(4821);function o(){O(l,Math.floor(1e3+Math.random()*9e3),!0)}var s=ie();W("12jl182",n=>{var d=se();b(n,d)});var c=f(s);ne(c,{get seed(){return x(l)}});var v=w(c,2),a=f(v);oe(a,{});var e=w(a,2),r=f(e);B(r,i,"default",{}),h(e);var m=w(e,2);te(m,{get seed(){return x(l)},onRedraw:o}),h(v),h(s),b(u,s)}export{we as component,ye as universal};
