/* CampusDash app logic: cart, checkout, orders. Needs js/data.js loaded first. */
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const inr=n=>"₹"+n;
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}};
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
let JOBS=load("cd_jobs",{}),cart=load("cd_cart",{}),orders=load("cd_orders",[]),cat="All",openShop=null;
const U=load("cd_user",{name:"",idno:"",mobile:"",role:"student",dept:""});try{if(!localStorage.getItem("cd_user"))location.replace("login.html")}catch(e){}

function item(k){return JOBS[k]||ALLP.find(p=>p.id==k)}
for(const k in cart)if(!item(k))delete cart[k];
function toast(t){const e=$("toast");e.textContent=t;e.style.display="block";clearTimeout(toast.t);toast.t=setTimeout(()=>e.style.display="none",2200)}
function fillLoc(b,p,sum){b.innerHTML=Object.keys(LOC).map(k=>`<option>${esc(k)}</option>`).join("");
  const upd=()=>{p.innerHTML=LOC[b.value].map(k=>`<option>${esc(k)}</option>`).join("");if(sum)sum.textContent="Delivering to: "+b.value+", "+p.value};
  b.onchange=upd;p.onchange=()=>sum&&upd2();const upd2=()=>sum.textContent="Delivering to: "+b.value+", "+p.value;upd()}
fillLoc($("hBlock"),$("hPoint"),$("hSum"));fillLoc($("cBlock"),$("cPoint"));
$("hBlock").onchange=()=>{$("hPoint").innerHTML=LOC[$("hBlock").value].map(k=>`<option>${esc(k)}</option>`).join("");sumH()};
$("hPoint").onchange=sumH;function sumH(){$("hSum").textContent="Delivering to: "+$("hBlock").value+", "+$("hPoint").value}

function chips(){const cs=["All",...new Set(SHOPS.map(s=>s.cat))];
  $("chips").innerHTML=cs.map(c=>`<button class="chip" aria-pressed="${c===cat}" data-c="${esc(c)}">${esc(c)}</button>`).join("");
  $("chips").querySelectorAll("button").forEach(b=>b.onclick=()=>{cat=b.dataset.c;chips();shops()})}
function shops(){const l=SHOPS.filter(s=>cat==="All"||s.cat===cat);
  $("shopGrid").innerHTML=l.length?l.map(s=>`<div class="card"><div class="ico" aria-hidden="true">${s.icon}</div><h3>${esc(s.name)}</h3>
  <div class="meta">${esc(s.cat)} · ${esc(s.hours)}</div><div><span class="tag ${s.open?"open":"closed"}">${s.open?"Open":"Closed"}</span></div>
  <div class="row"><span class="meta">${s.items.length} items</span><button class="btn sm" data-s="${s.id}">View items</button></div></div>`).join(""):'<div class="empty">No shops in this category yet.</div>';
  $("shopGrid").querySelectorAll("button").forEach(b=>b.onclick=()=>showShop(+b.dataset.s))}
function prodCard(p){const s=SHOPS.find(x=>x.id===p.shop);
  return `<div class="card"><div class="ico" aria-hidden="true">${p.icon}</div><h3>${esc(p.name)}</h3><div class="meta">${esc(s.name)}</div>${p.note?`<div class="meta">${esc(p.note)}</div>`:""}
  <div class="row"><span class="price">${inr(p.price)}</span><button class="btn sm" data-p="${p.id}" ${s.open?"":"disabled"}>${s.open?"Add":"Shop closed"}</button></div></div>`}
function bindAdd(root){root.querySelectorAll("button[data-p]").forEach(b=>b.onclick=()=>add(+b.dataset.p))}
function printCard(s){return `<div class="card"><div class="ico" aria-hidden="true">🖨️</div><h3>Custom print job</h3><div class="meta">${esc(s.name)}</div><div class="meta">B/W ${inr(PRINT.rate.bw)} per page · Colour ${inr(PRINT.rate.color)} per page</div><div class="row"><span class="meta">Pages, copies, binding</span><button class="btn sm" id="openPrint" ${s.open?"":"disabled"}>Configure</button></div></div>`}
function showShop(id){openShop=id;const s=SHOPS.find(x=>x.id===id);$("results").hidden=true;$("menuSec").hidden=false;
  $("menuTitle").textContent=s.name;$("menuSub").textContent=s.hours;$("prodGrid").innerHTML=(s.print?printCard(s):"")+s.items.map(prodCard).join("");bindAdd($("prodGrid"));if($("openPrint"))$("openPrint").onclick=openPrint;
  $("menuSec").scrollIntoView({behavior:"smooth"})}
