const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
window.addEventListener("load",()=>setTimeout(()=>{$(".loader")?.classList.add("done");document.body.classList.remove("loading")},350));
const menu=$(".menu"),nav=$(".nav-links");
menu?.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open))});
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");observer.unobserve(e.target)}}),{threshold:.12});
$$(".reveal").forEach(el=>observer.observe(el));
$$(".triple-card").forEach(card=>{card.addEventListener("pointermove",e=>{if(matchMedia("(pointer:fine)").matches){const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;card.style.transform=`perspective(900px) rotateY(${x*2.2}deg) rotateX(${y*-2.2}deg)`}});card.addEventListener("pointerleave",()=>card.style.transform="")});
$$('a[href^="#"]').forEach(a=>a.addEventListener("click",e=>{const el=$(a.getAttribute("href"));if(el){e.preventDefault();el.scrollIntoView({behavior:"smooth"})}}));
