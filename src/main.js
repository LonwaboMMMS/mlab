import {sidebar,mobileHeader,mobileMenu,footer} from "./components.js";
import {renderPage} from "./pages.js";
import "./styles.css";

const app=document.querySelector("#app");
const normalise=(p)=>{if(!p||p==="/")return "/";return p.endsWith("/")?p:p+"/";};
function render(){
 const path=normalise(location.pathname);
 document.title=(path==="/"?"Home":path.startsWith("/news/")&&path!=="/news/"?"Article":path.split("/").filter(Boolean).at(-1).replaceAll("-"," ").replace(/\b\w/g,c=>c.toUpperCase()))+" | mLab";
 app.innerHTML=`${sidebar(path)}<div class="app-shell">${mobileHeader()}${mobileMenu(path)}<main class="main-content" id="main-content"><div class="content-wrap">${renderPage(path)}</div>${footer()}</main></div>`;
 bind();
 window.scrollTo({top:0,behavior:"instant"});
}
function navigate(url){history.pushState({}, "", url);render();}
function bind(){
 app.querySelectorAll("a[data-link]").forEach(a=>a.addEventListener("click",e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();navigate(a.getAttribute("href"));}));
 const toggle=app.querySelector(".menu-toggle"),menu=app.querySelector(".mobile-menu");
 toggle?.addEventListener("click",()=>{const open=toggle.getAttribute("aria-expanded")!=="true";toggle.setAttribute("aria-expanded",String(open));menu.classList.toggle("open",open);menu.setAttribute("aria-hidden",String(!open));});
 app.querySelectorAll(".mobile-menu a[data-link]").forEach(a=>a.addEventListener("click",()=>{menu.classList.remove("open");menu.setAttribute("aria-hidden","true");}));
 const search=app.querySelector("#news-search");let filter="All";
 function updateNews(){const q=(search?.value||"").toLowerCase();const list=window.__mlabArticles||[];const shown=list.filter(a=>(filter==="All"||a.category===filter)&&[a.title,a.excerpt,a.category].join(" ").toLowerCase().includes(q));const target=app.querySelector("#news-results");if(target)target.innerHTML=shown.length?`<div class="news-grid">${shown.map(a=>`<article class="news-card"><div class="news-meta"><span>${a.category}</span><time>${a.date}</time></div><h3><a href="/news/${a.slug}/" data-link>${a.title}</a></h3><p>${a.excerpt}</p><a class="text-link" href="/news/${a.slug}/" data-link>Read article <span>↗</span></a></article>`).join("")}</div>`:'<div class="empty-state">No stories match your search.</div>';bindLinksOnly(); }
 search?.addEventListener("input",updateNews);
 app.querySelectorAll("[data-filter]").forEach(b=>b.addEventListener("click",()=>{filter=b.dataset.filter;app.querySelectorAll("[data-filter]").forEach(x=>x.classList.toggle("selected",x===b));updateNews();}));
 const form=app.querySelector("#contact-form");form?.addEventListener("submit",e=>{e.preventDefault();if(!form.reportValidity())return;const d=new FormData(form);const subject=encodeURIComponent(d.get("subject"));const body=encodeURIComponent("What interests you: "+d.get("interest")+"\nName: "+d.get("name")+"\nEmail: "+d.get("email")+"\n\n"+d.get("message"));location.href="mailto:info@mlab.co.za?subject="+subject+"&body="+body;form.querySelector(".form-status").textContent="Your email application should open with the enquiry prepared. Please review and send it there.";});
}
function bindLinksOnly(){app.querySelectorAll("a[data-link]").forEach(a=>{if(a.dataset.bound)return;a.dataset.bound="1";a.addEventListener("click",e=>{e.preventDefault();navigate(a.getAttribute("href"));});});}
import {articles} from "./data.js";window.__mlabArticles=articles;
window.addEventListener("popstate",render);
render();