$("searchForm").onsubmit=e=>{e.preventDefault();const q=$("q").value.trim().toLowerCase();if(!q)return;
  const sh=SHOPS.filter(s=>s.name.toLowerCase().includes(q)),pr=ALLP.filter(p=>p.name.toLowerCase().includes(q));
  $("menuSec").hidden=true;$("results").hidden=false;$("resSub").textContent=`${sh.length} shop(s) and ${pr.length} item(s) for “${$("q").value.trim()}”`;
  $("resGrid").innerHTML=(sh.length||pr.length)?sh.map(s=>`<div class="card"><div class="ico">${s.icon}</div><h3>${esc(s.name)}</h3><div class="row"><span class="meta">${esc(s.cat)}</span><button class="btn sm" data-s="${s.id}">View items</button></div></div>`).join("")+pr.map(prodCard).join(""):'<div class="empty">Nothing matched. Try a shorter word like “chai” or “pen”.</div>';
  bindAdd($("resGrid"));$("resGrid").querySelectorAll("button[data-s]").forEach(b=>b.onclick=()=>showShop(+b.dataset.s));$("results").scrollIntoView({behavior:"smooth"})};

function cartShop(){const k=Object.keys(cart)[0];return k?item(k).shop:null}
function guard(shop){const cs=cartShop();if(cs&&cs!==shop){if(!confirm("Your cart has items from another shop. Clear it and start a new order here?"))return false;cart={}}return true}
function add(id){const p=ALLP.find(x=>x.id===id);if(!guard(p.shop))return;cart[id]=(cart[id]||0)+1;persist();toast(p.name+" added")}
function persist(){for(const k in JOBS)if(!(k in cart))delete JOBS[k];save("cd_jobs",JOBS);save("cd_cart",cart);drawCart()}
function totals(){let sub=0;for(const k in cart)sub+=item(k).price*cart[k];
  const fee=sub===0?0:(sub>=FREE_ABOVE?0:FEE);return{sub,fee,total:sub+fee}}
function drawCart(){const ks=Object.keys(cart);$("cnt").textContent=ks.reduce((a,k)=>a+cart[k],0);
  $("items").innerHTML=ks.length?ks.map(k=>{const p=item(k);return `<div class="ci"><div>${p.icon} ${esc(p.name)}<div class="meta">${k[0]==="j"?esc(p.note)+" · "+inr(p.price):inr(p.price)+" each"}</div></div>
  ${k[0]==="j"?"":`<div class="qty"><button data-d="-1" data-k="${k}" aria-label="Less">−</button><span>${cart[k]}</span><button data-d="1" data-k="${k}" aria-label="More">+</button></div>`}
  <button class="btn alt sm" data-r="${k}" aria-label="Remove ${esc(p.name)}">✕</button></div>`}).join(""):'<div class="empty" style="margin-top:20px">Your cart is empty. Pick a shop and add something.</div>';
  const t=totals();$("cartFoot").innerHTML=ks.length?`<div class="line"><span>Subtotal</span><span>${inr(t.sub)}</span></div><div class="line"><span>Delivery fee</span><span>${t.fee?inr(t.fee):"Free"}</span></div>
  <div class="line meta"><span>Free delivery above ${inr(FREE_ABOVE)}</span><span>Discount: ₹0</span></div><div class="line t"><span>Pay on delivery</span><span>${inr(t.total)}</span></div>
  <button class="btn" style="width:100%;margin-top:12px" id="goCo">Checkout</button>`:"";
  $("items").querySelectorAll("[data-d]").forEach(b=>b.onclick=()=>{const k=b.dataset.k;cart[k]+=+b.dataset.d;if(cart[k]<=0)delete cart[k];if(cart[k]>20)cart[k]=20;persist()});
  $("items").querySelectorAll("[data-r]").forEach(b=>b.onclick=()=>{delete cart[b.dataset.r];persist()});
  if($("goCo"))$("goCo").onclick=openCo}
