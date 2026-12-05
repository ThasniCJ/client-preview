try{localStorage.removeItem("lv_cart");localStorage.removeItem("lv_sz")}catch(e){}
var WA="917907167519",KEY="lv_cart_v8",SZK="lv_sz_v8";
function getCart(){try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return {}}}
function setCart(c){localStorage.setItem(KEY,JSON.stringify(c));updateCount()}
function updateCount(){var c=getCart(),n=Object.keys(c).filter(function(k){return prod(k)&&c[k]>0}).length;document.querySelectorAll(".cart-count").forEach(function(e){e.textContent=n})}
function prod(id){return PRODUCTS.find(function(p){return p.id===id})}
function rs(n){return "₹"+n}
function toast(m){var t=document.getElementById("toast");t.textContent=m;t.classList.add("show");clearTimeout(t._h);t._h=setTimeout(function(){t.classList.remove("show")},1800)}
function isKg(p){return p&&p.unit==="kg"}
var KGS=[0.25,0.5,0.75,1,1.5,2,2.5,3,4,5];
function getSizes(){try{return JSON.parse(localStorage.getItem(SZK))||{}}catch(e){return {}}}
function setSizes(s){localStorage.setItem(SZK,JSON.stringify(s))}
function sizeOf(p,id){if(!isKg(p))return 1;var s=getSizes()[id];return KGS.indexOf(s)>-1?s:0.25}
function setSize(p,id,v){var s=getSizes();s[id]=v;setSizes(s)}
function countOf(p,id,q){var s=sizeOf(p,id);return Math.max(1,Math.round((q||s)/s))}
function fq(p,q){q=Math.round(q*100)/100;if(isKg(p))return q<1?(q*1000)+" g":q+" kg";return q+" × "+p.unit}
function qtyLabel(p,id,q){var s=sizeOf(p,id),n=countOf(p,id,q);if(isKg(p))return fq(p,s)+(n>1?" × "+n:"");return n+" × "+p.unit}
function qOpts(p){var v=isKg(p)?[0.25,0.5,1,1.5,2,3,5]:[1,2,3,4,5,6,8,10];return v.map(function(x){return '<option value="'+x+'"'+(x===1?' selected':'')+'>'+fq(p,x)+'</option>'}).join("")}
function qSel(p){return '<select class="qsel" aria-label="Quantity for '+p.name+'">'+qOpts(p)+'</select>'}
function injectQty(){document.querySelectorAll("button.add").forEach(function(b){var f=b.parentElement;if(f.querySelector(".qsel"))return;var m=(b.getAttribute("onclick")||"").match(/add\('([^']+)'\)/);var p=m&&prod(m[1]);var pr=f.querySelector(".price");if(!p||!pr)return;var w=document.createElement("div");w.className="pq";pr.parentNode.insertBefore(w,pr);w.appendChild(pr);w.insertAdjacentHTML("beforeend",qSel(p));var sel=w.querySelector(".qsel");sel.onchange=function(){var q=parseFloat(sel.value)||1;pr.innerHTML=rs(Math.round(p.price*q))+' <small>/ '+fq(p,q)+'</small>'};sel.onchange()})}
function add(id){var p=prod(id),q=1,ev=window.event,b=ev&&ev.target&&ev.target.closest&&ev.target.closest("button.add");if(b){var s=b.parentElement.querySelector(".qsel");if(s)q=parseFloat(s.value)||1}var c=getCart();if(isKg(p))setSize(p,id,q);c[id]=Math.round(((c[id]||0)+q)*100)/100;setCart(c);toast(fq(p,q)+" "+p.name+" added to cart")}
var LABEL={"vegetables":"Vegetables","legumes":"Legumes","ready-to-cook":"Ready-to-Cook","snacks":"Snacks","pickles":"Pickles"};
function card(p){return '<div class="card"><img loading="lazy" src="'+p.img+'" alt="'+p.name+'"><div class="card-b"><span class="tag">'+LABEL[p.cat]+'</span><h3>'+p.name+'</h3><p>'+p.desc+'</p><div class="card-f"><span class="price">'+rs(p.price)+' <small>/ '+p.unit+'</small></span><button class="add" onclick="add(\''+p.id+'\')">Add to cart</button></div></div></div>'}
function plainCard(p){return '<div class="card"><img loading="lazy" src="'+p.img+'" alt="'+p.name+'"><div class="card-b"><span class="tag">'+LABEL[p.cat]+'</span><h3>'+p.name+'</h3><p>'+p.desc+'</p></div></div>'}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
var Q="";
function matchQ(p){var q=Q.trim().toLowerCase();if(!q)return true;var hay=(p.name+" "+p.desc+" "+LABEL[p.cat]+" "+p.cat).toLowerCase();return q.split(/\s+/).every(function(w){return hay.indexOf(w)>-1})}
function noRes(cat){var q=Q.trim();return '<div class="no-res"><h3>No products found</h3><p>'+(q?'Nothing matches &ldquo;'+esc(q)+'&rdquo;'+(cat&&cat!=="all"?" in "+LABEL[cat]:"")+".":"Nothing in this category yet.")+' Try another word, or <button type="button" onclick="clearSearch()">clear the search</button>.</p></div>'}
function renderGrids(cat){document.querySelectorAll("[data-products]").forEach(function(g){var list=g.dataset.products==="featured"?PRODUCTS.slice(0,6):PRODUCTS.filter(function(p){return (!cat||cat==="all"||p.cat===cat)&&matchQ(p)});g.innerHTML=list.length?list.map(g.dataset.plain?plainCard:card).join(""):noRes(cat);injectQty();if(g.dataset.products==="all"){var c=document.getElementById("qcount");if(c)c.textContent=list.length+" of "+PRODUCTS.length+" products shown"}})}
function clearSearch(){Q="";var i=document.getElementById("q");if(i){i.value="";i.focus()}var b=document.getElementById("qclear");if(b)b.style.display="none";var c=document.getElementById("qcount");if(c)c.textContent="";renderGrids(location.hash.slice(1)||"all")}
function initSearch(){var i=document.getElementById("q");if(!i)return;var u=new URLSearchParams(location.search).get("q");if(u)Q=u;i.value=Q;var b=document.getElementById("qclear");if(b)b.style.display=Q?"grid":"none";i.oninput=function(){Q=i.value;if(b)b.style.display=Q?"grid":"none";renderGrids(location.hash.slice(1)||"all")};if(b)b.onclick=clearSearch}
function filters(){var f=document.getElementById("filters");if(!f)return;var cur=location.hash.slice(1)||"all";var keys=["all"].concat(Object.keys(LABEL));
f.innerHTML=keys.map(function(k){return '<button data-c="'+k+'" class="'+(k===cur?"on":"")+'">'+(k==="all"?"All":LABEL[k])+'</button>'}).join("");
f.onclick=function(e){var c=e.target.dataset.c;if(!c)return;history.replaceState(null,"","#"+c);f.querySelectorAll("button").forEach(function(b){b.classList.toggle("on",b.dataset.c===c)});renderGrids(c)};renderGrids(cur)}
function totals(){var c=getCart(),sub=0;for(var k in c){var p=prod(k);if(p)sub+=p.price*c[k]}sub=Math.round(sub);var del=sub>=500||sub===0?0:30;return {sub:sub,del:del,total:sub+del}}
function cqOpts(p,id,q){if(isKg(p)){var s=sizeOf(p,id);return KGS.map(function(x){return '<option value="'+x+'"'+(x===s?' selected':'')+'>'+fq(p,x)+'</option>'}).join("")}
var n=countOf(p,id,q),v=[1,2,3,4,5,6,8,10];if(v.indexOf(n)<0){v.push(n);v.sort(function(a,b){return a-b})}
return v.map(function(x){return '<option value="'+x+'"'+(x===n?' selected':'')+'>'+x+" × "+p.unit+'</option>'}).join("")}
function renderCart(){var box=document.getElementById("cart-items");if(!box)return;var c=getCart(),ids=Object.keys(c).filter(prod);
box.innerHTML=ids.length?ids.map(function(id){var p=prod(id),q=c[id],n=countOf(p,id,q);
return '<div class="ci"><img src="'+p.img+'" alt=""><div class="ci-b"><h4>'+p.name+'</h4><span class="ci-price">'+rs(Math.round(p.price*q))+' <small>('+rs(p.price)+' / '+p.unit+')</small></span><div class="ci-q"><select class="qsel" aria-label="Amount for '+p.name+'" onchange="setQ(\''+id+'\',this.value)">'+cqOpts(p,id,q)+'</select>'+'<div class="qty">'+(isKg(p)?'<span class="cx">×</span>':'')+'<button aria-label="Less" onclick="stepQ(\''+id+'\',-1)">−</button><b>'+n+'</b><button aria-label="More" onclick="stepQ(\''+id+'\',1)">+</button></div><button class="rm" onclick="rmItem(\''+id+'\')">Remove</button></div></div></div>'}).join(""):'<div class="empty"><h3>Your cart is empty</h3><p>Pick something fresh to get started.</p><br><a class="btn" href="products.html">Browse products</a></div>';
var t=totals();document.getElementById("totals").innerHTML='<div><span>Subtotal</span><span>'+rs(t.sub)+'</span></div><div><span>Delivery</span><span>'+(t.del?rs(t.del):"Free")+'</span></div><div class="g"><span>Total</span><span>'+rs(t.total)+'</span></div>'}
function setQ(id,v){var p=prod(id),c=getCart(),x=parseFloat(v)||1;
if(isKg(p)){var n=countOf(p,id,c[id]||0);setSize(p,id,x);c[id]=Math.round(x*n*100)/100}else{c[id]=x}
setCart(c);renderCart()}
function stepQ(id,dir){var p=prod(id),c=getCart(),s=sizeOf(p,id),n=countOf(p,id,c[id]||s)+dir;
if(n<=0)delete c[id];else c[id]=Math.round(s*n*100)/100;
setCart(c);renderCart()}
function rmItem(id){var c=getCart();delete c[id];var s=getSizes();delete s[id];setSizes(s);setCart(c);renderCart()}
function wa(msg){window.open("https://wa.me/"+WA+"?text="+encodeURIComponent(msg),"_blank")}
document.addEventListener("DOMContentLoaded",function(){updateCount();initSearch();renderGrids();injectQty();filters();renderCart();
var of=document.getElementById("order-form");if(of)of.onsubmit=function(e){e.preventDefault();var c=getCart(),ids=Object.keys(c).filter(prod);if(!ids.length){toast("Your cart is empty");return}
var f=new FormData(of),t=totals(),lines=ids.map(function(id,i){var p=prod(id);return (i+1)+". "+p.name+" — Qty: "+qtyLabel(p,id,c[id])+" (₹"+p.price+"/"+p.unit+") = ₹"+Math.round(p.price*c[id])});
wa("🥬 *New Order — Legumes Vegetables*\n\n"+lines.join("\n")+"\n\nSubtotal: ₹"+t.sub+"\nDelivery: "+(t.del?"₹"+t.del:"Free")+"\n*Total: ₹"+t.total+"*\n\n👤 Name: "+f.get("name")+"\n📞 Phone: "+f.get("phone")+"\n📍 Address: "+f.get("address")+"\n💳 Payment: "+f.get("pay")+(f.get("notes")?"\n📝 Notes: "+f.get("notes"):""))};
var ef=document.getElementById("enquiry-form");if(ef)ef.onsubmit=function(e){e.preventDefault();var f=new FormData(ef);wa("Hello Legumes Vegetables,\n\n"+f.get("message")+"\n\n— "+f.get("name")+" ("+f.get("phone")+(f.get("email")?", "+f.get("email"):"")+")")}});
window.addEventListener("hashchange",filters);
(function(){function go(){var els=document.querySelectorAll("main section, .sec h2, .card, .item, .cat, footer");if(!("IntersectionObserver" in window))return;setTimeout(function(){document.querySelectorAll(".reveal:not(.in)").forEach(function(el){var r=el.getBoundingClientRect();if(r.top<innerHeight)el.classList.add("in")})},1500);var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:0,rootMargin:"0px 0px -40px 0px"});els.forEach(function(el){if(el.closest(".hero")||(el.matches("section")&&el.querySelector(".grid,.filters")))return;el.classList.add("reveal");io.observe(el)});new MutationObserver(function(){document.querySelectorAll(".card:not(.reveal)").forEach(function(el){el.classList.add("reveal");io.observe(el)})}).observe(document.body,{childList:true,subtree:true})}if(document.readyState!=="loading")go();else document.addEventListener("DOMContentLoaded",go)})();

(function(){function f(){if(location.hash==="#search"){var q=document.getElementById("q");if(q){q.scrollIntoView({block:"center"});q.focus()}}}if(document.readyState!=="loading")f();else document.addEventListener("DOMContentLoaded",f);window.addEventListener("hashchange",f)})();

(function(){function f(){var n=document.getElementById("nav");if(!n)return;n.addEventListener("click",function(e){var a=e.target.closest("a");if(!a||a.parentElement.classList.contains("dd")&&a.querySelector(".caret")&&window.innerWidth>900)return;if(a.querySelector(".caret"))return;n.classList.remove("open")})}if(document.readyState!=="loading")f();else document.addEventListener("DOMContentLoaded",f)})();

/* === Preloader: hide the loading screen once the page is ready === */
(function(){var el=document.getElementById("preloader");if(!el)return;
var start=Date.now(),MIN=550,MAX=4000,done=false;
function hide(){if(done)return;done=true;var wait=MIN-(Date.now()-start);if(wait<0)wait=0;
setTimeout(function(){el.classList.add("pl-done");document.documentElement.classList.remove("pl-lock");
setTimeout(function(){if(el&&el.parentNode)el.parentNode.removeChild(el)},700)},wait)}
document.documentElement.classList.add("pl-lock");
if(document.readyState==="complete")hide();else window.addEventListener("load",hide);
setTimeout(hide,MAX)})();
