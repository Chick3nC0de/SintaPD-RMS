(function(){
const P={shield:'<path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3z"/><path d="M9 12l2 2 4-4"/>',
grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.5 3-6 6.5-6s6.5 2.5 6.5 6"/><path d="M16 4.5a3.5 3.5 0 010 7M18 14.5c2 .7 3.5 2.6 3.5 5.5"/>',
alert:'<path d="M12 3l10 18H2L12 3z"/><path d="M12 10v5M12 18v.5"/>',
folder:'<path d="M3 6.5A1.5 1.5 0 014.5 5H9l2 2.5h8.5A1.5 1.5 0 0121 9v9.5a1.5 1.5 0 01-1.5 1.5h-15A1.5 1.5 0 013 18.5v-12z"/>',
file:'<path d="M6 3h8l5 5v13H6z"/><path d="M14 3v5h5M9 13h7M9 17h7"/>',
box:'<path d="M3 8l9-5 9 5v8l-9 5-9-5V8z"/><path d="M3 8l9 5 9-5M12 13v8"/>',
lock:'<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 018 0v3M12 15v2"/>',
search:'<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
bell:'<path d="M6 16V11a6 6 0 1112 0v5l2 2H4l2-2zM10 21h4"/>',
pin:'<path d="M12 21s7-6 7-11a7 7 0 10-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
plus:'<path d="M12 5v14M5 12h14"/>',
eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
edit:'<path d="M4 20h4L19 9l-4-4L4 16v4z"/><path d="M13.5 6.5l4 4"/>',
check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
x:'<path d="M6 6l12 12M18 6L6 18"/>',
refresh:'<path d="M20 11a8 8 0 10-2.3 5.7M20 4v7h-7"/>',
download:'<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>',
logout:'<path d="M9 4H5v16h4M16 8l4 4-4 4M20 12H9"/>',
history:'<path d="M3 12a9 9 0 109-9 9 9 0 00-6.4 2.6L3 8"/><path d="M3 3v5h5M12 7v5l3 2"/>',
key:'<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M16 7l3 3"/>',
map:'<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14"/>',
filter:'<path d="M4 5h16l-6 8v6l-4-2v-4L4 5z"/>',
info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8v.5"/>',
user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/>'};
window.RMS_ICONS=P;
const USERS={chief:{i:'RD',n:'Rafael Dela Rosa',r:'Chief / Supervisor'},admin:{i:'MA',n:'Marites Alonzo',r:'Administrator'},cus:{i:'PM',n:'Paolo Mendez',r:'Equipment Custodian'}};
const ALLOW={chief:null,admin:null,cus:['dashboard','officers','equipment']};
const pg=window.PAGE||{};
const u=USERS[pg.user||'chief'];
const NAV=[['dashboard','Dashboard','grid','dashboard.html',''],['officers','Officers','users','officers.html',''],['incidents','Incidents','alert','incidents.html','24'],['cases','Cases','folder','cases.html','11'],['warrants','Warrants & Permits','file','warrants_permits.html','6'],['equipment','Equipment','box','equipment.html','']];
const link=(k,l,i,h,c)=>`<a href="${h}" class="${pg.key===k?'on':''}"><span data-i="${i}"></span>${l}${c?`<em class="ct">${c}</em>`:''}</a>`;
const side=document.querySelector('aside.side');
if(side) side.innerHTML=`<div class="brand"><div class="shield" data-i="shield"></div><div><b>Sinta PD RMS</b><span>Records &amp; Operations</span></div></div>
<div class="sec">OPERATIONS</div><nav class="nav">${NAV.filter(n=>!ALLOW[pg.user||'chief']||ALLOW[pg.user||'chief'].includes(n[0])).map(n=>link(...n)).join('')}</nav>
${ALLOW[pg.user||'chief']?'':`<div class="sec">ADMINISTRATION</div><nav class="nav">${link('audit','Users &amp; Audit Log','lock','users_audit.html','')}</nav>`}
<div class="sidefoot"><a class="signout" href="login.html"><span data-i="logout"></span>Sign out</a><b>MLN&amp;BM Systems Inc.</b><br>Trinidad Group · BSIT 3-1<br>SIA1 · SRS v1.0 · Demo data (fictional)</div>`;
const top=document.querySelector('header.top');
if(top) top.innerHTML=`<div><h1>${pg.title||''}</h1><div class="sub">${pg.sub||''}</div></div>
<div class="search"><span data-i="search"></span><span>Search badge no., incident no., case no.…</span><span class="kbd">/</span></div>
<div class="bell"><span data-i="bell"></span><i></i></div>
<div class="user"><div class="av">${u.i}</div><div><b>${u.n}</b><span class="role">${u.r}</span></div></div>`;
document.querySelectorAll('[data-i]').forEach(e=>{if(e.querySelector(':scope>svg'))return;e.insertAdjacentHTML('afterbegin','<svg viewBox="0 0 24 24">'+P[e.dataset.i]+'</svg>');if(e.tagName==='SPAN'&&(e.parentElement.tagName==='A'||e.parentElement.className.includes('search')||e.parentElement.className.includes('bell'))){e.style.display='inline-flex'}});
// simple segmented-control filter (warrants/permits page)
document.querySelectorAll('.seg[data-target] span').forEach(s=>s.addEventListener('click',()=>{
  const seg=s.parentElement;seg.querySelectorAll('span').forEach(x=>x.classList.remove('on'));s.classList.add('on');
  const v=s.dataset.v;document.querySelectorAll(seg.dataset.target).forEach(p=>{p.style.display=(v==='all'||p.dataset.kind===v)?'':'none'});}));
})();
