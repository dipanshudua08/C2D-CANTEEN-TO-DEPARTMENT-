/* Shared helpers for the demo dashboards. Orders are shared with the student page through localStorage (same browser). */
/* STAT (status names) comes from js/data.js, so load data.js before this file. */
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const inr=n=>"₹"+n;
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}};
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const orders=()=>load("cd_orders",[]),setOrders=o=>save("cd_orders",o);
const label=o=>o.st===-1?(o.rej?"Rejected":"Cancelled"):STAT[o.st];
const pill=o=>`<span class="pill s${o.st}">${label(o)}</span>`;
const stats=l=>l.map(x=>`<div class="stat"><b>${x[1]}</b><span>${x[0]}</span></div>`).join("");
const btn=(a,id,t,c="")=>`<button class="btn sm ${c}" data-act="${a}" data-id="${esc(id)}">${t}</button>`;
function upd(id,f){const l=orders(),o=l.find(x=>x.id===id);if(o){const b=o.st;f(o);if(o.st!==b)(o.hist=o.hist||[]).push({st:o.st,t:new Date().toLocaleString()});setOrders(l)}}
function nav(me){const L=[["index.html","Student"],["track.html","Track order"],["shop.html","Shop desk"],["delivery.html","Delivery"],["admin.html","Admin"]];
  $("top").innerHTML=`<div class="demo">Demo dashboard: no real login or accounts. Data lives only in this browser.</div><header><div class="wrap nav"><a class="logo" href="demo.html">Campus<b>Dash</b></a><nav>${L.map(l=>`<a href="${l[0]}"${l[1]===me?' style="color:var(--indigo);font-weight:700"':""}>${l[1]}</a>`).join("")}</nav></div></header>`}
function table(list,act){if(!list.length)return'<div class="empty" style="border-radius:14px">No orders here yet. Place one on the student page, or add sample orders.</div>';
  return`<div class="tw"><table><thead><tr><th>Order</th><th>Customer</th><th>Deliver to</th><th>Items</th><th>Total</th><th>Status</th><th></th></tr></thead><tbody>`+
  [...list].sort((a,b)=>(!!b.prio&&b.st>=0&&b.st<5)-(!!a.prio&&a.st>=0&&a.st<5)).map(o=>`<tr class="${o.prio&&o.st>=0&&o.st<5?"prio":""}"><td>${esc(o.id)}<br><span class="meta">${esc(o.shop)}</span></td><td>${esc(String(o.name).split(" ").filter(w=>!/^(dr|prof|mr|mrs|ms)\.?$/i.test(w))[0]||"")}${o.prio?'<span class="tbadge">Priority</span>':""}<br><span class="meta">${esc(o.role||"student")} · ${esc(o.dept||"")}</span></td><td>${esc(o.loc)}</td><td>${o.lines.map(l=>l.q+" × "+esc(l.n)).join("<br>")}</td><td>${inr(o.total)}</td><td>${pill(o)}</td><td>${act?act(o):""}</td></tr>`).join("")+`</tbody></table></div>`}
function tools(){return`<button class="btn alt sm" data-act="seed">Add sample orders</button><button class="btn alt sm" data-act="reset">Reset demo data</button>`}
function seed(){const t=new Date().toLocaleString(),l=orders(),M=(id,shop,name,loc,lines,st,role="student",dept="MCA")=>{const sub=lines.reduce((a,x)=>a+x.p*x.q,0);return{id,shop,name,loc,note:"",lines,sub,fee:20,total:sub+20,st,time:t,role,dept,prio:role==="teacher",hist:[{st:0,t}]}};
  [M("CD9001","Campus Print & Copy Centre","Aman Verma","Block A (Academic), Room 101",[{n:"Print: Project report.pdf",q:1,p:120,note:"40 pages × 1 copies, Black & white, Double-sided, Spiral binding"}],0),
   M("CD9002","Notary & Stamp Desk","Riya Singh","Girls Hostel, Main gate",[{n:"General affidavit (draft + stamp paper)",q:1,p:150,note:"You must visit the desk to sign before the notary."}],1),
   M("CD9003","Forms & Documents Desk","Karan Mehta","Library, Reading hall entrance",[{n:"Enrollment form (printed set)",q:1,p:15},{n:"Bonafide certificate request form",q:1,p:5}],3),
   M("CD9004","Campus Print & Copy Centre","Sahil Khan","Admin Office, Reception",[{n:"Passport photos (6 pcs)",q:1,p:40}],4),
   M("CD9005","Paper & Pen Store","Neha Gupta","Block B (Labs), Computer Lab 1",[{n:"Notebook (200 pg)",q:1,p:60},{n:"Gel Pen (pack of 5)",q:1,p:35}],5)].concat([M("CD9006","Notary & Stamp Desk","Dr. Meena Sharma","Block A (Academic), Dept. of Computer Applications",[{n:"Name / address correction affidavit",q:1,p:180,note:"You must visit the desk to sign before the notary."}],0,"teacher","MCA")])
  .forEach(o=>{const D={CD9001:"MCA",CD9002:"B.Tech (CSE)",CD9003:"MBA",CD9004:"B.Com",CD9005:"BCA"},B={CD9004:"Rohit Kumar",CD9005:"Anita Das"};o.dept=D[o.id]||o.dept;if(B[o.id])o.by=B[o.id];if(!l.some(x=>x.id===o.id))l.push(o)});setOrders(l)}
function bind(fn){document.addEventListener("click",e=>{const b=e.target.closest("[data-act]");if(!b)return;const a=b.dataset.act,id=b.dataset.id;
  if(a==="seed")seed();
  else if(a==="reset"){if(!confirm("Clear all demo orders and settings in this browser?"))return;["cd_orders","cd_cart","cd_jobs","cd_fee","cd_closed","cd_apps","cd_cmp"].forEach(k=>localStorage.removeItem(k))}
  else fn(a,id);render()});
  addEventListener("storage",()=>render())}