function drawer(on){$("drawer").classList.toggle("open",on);$("scrim").classList.toggle("on",on)}
$("cartBtn").onclick=()=>drawer(true);$("closeCart").onclick=$("scrim").onclick=()=>drawer(false);

function notesHtml(){return Object.keys(cart).map(item).filter(p=>p.visit).map(p=>`<p class="meta">⚠ ${esc(p.name)}: ${esc(p.note)}</p>`).join("")}
function openCo(){$("cBlock").value=$("hBlock").value;$("cBlock").onchange();$("cPoint").value=$("hPoint").value;$("coErr").textContent="";if(!$("cName").value)$("cName").value=U.name;if(!$("cPhone").value)$("cPhone").value=U.mobile;
  const t=totals();$("coSum").innerHTML=Object.keys(cart).map(k=>{const p=item(k);return `<div class="line"><span>${cart[k]} × ${esc(p.name)}</span><span>${inr(p.price*cart[k])}</span></div>`}).join("")+
  `<div class="line"><span>Delivery fee</span><span>${t.fee?inr(t.fee):"Free"}</span></div><div class="line t"><span>Total (COD)</span><span>${inr(t.total)}</span></div>`+notesHtml();
  drawer(false);$("coDlg").showModal()}
$("coCancel").onclick=()=>$("coDlg").close();
$("coPlace").onclick=()=>{const n=$("cName").value.trim(),ph=$("cPhone").value.trim();
  if(n.length<2)return $("coErr").textContent="Enter your name (at least 2 letters).";
  if(!/^[6-9]\d{9}$/.test(ph))return $("coErr").textContent="Enter a valid 10-digit mobile number.";
  if(!Object.keys(cart).length)return $("coErr").textContent="Your cart is empty.";
  const shop=SHOPS.find(s=>s.id===cartShop());if(!shop.open)return $("coErr").textContent=shop.name+" is closed right now.";
  const t=totals(),o={id:"CD"+Date.now().toString().slice(-6),shop:shop.name,name:n,idno:U.idno,role:U.role,dept:U.dept,prio:U.role==="teacher",hist:[{st:0,t:new Date().toLocaleString()}],loc:$("cBlock").value+", "+$("cPoint").value,note:$("cNote").value.trim(),
   lines:Object.keys(cart).map(k=>{const p=item(k);return{n:p.name,q:cart[k],p:p.price,note:p.note||""}}),...t,st:0,time:new Date().toLocaleString()};
  orders.unshift(o);save("cd_orders",orders);cart={};persist();$("coDlg").close();showOrder(o.id)};

function showOrder(id){const o=orders.find(x=>x.id===id);if(!o)return;const cancelled=o.st===-1;
  $("orBody").innerHTML=`<h3>Order ${o.id}${o.prio?'<span class="tbadge">Priority</span>':""}</h3><p class="meta">${esc(o.shop)} · ${esc(o.time)}</p>
  ${o.lines.map(l=>`<div class="line"><span>${l.q} × ${esc(l.n)}${l.note?`<br><span class="meta">${esc(l.note)}</span>`:""}</span><span>${inr(l.p*l.q)}</span></div>`).join("")}
  <div class="line"><span>Delivery fee</span><span>${o.fee?inr(o.fee):"Free"}</span></div><div class="line t"><span>Pay on delivery</span><span>${inr(o.total)}</span></div>
  <p class="meta">Deliver to ${esc(o.loc)}${o.note?" · “"+esc(o.note)+"”":""}</p>
  ${cancelled?'<p><span class="tag closed">Cancelled</span></p>':`<ul class="tl">${STAT.map((s,i)=>`<li class="${i<=o.st?"done":""}">${s}</li>`).join("")}</ul>`}
  <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end">
  ${o.st===0?'<button class="btn alt sm" id="cancelO">Cancel order</button>':""}
  <a class="btn alt sm" href="track.html?o=${o.id}" style="text-decoration:none">Track</a>
  ${(o.st>=0&&o.st<5)?'<button class="btn alt sm" id="advO">Demo: move to next status</button>':""}
  <button class="btn sm" id="closeO">Close</button></div>
  <p class="meta" style="margin-bottom:0">The “Demo” button stands in for the shop and delivery partner. Real status updates need the backend.</p>`;
  $("closeO").onclick=()=>$("orDlg").close();
  if($("cancelO"))$("cancelO").onclick=()=>{o.st=-1;save("cd_orders",orders);showOrder(id)};
  if($("advO"))$("advO").onclick=()=>{o.st++;(o.hist=o.hist||[]).push({st:o.st,t:new Date().toLocaleString()});save("cd_orders",orders);showOrder(id)};
  if(!$("orDlg").open)$("orDlg").showModal()}
