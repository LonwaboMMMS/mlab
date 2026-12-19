import {sidebar,mobileHeader,mobileMenu,footer,desktopTopbar} from "./components.js";
import {renderPage} from "./pages.js";

const app=document.querySelector("#app");
const normalise=(p)=>{if(!p||p==="/")return "/";return p.endsWith("/")?p:p+"/";};
function render(){
 const path=normalise(location.pathname);
 document.title=(path==="/"?"Home":path.startsWith("/news/")&&path!=="/news/"?"Article":path.split("/").filter(Boolean).at(-1).replaceAll("-"," ").replace(/\b\w/g,c=>c.toUpperCase()))+" | mLab";
 app.innerHTML=`${sidebar(path)}<div class="app-shell">${desktopTopbar(path)}${mobileHeader()}${mobileMenu(path)}<main class="main-content" id="main-content"><div class="content-wrap">${renderPage(path)}</div>${footer()}</main></div>`;
 bind();
 window.scrollTo({top:0,behavior:"instant"});
}
function navigate(url){history.pushState({}, "", url);render();}
function bind(){
 app.querySelectorAll("a[data-link]").forEach(a=>{if(a.dataset.bound)return;a.dataset.bound="1";a.addEventListener("click",e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();navigate(a.getAttribute("href"));});});
 const toggle=app.querySelector(".menu-toggle"),menu=app.querySelector(".mobile-menu");
 toggle?.addEventListener("click",()=>{const open=toggle.getAttribute("aria-expanded")!=="true";toggle.setAttribute("aria-expanded",String(open));toggle.setAttribute("aria-label",open?"Close navigation":"Open navigation");menu.classList.toggle("open",open);menu.setAttribute("aria-hidden",String(!open));});
 app.querySelectorAll("[data-nav-toggle]").forEach(btn=>btn.addEventListener("click",()=>{const group=btn.closest(".nav-group");const panel=group?.querySelector(".nav-children");const open=btn.getAttribute("aria-expanded")!=="true";btn.setAttribute("aria-expanded",String(open));panel?.classList.toggle("expanded",open);}));
 app.querySelectorAll(".mobile-menu a[data-link]").forEach(a=>a.addEventListener("click",()=>{menu.classList.remove("open");menu.setAttribute("aria-hidden","true");}));
 const search=app.querySelector("#news-search");let filter="All";
 function updateNews(){const q=(search?.value||"").toLowerCase();const list=(window.__mlabArticles||[]).slice(1);const shown=list.filter(a=>(filter==="All"||a.category===filter)&&[a.title,a.excerpt,a.category].join(" ").toLowerCase().includes(q));const target=app.querySelector("#news-results");if(target)target.innerHTML=shown.length?`<div class="news-grid">${shown.map(a=>`<article class="news-card"><div class="news-meta"><span>${a.category}</span><time>${a.date}</time></div><h3><a href="/news/${a.slug}/" data-link>${a.title}</a></h3><p>${a.excerpt}</p><a class="text-link" href="/news/${a.slug}/" data-link>Read article <span>↗</span></a></article>`).join("")}</div>`:'<div class="empty-state">No stories match your search.</div>';bindLinksOnly();}
 search?.addEventListener("input",updateNews);
 app.querySelectorAll("[data-filter]").forEach(b=>b.addEventListener("click",()=>{filter=b.dataset.filter;app.querySelectorAll("[data-filter]").forEach(x=>x.classList.toggle("selected",x===b));updateNews();}));
 const form=app.querySelector("#contact-form");if(form){const interest=new URLSearchParams(location.search).get("interest");if(interest){const select=form.querySelector('select[name="interest"]');if(select&&[...select.options].some(o=>o.textContent.trim()===interest))select.value=interest;}}form?.addEventListener("submit",e=>{e.preventDefault();if(!form.reportValidity())return;form.querySelector(".form-status").textContent="Your enquiry details are valid, but online message delivery is not connected yet. Please call +27 012 844 0240 to contact mLab.";});
}
function bindLinksOnly(){app.querySelectorAll("a[data-link]").forEach(a=>{if(a.dataset.bound)return;a.dataset.bound="1";a.addEventListener("click",e=>{e.preventDefault();navigate(a.getAttribute("href"));});});}
import {articles} from "./data.js";window.__mlabArticles=articles;
document.addEventListener("keydown",e=>{if(e.key==="Escape"){const menu=app.querySelector(".mobile-menu"),toggle=app.querySelector(".menu-toggle");if(menu?.classList.contains("open")){menu.classList.remove("open");menu.setAttribute("aria-hidden","true");toggle?.setAttribute("aria-expanded","false");toggle?.setAttribute("aria-label","Open navigation");}}});
window.addEventListener("popstate",render);
render();
