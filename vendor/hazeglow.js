/* hazeglow 0.6.1 core, MIT (c) 2026 Jakub Salmik, https://hazeglow.dev. Built with: npx esbuild node_modules/hazeglow/dist/core.mjs --bundle --format=iife --global-name=hazeglow --minify */
var hazeglow=(()=>{var pe=Object.defineProperty;var bt=Object.getOwnPropertyDescriptor;var St=Object.getOwnPropertyNames;var Tt=Object.prototype.hasOwnProperty;var yt=(e,r)=>{for(var t in r)pe(e,t,{get:r[t],enumerable:!0})},At=(e,r,t,n)=>{if(r&&typeof r=="object"||typeof r=="function")for(let o of St(r))!Tt.call(e,o)&&o!==t&&pe(e,o,{get:()=>r[o],enumerable:!(n=bt(r,o))||n.enumerable});return e};var Pt=e=>At(pe({},"__esModule",{value:!0}),e);var Cr={};yt(Cr,{DEFAULT_CONFIG:()=>te,EFFECTS:()=>we,HOVER_MODES:()=>tt,IDLE_POINTER:()=>ct,MAX_MESH_POINTS:()=>P,MAX_STOPS:()=>Z,MIN_STOPS:()=>rt,MOTIONS:()=>Pe,RANGES:()=>h,SHAPES:()=>Ae,colorToOklab:()=>gr,createRenderer:()=>Rr,decodeConfig:()=>rr,encodeConfig:()=>tr,hexToOklab:()=>B,isColor:()=>I,isHex:()=>C,isSettled:()=>Er,linearToOklab:()=>U,linearToSrgb:()=>Ft,mulberry32:()=>ce,parseConfig:()=>Ee,parseHex:()=>$e,presets:()=>ir,randomConfig:()=>lr,randomMesh:()=>ot,resolveConfig:()=>_r,srgbToLinear:()=>V,stepPointer:()=>vr,toHex:()=>Mt});var wt=/^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i;function C(e){return typeof e=="string"&&wt.test(e)}function $e(e){if(!C(e))return null;let r=e.slice(1),t=r.length===3?r.replace(/./g,"$&$&"):r,n=Number.parseInt(t,16);return[(n>>16&255)/255,(n>>8&255)/255,(n&255)/255]}function V(e){return e<=.04045?e/12.92:((e+.055)/1.055)**2.4}function Ft(e){return e<=.0031308?e*12.92:1.055*e**(1/2.4)-.055}function Mt(e){return`#${e.map(r=>Math.round(Math.min(1,Math.max(0,r))*255).toString(16).padStart(2,"0")).join("")}`}function U([e,r,t]){let n=Math.cbrt(.4122214708*e+.5363325363*r+.0514459929*t),o=Math.cbrt(.2119034982*e+.6806995451*r+.1073969566*t),l=Math.cbrt(.0883024619*e+.2817188376*r+.6299787005*t);return[.2104542553*n+.793617785*o-.0040720468*l,1.9779984951*n-2.428592205*o+.4505937099*l,.0259040371*n+.7827717662*o-.808675766*l]}function B(e){let r=$e(e)??[0,0,0];return U([V(r[0]),V(r[1]),V(r[2])])}var xe=/^[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?$/i,Nt=/(deg|grad|rad|turn)$/i,Rt=/^--[A-Za-z0-9_-]+$/,Te=/[ \t\n\r\f]+/,Ct=/^#(?:[0-9a-f]{4}|[0-9a-f]{8})$/i,ye=/^none$/i,Ye=/[^\t\n\f\r\x20-\x7e]/,It=8,Lt=[[3.2409699419045213,-1.5373831775700935,-.4986107602930033],[-.9692436362808798,1.8759675015077206,.04155505740717561],[.05563007969699361,-.20397695888897657,1.0569715142428786]],Ot=[[.48657094864821626,.26566769316909294,.1982172852343625],[.22897456406974884,.6917385218365062,.079286914093745],[0,.045113381858902575,1.0439443689009757]],zt=[[.5766690429101308,.18555823790654627,.18822864623499472],[.29734497525053616,.627363566255466,.07529145849399789],[.027031361386412378,.07068885253582714,.9913375368376389]],Dt=[[.6369580483012913,.14461690358620838,.16888097516417205],[.26270021201126703,.677998071518871,.059301716469861945],[0,.028072693049087508,1.0609850577107909]],Ht=[[.7977666449006423,.13518129740053308,.0313477341283922],[.2880748288194013,.711835234241873,8993693872564e-17],[0,0,.8251046025104602]],kt=[[.955473421488075,-.02309845494876471,.06325924320057072],[-.0283697093338637,1.0099953980813041,.021041441191917323],[.012314014864481998,-.020507649298898964,1.330365926242124]],Ie=[.9642956764295677,1,.8251046025104602],ne=903.2962962962963,me=.008856451679035631;function _(e,r){if(ye.test(e))return 0;if(e.endsWith("%")){let n=e.slice(0,-1);if(!xe.test(n))return null;let o=Number(n)/100*r;return Number.isFinite(o)?o:null}if(!xe.test(e))return null;let t=Number(e);return Number.isFinite(t)?t:null}function qe(e){if(ye.test(e))return 0;let r=Nt.exec(e),t=r?e.slice(0,-r[0].length):e;if(!xe.test(t))return null;let n=Number(t);if(!Number.isFinite(n))return null;let o=r?r[0].toLowerCase():"deg",l=n;return o==="deg"?l=n*Math.PI/180:o==="grad"?l=n*Math.PI/200:o==="turn"&&(l=n*2*Math.PI),Number.isFinite(l)?l:null}function Ke(e){if(Ye.test(e))return null;let r=e.indexOf("(");return r<0||!e.endsWith(")")?null:{name:e.slice(0,r).toLowerCase(),inner:e.slice(r+1,-1)}}function Ut(e){return!Te.test(e)&&_(e,1)!==null}function W(e){let r=e.split("/");if(r.length>2)return null;let t=r[0].trim().split(Te);return r.length===2&&!Ut(r[1].trim())?null:t}function ee(e,r,t){return Math.min(t,Math.max(r,e))}function Ve(e,r){let t=Math.max(0,e);return[t*Math.cos(r),t*Math.sin(r)]}function je(e){let r=W(e);if(!r||r.length!==3)return null;let t=_(r[0],1),n=_(r[1],.4),o=qe(r[2]);if(t===null||n===null||o===null)return null;let[l,i]=Ve(n,o);return[ee(t,0,1),l,i]}function j(e){let r=Ke(e);return r&&r.name==="oklch"?je(r.inner):null}function G(e){if(Ye.test(e)||e.slice(0,4).toLowerCase()!=="var("||!e.endsWith(")"))return null;let r=e.slice(4,-1),t=r.indexOf(","),n=(t<0?r:r.slice(0,t)).trim();return Rt.test(n)?{name:n,fallback:t<0?null:r.slice(t+1).trim()}:null}function Ze(e,r){if(C(e)||j(e))return!0;let t=G(e);return!t||r>=It?!1:t.fallback===null||Ze(t.fallback,r+1)}function I(e){return typeof e=="string"&&Ze(e,0)}function k(e,r){return e.map(t=>t.reduce((n,o,l)=>n+o*r[l],0))}function Bt(e,r){return e<0?-r(-e):r(e)}function Le(e){return e<=.04045?e/12.92:((e+.055)/1.055)**2.4}function Gt(e){return e**2.19921875}function Xt(e){return e<=.03125?e/16:e**1.8}function Wt(e){return e<.08124285829863151?e/4.5:((e+.09929682680944008)/1.09929682680944)**2.2222222222222223}function K(e){return U(k(Lt,e))}function ve(e){return K(k(kt,e))}function Je(e,r,t){let n=(e+16)/116,o=r/500+n,l=n-t/200,i=o**3,u=l**3,s=i>me?i:(116*o-16)/ne,x=e>ne*me?n**3:e/ne,f=u>me?u:(116*l-16)/ne;return ve([s*Ie[0],x,f*Ie[2]])}function $t(e){let r=W(e);if(!r||r.length!==3)return null;let t=_(r[0],100),n=_(r[1],125),o=_(r[2],125);return t===null||n===null||o===null?null:Je(ee(t,0,100),n,o)}function Yt(e){let r=W(e);if(!r||r.length!==3)return null;let t=_(r[0],100),n=_(r[1],150),o=qe(r[2]);if(t===null||n===null||o===null)return null;let[l,i]=Ve(n,o);return Je(ee(t,0,100),l,i)}function qt(e){let r=W(e);if(!r||r.length!==3)return null;let t=_(r[0],1),n=_(r[1],.4),o=_(r[2],.4);return t===null||n===null||o===null?null:[ee(t,0,1),n,o]}function Kt(e){let r=W(e);if(!r||r.length!==4)return null;let t=r[0].toLowerCase(),n=[1,2,3].map(i=>_(r[i],1));if(n.some(i=>i===null))return null;let o=n,l=i=>o.map(u=>Bt(u,i));return t==="srgb"?U(l(Le)):t==="srgb-linear"?U(o):t==="display-p3"?K(k(Ot,l(Le))):t==="a98-rgb"?K(k(zt,l(Gt))):t==="rec2020"?K(k(Dt,l(Wt))):t==="prophoto-rgb"?ve(k(Ht,l(Xt))):t==="xyz"||t==="xyz-d65"?K(o):t==="xyz-d50"?ve(o):null}function Qe(e){let r=_(e,255);return r===null?null:ee(r,0,255)}function et(e){let[r,t,n]=e.map(o=>V(o/255));return U([r,t,n])}function Vt(e){let r=e.split(",").map(l=>l.trim());if(r.length!==3&&r.length!==4||r.some(l=>l===""||Te.test(l)||ye.test(l)))return null;let t=r.slice(0,3),n=t.filter(l=>l.endsWith("%")).length;if(n!==0&&n!==3||r.length===4&&_(r[3],1)===null)return null;let o=t.map(Qe);return o.some(l=>l===null)?null:et(o)}function jt(e){if(e.includes(","))return Vt(e);let r=W(e);if(!r||r.length!==3)return null;let t=r.map(Qe);return t.some(n=>n===null)?null:et(t)}function Zt(e){return Ct.test(e)?B(e.slice(0,e.length===5?4:7)):C(e)?B(e):null}function Oe(e){if(e.startsWith("#"))return Zt(e);let r=Ke(e);if(!r)return null;let{name:t,inner:n}=r;return t==="rgb"||t==="rgba"?jt(n):t==="oklch"?je(n):t==="oklab"?qt(n):t==="lab"?$t(n):t==="lch"?Yt(n):t==="color"?Kt(n):null}function de(e,r){return String(Number(e.toFixed(r)))}function Jt(e){let[r,t,n]=e,o=Number(Math.hypot(t,n).toFixed(4)),l=Math.atan2(n,t)*180/Math.PI;l<0&&(l+=360);let i=Number(l.toFixed(2)),u=o===0||i>=360?0:i;return`oklch(${de(r,4)} ${de(o,4)} ${de(u,2)})`}var Ae=["pill","band","blob","ring","mesh"],Pe=["none","drift","breathe","flow"],we=["none","dither","ascii","halftone","pixelate","glass"],tt=["pull","push"],rt=2,Z=10,P=16,h={center:[0,1],size:[0,1.5],roundness:[0,1],softness:[0,1],rotation:[0,360],rampDirection:[0,1],angle:[0,360],warp:[0,1],warpScale:[.5,4],grain:[0,1],speed:[0,2],loop:[0,30],hover:[0,1],effectSize:[2,64],effectAmount:[0,1]},te={version:1,seed:1,shape:"pill",center:[.5,.42],size:[.86,.6],roundness:.7,softness:.5,rotation:0,rampDirection:.9,angle:90,warp:.06,warpScale:1,palette:["#6a3df5","#35aef2","#c9a0e8","#f59a22","#3a5cf5","#5a28e8"],background:"#000000",mesh:[],grain:.3,motion:"drift",speed:1,loop:0,hover:0,hoverMode:"pull",effect:"none",effectSize:8,effectAmount:.5};function J(e,[r,t]){return Math.min(t,Math.max(r,e))}function X(e){return typeof e=="number"&&Number.isFinite(e)}function b(e,r,t){return X(e)?J(e,t):r}function ze(e,r,t){if(!Array.isArray(e)||e.length!==2)return[r[0],r[1]];let[n,o]=e;return!X(n)||!X(o)?[r[0],r[1]]:[J(n,t),J(o,t)]}function oe(e,r,t){return r.includes(e)?e:t}function De(e){let r=te.palette;return r[Math.min(e,r.length-1)]}function Qt(e){if(!Array.isArray(e))return[...te.palette];let r=e.slice(0,Z).map((t,n)=>I(t)?t:De(n));for(;r.length<rt;)r.push(De(r.length));return r}function er(e){if(!Array.isArray(e))return[];let r=[];for(let t of e){if(r.length===P)break;if(!Array.isArray(t)||t.length!==3)continue;let[n,o,l]=t;!X(n)||!X(o)||!I(l)||r.push([J(n,h.center),J(o,h.center),l])}return r}function Ee(e){let r=typeof e=="object"&&e!==null?e:{},t=te;return{version:1,seed:X(r.seed)?Math.floor(r.seed)>>>0:t.seed,shape:oe(r.shape,Ae,t.shape),center:ze(r.center,t.center,h.center),size:ze(r.size,t.size,h.size),roundness:b(r.roundness,t.roundness,h.roundness),softness:b(r.softness,t.softness,h.softness),rotation:b(r.rotation,t.rotation,h.rotation),rampDirection:b(r.rampDirection,t.rampDirection,h.rampDirection),angle:b(r.angle,t.angle,h.angle),warp:b(r.warp,t.warp,h.warp),warpScale:b(r.warpScale,t.warpScale,h.warpScale),palette:Qt(r.palette),background:I(r.background)?r.background:t.background,mesh:er(r.mesh),grain:b(r.grain,t.grain,h.grain),motion:oe(r.motion,Pe,t.motion),speed:b(r.speed,t.speed,h.speed),loop:b(r.loop,t.loop,h.loop),hover:b(r.hover,t.hover,h.hover),hoverMode:oe(r.hoverMode,tt,t.hoverMode),effect:oe(r.effect,we,t.effect),effectSize:b(r.effectSize,t.effectSize,h.effectSize),effectAmount:b(r.effectAmount,t.effectAmount,h.effectAmount)}}function tr(e){return btoa(JSON.stringify(e)).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function rr(e){try{let r=e.replace(/-/g,"+").replace(/_/g,"/"),t=r+"=".repeat((4-r.length%4)%4);return Ee(JSON.parse(atob(t)))}catch{return Ee(void 0)}}function ce(e){let r=e>>>0;return()=>{r=r+1831565813>>>0;let t=Math.imul(r^r>>>15,1|r);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var nt={dusk:{colors:["#6a3df5","#35aef2","#c9a0e8","#f59a22","#3a5cf5","#5a28e8"],backgrounds:["#05030f","#0a0828"]},pearl:{colors:["#b3c4f2","#c2c4ee","#d2c0e6","#eda424","#ee9cc4","#2f4de0"],backgrounds:["#02030c","#0b1030"]},ember:{colors:["#1d2c44","#5b6f8a","#a9a39c","#f58220","#ea4f08"],backgrounds:["#0a0402","#120a08"]},horizon:{colors:["#050e7a","#1232e0","#2a52f0","#8f9cf4","#f07a2a","#e59cf4"],backgrounds:["#01020a","#04061c"]},ultraviolet:{colors:["#ff9a2a","#ff4fc4","#f23fe2","#7a2be0","#2a0f6a"],backgrounds:["#07020f","#12052a"]},candy:{colors:["#4fc4f0","#a8e0f0","#f0d9a0","#f2a13a","#f0603c","#e83fd0"],backgrounds:["#3b2fd9","#b02fd0"]}},nr=Object.values(nt),or=8;function be(e){return Math.round(e*1e3)/1e3}function ot(e,r,t){let n=ce((Math.floor(e)^2654435769)>>>0),o=Math.min(P,Math.max(1,Math.round(t))),l=[];for(let i=0;i<o;i++){let u=[.5,.5],s=-1;for(let x=0;x<or;x++){let f=n(),S=n(),m=Math.min(...l.map(y=>Math.hypot(y[0]-f,y[1]-S)),2);m>s&&(u=[f,S],s=m)}l.push([be(u[0]),be(u[1]),r[i%r.length]??"#000000"])}return l}function lr(e){let r=Math.floor(e)>>>0,t=ce(r),n=(F,d)=>be(F+(d-F)*t()),o=F=>F[Math.floor(t()*F.length)],l=t(),i=l<.3?"pill":l<.5?"blob":l<.63?"band":l<.78?"ring":"mesh",u=o(nr),s=t()<.25?[...u.colors].reverse():[...u.colors],x=t()<.7,f=o(u.backgrounds),S=x?"#000000":f,m=t()<.4,y=t()<.3,p=t()<.25,v=t()<.4,E=Math.round(n(-40,40)),T=5+Math.floor(t()*6),w=i==="band"?[1,n(.3,.8)]:i==="blob"?[n(.6,1.1),n(.5,1)]:i==="ring"?[n(.6,1),n(.55,.95)]:[n(.5,.95),n(.45,.9)],L=i==="band"?[.5,n(.4,.75)]:[n(.4,.6),n(.38,.62)],$=i==="band"?n(.8,1):y?n(0,.25):n(.6,1),re=i==="pill"||i==="blob"||i==="ring";return{version:1,seed:r,shape:i,center:L,size:w,roundness:n(.3,1),softness:n(.38,.7),rotation:re&&v?(360+E)%360:0,rampDirection:$,angle:(p?270:90)+Math.round(n(-12,12)),warp:m?n(.3,.75):n(0,.15),warpScale:m?n(.7,1.3):n(.8,1.6),palette:s,background:S,mesh:i==="mesh"?ot(r,[...s,S],T):[],grain:n(.25,.5),motion:"drift",speed:1,loop:0,hover:0,hoverMode:"pull",effect:"none",effectSize:8,effectAmount:.5}}function H(e,r){return{...te,palette:[...nt[e].colors],...r}}var ir={dusk:H("dusk",{seed:1,center:[.5,.42],size:[.86,.6],roundness:.7,softness:.5,rampDirection:.9}),pearl:H("pearl",{seed:22,shape:"pill",center:[.2,.9],size:[1.5,1.3],roundness:1,softness:.4,rampDirection:.15,angle:315,warp:.6,warpScale:1.1}),ember:H("ember",{seed:3,shape:"pill",center:[.5,.3],size:[.9,1],roundness:.45,softness:.22,rampDirection:.55,angle:90,warp:.03}),horizon:H("horizon",{seed:4,shape:"band",center:[.5,.64],size:[1,.86],softness:.62,rampDirection:1,angle:90,warp:.02}),ultraviolet:H("ultraviolet",{seed:11,shape:"blob",center:[.6,.5],size:[1.5,1.05],roundness:.62,softness:.4,rampDirection:.15,angle:90,warp:.85,warpScale:1.2}),candy:H("candy",{seed:6,shape:"pill",center:[.5,.47],size:[.62,.56],roundness:.6,softness:.5,rampDirection:.92,angle:90,warp:.04,background:"#3b2fd9"})},ar=/\s+/,lt=8,He=64,it="(prefers-color-scheme: dark)",he="light-dark(";function fe(e){try{return e?.ownerDocument?.defaultView??null}catch{return null}}function ur(e,r){try{let t=fe(e);return!t||!e?"":String(t.getComputedStyle(e).getPropertyValue(r)??"").trim()}catch{return""}}function at(e,r){try{let t=fe(e);if(!t||!e)return"";let n=t.getComputedStyle(e)[r];return typeof n=="string"?n.trim():""}catch{return""}}function cr(e){return e.ownerDocument.querySelector('meta[name="color-scheme"]')?.content??""}function fr(e){try{let r=fe(e);if(!r||!e)return!1;let t=at(e,"colorScheme").toLowerCase();(t===""||t==="normal")&&(t=cr(e).toLowerCase());let n=t.split(ar),o=n.includes("dark"),l=n.includes("light");return o&&!l?!0:o&&l?r.matchMedia(it).matches===!0:!1}catch{return!1}}function sr(e){if(e.context!==void 0)return e.context;let r=null;try{let t=e.element;if(t){let n=t.ownerDocument.createElement("canvas");n.width=1,n.height=1,r=n.getContext("2d")}}catch{r=null}return e.context=r,r}function pr(e,r){try{let t=sr(r);if(!t)return null;t.fillStyle="#010203",t.fillStyle=e;let n=String(t.fillStyle);t.fillStyle="#040506",t.fillStyle=e;let o=String(t.fillStyle);return n===o?n:null}catch{return null}}function mr(e){let r=0;for(let t=0;t<e.length;t++){let n=e[t];if(n==="(")r++;else if(n===")")r--;else if(n===","&&r===0)return[e.slice(0,t).trim(),e.slice(t+1).trim()]}return null}function ut(e,r,t,n){if(t>lt)return null;let o=e;if(o.toLowerCase()==="currentcolor"){if(o=at(r,"color"),o==="")return null}else if(o.slice(0,he.length).toLowerCase()===he&&o.endsWith(")")){let u=mr(o.slice(he.length,-1));return u?ut(fr(r)?u[1]:u[0],r,t+1,n):null}let l=Oe(o);if(l)return l;let i=pr(o,n);return i===null?null:Oe(i)}function Q(e,r,t,n){let o=G(e);if(!o||t>lt)return null;let l=r?ur(r,o.name):"";if(l!==""){let u=ut(l,r,t,n);if(u){let s=C(l)?u:[Math.min(1,Math.max(0,u[0])),u[1],u[2]];return{text:C(l)||j(l)?l:Jt(s),lab:s}}}let i=o.fallback;return i===null||i===""?null:G(i)?Q(i,r,t+1,n):{text:i,lab:j(i)??B(i)}}function dr(e,r){return e[0]===r[0]&&e[1]===r[1]&&e[2]===r[2]}function hr(e,r){let t=new Map,n=new Set,o={element:e,context:void 0},l=null,i=null,u=!1;function s(){try{return e===null||e.isConnected}catch{return!1}}function x(){try{if(n.size===0)return;if(!e||!e.isConnected){for(let v of n)t.delete(v);n.clear(),S();return}let p=!1;for(let v of n){let E=Q(v,e,0,o)?.lab??[0,0,0],T=t.get(v);(!T||!dr(T,E))&&(t.set(v,E),p=!0)}p&&r()}catch{return}}function f(){if(u)return;let p=fe(e);if(!(!p||!e)){if(l===null)try{l=new p.MutationObserver(x),l.observe(e.ownerDocument.documentElement,{attributes:!0,attributeFilter:["class","style","data-theme"]})}catch{l=null}if(i===null)try{i=p.matchMedia(it),i.addEventListener("change",x)}catch{i=null}}}function S(){try{l?.disconnect()}catch{l=null}try{i?.removeEventListener("change",x)}catch{i=null}l=null,i=null}function m(p){let v=t.get(p);if(v)return v;let E=I(p)&&G(p)!==null,T=E?Q(p,e,0,o)?.lab??[0,0,0]:(typeof p=="string"?j(p):null)??B(p);if(!E||s()){if(t.size>=He){for(let w of[...t.keys()])n.has(w)||t.delete(w);t.size>=He&&(t.clear(),n.clear(),S())}t.set(p,T),E&&e!==null&&(n.add(p),f())}return T}function y(){u=!0,S(),t.clear(),n.clear(),o.context=void 0,o.element=null}return{get:m,dispose:y}}function gr(e,r=null){return typeof e!="string"?null:C(e)?B(e):j(e)||(G(e)===null||!I(e)?null:Q(e,r,0,{element:r,context:void 0})?.lab??null)}function ge(e,r,t){return typeof e!="string"||G(e)===null||!I(e)?e:Q(e,r,0,t)?.text??"#000000"}function _r(e,r){let t={element:r,context:void 0},n=e.palette.map(i=>ge(i,r,t)),o=ge(e.background,r,t),l=e.mesh.map(([i,u,s])=>[i,u,ge(s,r,t)]);return{...e,palette:n,background:o,mesh:l}}function xr(e,r,t,n){if(!(r>=h.effectSize[0]&&r<=h.effectSize[1]))return null;let o=r*Math.min(t,n)/1080,l=e==="ascii"?Math.max(7,o)*.999:e==="dither"||e==="pixelate"?Math.ceil(o-.501):0;return l>=2?{width:Math.floor(t/l)+2,height:Math.floor(n/l)+2}:null}var ct={x:.5,y:.5,force:0},ke=10,Ue=6,ft=.002,Be=.001;function le(e,r,t,n){return e+(r-e)*(1-Math.exp(-n*t))}function vr(e,r,t){if(!r.inside){let o=le(e.force,0,t,Ue);return{x:e.x,y:e.y,force:o<ft?0:o}}let n=e.force===0;return{x:n?r.x:le(e.x,r.x,t,ke),y:n?r.y:le(e.y,r.y,t,ke),force:le(e.force,1,t,Ue)}}function Er(e,r){return typeof r=="boolean"?!r&&e.force===0:r.inside?1-e.force<ft&&Math.abs(e.x-r.x)<Be&&Math.abs(e.y-r.y)<Be:e.force===0}var st=`#version 300 es
void main() {
  vec2 corner = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(corner * 2.0 - 1.0, 0.0, 1.0);
}
`,br=[[".....",".....",".....",".....","..#.."],[".....","..#..",".....","..#..","....."],[".....",".....",".###.",".....","....."],[".....","..#..",".###.","..#..","....."],[".....",".###.",".....",".###.","....."],["#...#",".#.#.","..#..",".#.#.","#...#"],[".###.","#...#","#...#","#...#",".###."],[".###.","#...#",".###.","#...#",".###."],[".###.","#.#.#","#.###","#....",".####"],[".#.#.","#####",".#.#.","#####",".#.#."]];function Sr(e){let r=0;return e.forEach((t,n)=>{for(let o=0;o<5;o++)t[o]==="#"&&(r|=1<<o+5*n)}),r}function Ge(e){return e.toString(2).replace(/0/g,"").length}function Fe(){return`#version 300 es
precision highp float;
precision highp int;

`}function Me(){return`uniform vec2 u_resolution;
uniform float u_time;
uniform float u_loop;
uniform vec2 u_seed;
uniform uint u_grainSeed;
uniform int u_shape;
uniform int u_motion;
uniform vec2 u_center;
uniform vec2 u_size;
uniform float u_roundness;
uniform float u_softness;
uniform float u_rotation;
uniform float u_rampDirection;
uniform float u_angle;
uniform float u_warp;
uniform float u_warpScale;
uniform float u_grain;
uniform vec3 u_palette[${Z}];
uniform int u_paletteCount;
uniform vec3 u_background;
uniform vec2 u_meshPoints[${P}];
uniform vec3 u_meshColors[${P}];
uniform int u_meshCount;
uniform int u_effect;
uniform float u_effectSize;
uniform float u_effectAmount;
uniform vec2 u_pointer;
uniform float u_pointerForce;

`}function Ne(e){return`const int SHAPE_BAND = 1;
const int SHAPE_BLOB = 2;
const int SHAPE_RING = 3;
const int SHAPE_MESH = 4;
const float RING_RADIUS = 0.68;
const float RING_HALF_WIDTH = 0.32;
const float POINTER_REACH = 0.1;
const float POINTER_PULL = 1.6;
const float POINTER_PUSH = 0.8;
const float POINTER_PUSH_REACH = 0.25;
const int MOTION_DRIFT = 1;
const int MOTION_BREATHE = 2;
const int MOTION_FLOW = 3;
const int EFFECT_DITHER = 1;
const int EFFECT_ASCII = 2;
const int EFFECT_HALFTONE = 3;
const int EFFECT_PIXELATE = 4;
const int EFFECT_GLASS = 5;
const int GLYPH_COUNT = ${e.length};
const int GLYPHS[GLYPH_COUNT] = int[GLYPH_COUNT](${e.join(", ")});
const float TAU = 6.28318530718;
const vec3 LUMA = vec3(0.299, 0.587, 0.114);
const mat2 HALFTONE_ROTATION = mat2(0.70710678, -0.70710678, 0.70710678, 0.70710678);

`}function Re(){return`uint hash(uint x) {
  x ^= x >> 16;
  x *= 0x7feb352du;
  x ^= x >> 15;
  x *= 0x846ca68bu;
  x ^= x >> 16;
  return x;
}

`}function pt(){return`uint hash3(ivec3 p) {
  return hash(uint(p.x) + hash(uint(p.y) + hash(uint(p.z))));
}

vec3 gradientAt(ivec3 p) {
  uint h = hash3(p);
  vec3 g = vec3(float(h & 1023u), float((h >> 10) & 1023u), float((h >> 20) & 1023u)) / 511.5 - 1.0;
  return normalize(g + 1e-4);
}

float gradientNoise(vec3 p) {
  vec3 cell = floor(p);
  ivec3 i = ivec3(cell);
  vec3 f = p - cell;
  vec3 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float n000 = dot(gradientAt(i), f);
  float n100 = dot(gradientAt(i + ivec3(1, 0, 0)), f - vec3(1.0, 0.0, 0.0));
  float n010 = dot(gradientAt(i + ivec3(0, 1, 0)), f - vec3(0.0, 1.0, 0.0));
  float n110 = dot(gradientAt(i + ivec3(1, 1, 0)), f - vec3(1.0, 1.0, 0.0));
  float n001 = dot(gradientAt(i + ivec3(0, 0, 1)), f - vec3(0.0, 0.0, 1.0));
  float n101 = dot(gradientAt(i + ivec3(1, 0, 1)), f - vec3(1.0, 0.0, 1.0));
  float n011 = dot(gradientAt(i + ivec3(0, 1, 1)), f - vec3(0.0, 1.0, 1.0));
  float n111 = dot(gradientAt(i + ivec3(1, 1, 1)), f - vec3(1.0, 1.0, 1.0));
  float front = mix(mix(n000, n100, u.x), mix(n010, n110, u.x), u.y);
  float back = mix(mix(n001, n101, u.x), mix(n011, n111, u.x), u.y);
  return mix(front, back, u.z) * 1.6;
}

vec2 warpField(vec2 p, float z) {
  vec3 q = vec3(p, z);
  return vec2(gradientNoise(q), gradientNoise(q + vec3(19.1, 7.3, 3.7)));
}

float cycle(float rate) {
  if (u_loop <= 0.0) return u_time * rate;
  return TAU * max(1.0, floor(u_loop * rate / TAU + 0.5)) * u_time / u_loop;
}

float evolvingNoise(vec3 p, float rate) {
  if (u_motion != MOTION_DRIFT) return gradientNoise(p);
  if (u_loop <= 0.0) return gradientNoise(p + vec3(0.0, 0.0, u_time * rate));
  float phase = fract(u_time / u_loop);
  float blend = phase * phase * (3.0 - 2.0 * phase);
  float travel = u_loop * rate;
  float correlation = exp(-5.0 * travel * travel);
  float level = inversesqrt(1.0 - 2.0 * blend * (1.0 - blend) * (1.0 - correlation));
  float ahead = gradientNoise(p + vec3(0.0, 0.0, phase * travel));
  float behind = gradientNoise(p + vec3(0.0, 0.0, (phase - 1.0) * travel));
  return mix(ahead, behind, blend) * level;
}

vec2 evolvingField(vec2 p, float depth, float rate) {
  vec3 q = vec3(p, depth);
  return vec2(evolvingNoise(q, rate), evolvingNoise(q + vec3(19.1, 7.3, 3.7), rate));
}

vec3 stopAt(int index) {
  return u_palette[clamp(index, 0, u_paletteCount - 1)];
}

vec3 ramp(float t) {
  float x = clamp(t, 0.0, 1.0) * float(u_paletteCount - 1);
  int i = int(floor(x));
  float f = x - float(i);
  vec3 p0 = stopAt(i - 1);
  vec3 p1 = stopAt(i);
  vec3 p2 = stopAt(i + 1);
  vec3 p3 = stopAt(i + 2);
  return 0.5 * (2.0 * p1
    + (p2 - p0) * f
    + (2.0 * p0 - 5.0 * p1 + 4.0 * p2 - p3) * f * f
    + (3.0 * p1 - p0 - 3.0 * p2 + p3) * f * f * f);
}

vec3 oklabToLinear(vec3 c) {
  float l = c.x + 0.3963377774 * c.y + 0.2158037573 * c.z;
  float m = c.x - 0.1055613458 * c.y - 0.0638541728 * c.z;
  float s = c.x - 0.0894841775 * c.y - 1.2914855480 * c.z;
  l = l * l * l;
  m = m * m * m;
  s = s * s * s;
  return vec3(
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s);
}

vec3 linearToSrgb(vec3 c) {
  c = clamp(c, 0.0, 1.0);
  return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
}

`}function mt(){return`float grainHash(ivec2 p, uint salt) {
  return float(hash(uint(p.x) + hash(uint(p.y) + hash(u_grainSeed + salt)))) / 4294967295.0;
}

float grainNoise(vec2 p, uint salt) {
  vec2 cell = floor(p);
  ivec2 i = ivec2(cell);
  vec2 f = p - cell;
  float top = mix(grainHash(i, salt), grainHash(i + ivec2(1, 0), salt), f.x);
  float bottom = mix(grainHash(i + ivec2(0, 1), salt), grainHash(i + ivec2(1, 1), salt), f.x);
  return mix(top, bottom, f.y);
}

float bayer(ivec2 p) {
  int x = p.x & 7;
  int y = p.y & 7;
  int value = 0;
  for (int bit = 0; bit < 3; bit++) {
    int xBit = (x >> bit) & 1;
    int yBit = (y >> bit) & 1;
    value = (value << 2) | ((xBit ^ yBit) << 1) | yBit;
  }
  return (float(value) + 0.5) / 64.0;
}

float glyphBit(int glyph, ivec2 texel) {
  if (texel.x < 0 || texel.x > 4 || texel.y < 0 || texel.y > 4) return 0.0;
  return float((glyph >> (texel.x + 5 * texel.y)) & 1);
}

`}function dt(){return`vec3 meshColor(vec2 position, vec2 aspect, float breathe, float orbit) {
  if (u_meshCount == 0) return u_background;
  float sharpness = mix(3.0, 1.0, u_softness);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int index = 0; index < ${P}; index++) {
    if (index >= u_meshCount) break;
    float phase = float(index) * 2.399;
    vec2 point = 0.5 + (u_meshPoints[index] - 0.5) * (1.0 + 0.12 * breathe);
    point += 0.07 * (vec2(sin(orbit + phase), cos(orbit + phase * 1.3)) - vec2(sin(phase), cos(phase * 1.3)));
    vec2 delta = position - point * aspect;
    float weight = pow(dot(delta, delta) + 0.002, -sharpness);
    sum += weight * u_meshColors[index];
    total += weight;
  }
  return sum / total;
}

vec3 gradientAt(vec2 pixel) {
  float shortSide = min(u_resolution.x, u_resolution.y);
  vec2 aspect = u_resolution / shortSide;
  vec2 position = pixel / u_resolution * aspect;

  float breathe = u_motion == MOTION_BREATHE ? sin(cycle(1.0)) : 0.0;
  float flow = u_motion == MOTION_FLOW ? sin(cycle(0.6)) : 0.0;

  vec2 centered = position - 0.5 * aspect;
  vec2 warpPosition = centered * u_warpScale + u_seed;
  vec2 coarse = evolvingField(warpPosition, 0.0, 0.07);
  vec2 fine = evolvingField(warpPosition * 1.9 + coarse * 1.2 + 5.2, 4.0, 0.091);
  vec2 wobble = vec2(0.0);
  vec2 sway = vec2(0.0);
  if (u_motion == MOTION_DRIFT) {
    vec2 wobblePosition = centered * 0.9 + u_seed.yx;
    wobble = 0.1 * (evolvingField(wobblePosition, 20.0, 0.22) - warpField(wobblePosition, 20.0));
    sway = 0.04 * vec2(sin(cycle(0.5)), sin(cycle(0.37) + 1.3) - sin(1.3));
  }
  vec2 fromPointer = position - u_pointer * aspect;
  bool pulling = u_pointerForce > 0.0;
  float pointerGain = pulling ? POINTER_PULL : POINTER_PUSH;
  float pointerReach = pulling ? POINTER_REACH : POINTER_PUSH_REACH;
  vec2 pull = fromPointer * exp(-dot(fromPointer, fromPointer) / pointerReach) * u_pointerForce * pointerGain;
  vec2 displaced = position + (coarse + 0.3 * fine) * u_warp * 0.9 + wobble + sway + pull;
  if (u_shape == SHAPE_MESH) {
    float orbit = u_motion == MOTION_FLOW ? cycle(0.6) : 0.0;
    return linearToSrgb(oklabToLinear(meshColor(displaced, aspect, breathe, orbit)));
  }
  vec2 offset = displaced - u_center * aspect;
  float turnX = cos(u_rotation);
  float turnY = sin(u_rotation);
  vec2 p = vec2(turnX * offset.x + turnY * offset.y, turnX * offset.y - turnY * offset.x);

  vec2 halfExtent = max(u_size * aspect * 0.5, vec2(1e-3)) * (1.0 + 0.1 * breathe);
  float falloff = (0.006 + 0.5 * u_softness * u_softness) * (1.0 + 0.3 * breathe);
  vec2 axis = vec2(cos(u_angle), sin(u_angle));
  float along = dot(p, axis);

  float radial;
  float slope;
  float depth;
  float axisExtent;
  if (u_shape == SHAPE_BAND) {
    depth = halfExtent.y;
    radial = abs(along) / depth;
    slope = 1.0 / depth;
    axisExtent = depth;
  } else {
    float power = u_shape == SHAPE_BLOB ? 2.0 : mix(8.0, 2.0, u_roundness);
    vec2 scaled = abs(p) / halfExtent;
    radial = pow(pow(scaled.x, power) + pow(scaled.y, power), 1.0 / power);
    vec2 direction = scaled / max(radial, 1e-4);
    slope = max(length(pow(direction, vec2(power - 1.0)) / halfExtent), 1e-4);
    depth = min(halfExtent.x, halfExtent.y);
    axisExtent = abs(axis.x) * halfExtent.x + abs(axis.y) * halfExtent.y;
    if (u_shape == SHAPE_BLOB) {
      radial += mix(0.45, 0.08, u_roundness) * evolvingNoise(vec3(p / depth * 0.9 + u_seed.yx, 9.0), 0.07);
    }
    if (u_shape == SHAPE_RING) {
      radial = abs(radial - RING_RADIUS) / RING_HALF_WIDTH;
      slope /= RING_HALF_WIDTH;
    }
  }

  float edgeDistance = (radial - 1.0) / slope;
  float mask = 0.5 - 0.5 * tanh(1.6 * edgeDistance / falloff);

  float radialT = clamp(radial, 0.0, 1.0);
  radialT = radialT * radialT * (3.0 - 2.0 * radialT);
  float axisT = clamp(0.5 + 0.5 * along / axisExtent, 0.0, 1.0);
  float t = mix(radialT, axisT, u_rampDirection) + 0.15 * flow;

  vec3 lab = mix(u_background, ramp(t), mask);
  return linearToSrgb(oklabToLinear(lab));
}

`}function ht(){return`void main() {
  float shortSide = min(u_resolution.x, u_resolution.y);
  vec3 color = applyEffect(vec2(gl_FragCoord.x, u_resolution.y - gl_FragCoord.y));

  float cellSize = max(1.0, shortSide / 1080.0);
  vec2 grainPosition = (gl_FragCoord.xy - 0.5) / cellSize;
  float fineGrain = grainNoise(grainPosition, 0u) + grainNoise(grainPosition, 7u) - 1.0;
  float coarseGrain = grainNoise(grainPosition * 0.5 + 100.0, 13u) - 0.5;
  float luma = dot(color, LUMA);
  float strength = u_grain * 0.14 * mix(0.3, 1.0, smoothstep(0.0, 0.2, luma));
  color += (0.8 * fineGrain + 0.4 * coarseGrain) * strength;

  outColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`}function Ce(){return br.map(Sr).sort((e,r)=>Ge(e)-Ge(r))}function ie(){return Fe()+Me()+`out vec4 outColor;

`+Ne(Ce())+Re()+pt()+mt()+dt()+`vec3 applyEffect(vec2 pixel) {
  float scale = min(u_resolution.x, u_resolution.y) / 1080.0;
  float cell = 1.0;
  vec2 id = vec2(0.0);
  vec2 grid = vec2(0.0);
  float rib = 1.0;
  float across = 0.0;
  vec2 samplePoint = pixel;

  if (u_effect == EFFECT_DITHER) {
    cell = max(1.0, round(u_effectSize * scale));
    id = floor(pixel / cell);
    samplePoint = (id + 0.5) * cell;
  } else if (u_effect == EFFECT_ASCII) {
    cell = max(7.0, u_effectSize * scale);
    id = floor(pixel / cell);
    samplePoint = (id + 0.5) * cell;
  } else if (u_effect == EFFECT_HALFTONE) {
    cell = max(3.0, u_effectSize * scale);
    grid = HALFTONE_ROTATION * pixel / cell;
    id = floor(grid) + 0.5;
    samplePoint = transpose(HALFTONE_ROTATION) * id * cell;
  } else if (u_effect == EFFECT_PIXELATE) {
    cell = max(1.0, round(u_effectSize * scale));
    samplePoint = (floor(pixel / cell) + 0.5) * cell;
  } else if (u_effect == EFFECT_GLASS) {
    rib = max(2.0, u_effectSize * scale);
    across = fract(pixel.x / rib) - 0.5;
    samplePoint = pixel + vec2(across * rib * u_effectAmount * 8.0, 0.0);
  }

  vec3 color = gradientAt(samplePoint);

  if (u_effect == EFFECT_DITHER) {
    float steps = floor(mix(1.0, 7.0, u_effectAmount) + 0.5);
    return floor(color * steps + bayer(ivec2(id))) / steps;
  }

  if (u_effect == EFFECT_ASCII) {
    float peak = max(color.r, max(color.g, color.b));
    float brightness = pow(clamp(mix(dot(color, LUMA), peak, 0.5), 0.0, 0.999), 0.75);
    int index = int(floor(brightness * float(GLYPH_COUNT + 1)));
    if (index == 0) return vec3(0.0);
    int glyph = GLYPHS[index - 1];
    float footprint = 7.0 / cell;
    vec2 low = fract(pixel / cell) * 7.0 - 1.0 - 0.5 * footprint;
    ivec2 texel = ivec2(floor(low));
    vec2 spill = clamp((low + footprint - vec2(texel) - 1.0) / footprint, 0.0, 1.0);
    float lit = mix(
      mix(glyphBit(glyph, texel), glyphBit(glyph, texel + ivec2(1, 0)), spill.x),
      mix(glyphBit(glyph, texel + ivec2(0, 1)), glyphBit(glyph, texel + ivec2(1, 1)), spill.x),
      spill.y);
    return mix(color, color / max(peak, 1e-3), u_effectAmount) * lit;
  }

  if (u_effect == EFFECT_HALFTONE) {
    float peak = max(color.r, max(color.g, color.b));
    float radius = sqrt(peak) * mix(0.4, 0.75, u_effectAmount);
    float edge = 0.75 / cell;
    float coverage = 1.0 - smoothstep(radius - edge, radius + edge, length(grid - id));
    return color / max(peak, 1e-3) * coverage;
  }

  if (u_effect == EFFECT_GLASS) {
    color *= 1.0 + 0.3 * u_effectAmount * across;
    return color * (1.0 - 0.3 * u_effectAmount * smoothstep(0.38, 0.5, abs(across)));
  }

  return color;
}

`+ht()}function gt(){return Fe()+Me()+`out uvec4 outCell;

`+Ne(Ce())+Re()+pt()+dt()+`void main() {
  float scale = min(u_resolution.x, u_resolution.y) / 1080.0;
  float cell = u_effect == EFFECT_ASCII ? max(7.0, u_effectSize * scale) : max(1.0, round(u_effectSize * scale));
  vec2 id = floor(gl_FragCoord.xy);
  outCell = uvec4(floatBitsToUint(gradientAt((id + 0.5) * cell)), 0u);
}
`}function _t(){return Fe()+Me()+`uniform highp usampler2D u_cells;

out vec4 outColor;

`+Ne(Ce())+Re()+mt()+`vec3 cellAt(vec2 id) {
  return uintBitsToFloat(texelFetch(u_cells, ivec2(id), 0).rgb);
}

vec3 applyEffect(vec2 pixel) {
  float scale = min(u_resolution.x, u_resolution.y) / 1080.0;

  if (u_effect == EFFECT_DITHER) {
    float cell = max(1.0, round(u_effectSize * scale));
    vec2 id = floor(pixel / cell);
    vec3 color = cellAt(id);
    float steps = floor(mix(1.0, 7.0, u_effectAmount) + 0.5);
    return floor(color * steps + bayer(ivec2(id))) / steps;
  }

  if (u_effect == EFFECT_ASCII) {
    float cell = max(7.0, u_effectSize * scale);
    vec2 id = floor(pixel / cell);
    vec3 color = cellAt(id);
    float peak = max(color.r, max(color.g, color.b));
    float brightness = pow(clamp(mix(dot(color, LUMA), peak, 0.5), 0.0, 0.999), 0.75);
    int index = int(floor(brightness * float(GLYPH_COUNT + 1)));
    if (index == 0) return vec3(0.0);
    int glyph = GLYPHS[index - 1];
    float footprint = 7.0 / cell;
    vec2 low = fract(pixel / cell) * 7.0 - 1.0 - 0.5 * footprint;
    ivec2 texel = ivec2(floor(low));
    vec2 spill = clamp((low + footprint - vec2(texel) - 1.0) / footprint, 0.0, 1.0);
    float lit = mix(
      mix(glyphBit(glyph, texel), glyphBit(glyph, texel + ivec2(1, 0)), spill.x),
      mix(glyphBit(glyph, texel + ivec2(0, 1)), glyphBit(glyph, texel + ivec2(1, 1)), spill.x),
      spill.y);
    return mix(color, color / max(peak, 1e-3), u_effectAmount) * lit;
  }

  if (u_effect == EFFECT_PIXELATE) {
    float cell = max(1.0, round(u_effectSize * scale));
    return cellAt(floor(pixel / cell));
  }

  return vec3(0.0);
}

`+ht()}var Tr=["u_resolution","u_time","u_loop","u_seed","u_grainSeed","u_shape","u_motion","u_center","u_size","u_roundness","u_softness","u_rotation","u_rampDirection","u_angle","u_warp","u_warpScale","u_grain","u_palette","u_paletteCount","u_background","u_meshPoints","u_meshColors","u_meshCount","u_effect","u_effectSize","u_effectAmount","u_pointer","u_pointerForce"],yr=1,_e=16,Ar=/swiftshader|llvmpipe|softpipe|lavapipe|basic render|software/i,Pr="WebKit WebGL";function Xe(e,r,t){let n=e.createShader(r);return n?(e.shaderSource(n,t),e.compileShader(n),!e.getShaderParameter(n,e.COMPILE_STATUS)&&!e.isContextLost()?(console.error("[hazeglow] shader compile failed:",e.getShaderInfoLog(n)),e.deleteShader(n),null):n):null}function xt(e,r){let t={};for(let n of Tr)t[n]=e.getUniformLocation(r,n);return t}function ae(e,r){let t=e.createShader(e.VERTEX_SHADER),n=e.createShader(e.FRAGMENT_SHADER),o=e.createProgram();return!t||!n||!o?(t&&e.deleteShader(t),n&&e.deleteShader(n),o&&e.deleteProgram(o),null):(e.shaderSource(t,st),e.compileShader(t),e.shaderSource(n,r),e.compileShader(n),e.attachShader(o,t),e.attachShader(o,n),e.linkProgram(o),e.deleteShader(t),e.deleteShader(n),o)}function Se(e,r){return!e.getProgramParameter(r,e.LINK_STATUS)&&!e.isContextLost()?(console.error("[hazeglow] program link failed:",e.getProgramInfoLog(r)),e.deleteProgram(r),null):{program:r,uniforms:xt(e,r)}}function ue(e,r){let t=Xe(e,e.VERTEX_SHADER,st),n=Xe(e,e.FRAGMENT_SHADER,r);if(!t||!n)return t&&e.deleteShader(t),n&&e.deleteShader(n),null;let o=e.createProgram();return e.attachShader(o,t),e.attachShader(o,n),e.linkProgram(o),e.deleteShader(t),e.deleteShader(n),!e.getProgramParameter(o,e.LINK_STATUS)&&!e.isContextLost()?(console.error("[hazeglow] program link failed:",e.getProgramInfoLog(o)),e.deleteProgram(o),null):{program:o,uniforms:xt(e,o)}}function wr(e){let r=ue(e,gt());if(!r)return null;let t=ue(e,_t());return t?vt(e,r,t):(e.deleteProgram(r.program),null)}function Fr(e,r){if(!r)return wr(e);let t=ae(e,gt()),n=ae(e,_t());return t&&n?{pending:!0,cell:t,composite:n}:(t&&e.deleteProgram(t),n&&e.deleteProgram(n),null)}function Mr(e,r,t){let n=i=>e.getProgramParameter(i,t.COMPLETION_STATUS_KHR)!==!1;if(!n(r.cell)||!n(r.composite))return r;let o=Se(e,r.cell),l=Se(e,r.composite);return o&&l?vt(e,o,l):(o&&e.deleteProgram(o.program),l&&e.deleteProgram(l.program),null)}function vt(e,r,t){let n=e.createTexture(),o=e.createFramebuffer();e.bindTexture(e.TEXTURE_2D,n),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texImage2D(e.TEXTURE_2D,0,e.RGBA32UI,1,1,0,e.RGBA_INTEGER,e.UNSIGNED_INT,null),e.bindFramebuffer(e.FRAMEBUFFER,o),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,n,0);let l=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;return e.bindFramebuffer(e.FRAMEBUFFER,null),l?{cell:r,composite:t,texture:n,framebuffer:o,limit:e.getParameter(e.MAX_TEXTURE_SIZE),width:1,height:1}:(e.deleteProgram(r.program),e.deleteProgram(t.program),e.deleteTexture(n),e.deleteFramebuffer(o),null)}function We(e,r){e.deleteProgram(r.cell.program),e.deleteProgram(r.composite.program),e.deleteTexture(r.texture),e.deleteFramebuffer(r.framebuffer)}function Nr(e){let r=e.getParameter(e.RENDERER);if(typeof r=="string"&&r!==Pr)return r;let t=e.getExtension("WEBGL_debug_renderer_info"),n=t?e.getParameter(t.UNMASKED_RENDERER_WEBGL):null;return typeof n=="string"?n:""}function Rr(e){let r=e.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,powerPreference:"low-power",failIfMajorPerformanceCaveat:!0});if(!r)return null;let t=r;if(Ar.test(Nr(t)))return t.getExtension("WEBGL_lose_context")?.loseContext(),null;let n=t.getExtension("KHR_parallel_shader_compile"),o=null,l=null;if(n?l=ae(t,ie()):o=ue(t,ie()),!o&&!l)return null;let i=()=>{},u=new Promise(d=>{i=d});o&&i(!0);let s=null,x=!1,f,S=0,m=null,y=new Float32Array(Z*3),p=new Float32Array(P*2),v=new Float32Array(P*3),E=hr("ownerDocument"in e?e:null,()=>{m&&L(m.config,m.time,m.pointer)});function T(){if(o)return!0;if(!l||!n||t.isContextLost()||t.getProgramParameter(l,n.COMPLETION_STATUS_KHR)===!1)return!1;let d=l;return l=null,o=Se(t,d),i(o!==null),o!==null}function w(){if(s=null,!x){if(T()){m&&L(m.config,m.time,m.pointer);return}l&&(s=setTimeout(w,_e))}}function L(d,M,A=ct){if(m={config:d,time:M,pointer:A},t.isContextLost()||!T())return;let c=o;if(!c)return;let O=d.palette.slice(0,Z);O.forEach((z,D)=>y.set(E.get(z),D*3));let N=d.mesh.slice(0,P);N.forEach(([z,D,Et],se)=>{p[se*2]=z,p[se*2+1]=D,v.set(E.get(Et),se*3)});let Y=t.drawingBufferWidth,q=t.drawingBufferHeight,a=xr(d.effect,d.effectSize,Y,q);a&&f===void 0&&(f=Fr(t,n)),a&&f&&"pending"in f&&n&&(f=Mr(t,f,n));let R=f&&!("pending"in f)?f:null,g=a&&R&&a.width<=R.limit&&a.height<=R.limit?R:null;if(a&&g&&(t.bindTexture(t.TEXTURE_2D,g.texture),a.width>g.width||a.height>g.height)){let z=Math.max(a.width,g.width),D=Math.max(a.height,g.height);t.texImage2D(t.TEXTURE_2D,0,t.RGBA32UI,z,D,0,t.RGBA_INTEGER,t.UNSIGNED_INT,null),t.getError()===t.NO_ERROR?(g.width=z,g.height=D):(We(t,g),f=null,g=null)}if(a&&g){t.bindFramebuffer(t.FRAMEBUFFER,g.framebuffer),$(g.cell,a.width,a.height,d,M,A,O.length,N.length),t.bindFramebuffer(t.FRAMEBUFFER,null),$(g.composite,Y,q,d,M,A,O.length,N.length);return}$(c,Y,q,d,M,A,O.length,N.length)}function $(d,M,A,c,O,N,Y,q){let a=d.uniforms;t.viewport(0,0,M,A),t.useProgram(d.program),t.uniform2f(a.u_resolution,t.drawingBufferWidth,t.drawingBufferHeight),t.uniform1f(a.u_time,O),t.uniform1f(a.u_loop,c.loop*c.speed);let R=ce(c.seed);t.uniform2f(a.u_seed,R()*100,R()*100),t.uniform1ui(a.u_grainSeed,c.seed>>>0),t.uniform1i(a.u_shape,Ae.indexOf(c.shape)),t.uniform1i(a.u_motion,Pe.indexOf(c.motion)),t.uniform2f(a.u_center,c.center[0],c.center[1]),t.uniform2f(a.u_size,c.size[0],c.size[1]),t.uniform1f(a.u_roundness,c.roundness),t.uniform1f(a.u_softness,c.softness),t.uniform1f(a.u_rotation,c.rotation*Math.PI/180),t.uniform1f(a.u_rampDirection,c.rampDirection),t.uniform1f(a.u_angle,c.angle*Math.PI/180),t.uniform1f(a.u_warp,c.warp),t.uniform1f(a.u_warpScale,c.warpScale),t.uniform1f(a.u_grain,c.grain),t.uniform3fv(a.u_palette,y),t.uniform1i(a.u_paletteCount,Math.max(1,Y)),t.uniform3fv(a.u_background,E.get(c.background)),t.uniform2fv(a.u_meshPoints,p),t.uniform3fv(a.u_meshColors,v),t.uniform1i(a.u_meshCount,q),t.uniform1i(a.u_effect,we.indexOf(c.effect)),t.uniform1f(a.u_effectSize,c.effectSize),t.uniform1f(a.u_effectAmount,c.effectAmount),t.uniform2f(a.u_pointer,N.x,N.y);let g=c.hoverMode==="push"?-1:1;t.uniform1f(a.u_pointerForce,N.force*c.hover*g),t.drawArrays(t.TRIANGLES,0,3)}function re(d){S+=1,S<=yr&&d.preventDefault(),o=null,l=null,f=void 0}function F(){if(n){l=ae(t,ie()),l&&s===null&&(s=setTimeout(w,_e));return}o=ue(t,ie()),o&&m&&L(m.config,m.time,m.pointer)}return e.addEventListener("webglcontextlost",re),e.addEventListener("webglcontextrestored",F),l&&(s=setTimeout(w,_e)),{maxSize:Math.min(t.getParameter(t.MAX_RENDERBUFFER_SIZE),...t.getParameter(t.MAX_VIEWPORT_DIMS)),ready:u,render:L,resize(d,M){let A=Math.max(1,Math.round(d)),c=Math.max(1,Math.round(M));e.width!==A&&(e.width=A),e.height!==c&&(e.height=c)},dispose(){x=!0,s!==null&&clearTimeout(s),s=null,l&&t.deleteProgram(l),l=null,i(!1),E.dispose(),e.removeEventListener("webglcontextlost",re),e.removeEventListener("webglcontextrestored",F),o&&t.deleteProgram(o.program),f&&"pending"in f?(t.deleteProgram(f.cell),t.deleteProgram(f.composite)):f&&We(t,f),o=null,f=void 0}}}return Pt(Cr);})();