$("ordersLink").onclick=e=>{e.preventDefault();
  $("orBody").innerHTML=`<h3>My orders</h3>${orders.length?orders.map(o=>`<div class="line" style="padding:8px 0;border-bottom:1px solid var(--line)"><span>${o.id} · ${esc(o.shop)}<br><span class="meta">${o.st===-1?"Cancelled":STAT[o.st]} · ${inr(o.total)}</span></span><button class="btn alt sm" data-o="${o.id}">View</button></div>`).join(""):'<div class="empty">No orders yet. Your placed orders will show here.</div>'}
  <div style="text-align:right;margin-top:14px"><button class="btn sm" id="closeO">Close</button></div>`;
  $("closeO").onclick=()=>$("orDlg").close();$("orBody").querySelectorAll("[data-o]").forEach(b=>b.onclick=()=>showOrder(b.dataset.o));$("orDlg").showModal()};

chips();shops();drawCart();

// ----- Custom print job -----
function prCalc(){const pg=+$("prPages").value,cp=+$("prCopies").value;
  return(pg>0&&cp>0)?pg*cp*PRINT.rate[$("prColor").value]+cp*PRINT.finish[$("prBind").value]:0}
function prShow(){$("prTotal").textContent=inr(prCalc())}
["prPages","prCopies","prColor","prSides","prBind"].forEach(i=>$(i).oninput=prShow);
$("prFile").onchange=()=>{const f=$("prFile").files[0];if(f&&!$("prName").value)$("prName").value=f.name.slice(0,60)};
function openPrint(){$("prErr").textContent="";prShow();$("prDlg").showModal()}
$("prCancel").onclick=()=>$("prDlg").close();
$("prAdd").onclick=()=>{const pg=+$("prPages").value,cp=+$("prCopies").value,nm=$("prName").value.trim();
  if(nm.length<2)return $("prErr").textContent="Enter the document name.";
  if(!Number.isInteger(pg)||pg<1||pg>500)return $("prErr").textContent="Pages must be between 1 and 500.";
  if(!Number.isInteger(cp)||cp<1||cp>50)return $("prErr").textContent="Copies must be between 1 and 50.";
  if(!SHOPS.find(s=>s.id===PRINT.shop).open)return $("prErr").textContent="The print centre is closed right now.";
  if(!guard(PRINT.shop))return;
  const key="j"+Date.now(),sel=i=>$(i).selectedOptions[0].text;
  JOBS[key]={id:key,shop:PRINT.shop,name:"Print: "+nm,price:prCalc(),icon:"🖨️",
    note:`${pg} pages × ${cp} copies, ${sel("prColor")}, ${sel("prSides")}, ${sel("prBind")}`};
  cart[key]=1;persist();$("prDlg").close();toast("Print job added")};

// ----- Signed-in user chip -----
$("uchip").innerHTML=esc(String(U.name).split(" ").filter(w=>!/^(dr|prof|mr|mrs|ms)\.?$/i.test(w))[0]||""||"Guest")+" · "+esc(U.dept)+(U.role==="teacher"?'<span class="tbadge">Priority</span>':"")+' <a href="#" id="logout">Logout</a>';
$("logout").onclick=e=>{e.preventDefault();try{localStorage.removeItem("cd_user")}catch(x){}location.href="login.html"};
