import{PROJECTS as i,VISION_PROJECTS as k}from"./data.js";const C={graph:"fa-diagram-project",scissors:"fa-scissors",lock:"fa-lock",brain:"fa-brain",heartbeat:"fa-heart-pulse",radiation:"fa-radiation",chat:"fa-comments",cloud:"fa-cloud",plane:"fa-plane",drone:"fa-helicopter",car:"fa-car"},b=5,$=3;function M(){const t=[];for(let a=0;a<b;a++)for(let s=0;s<b;s++)t.push({r:a,c:s,val:1+Math.floor(Math.random()*9)});return t}function S(t){const a=document.getElementById("project-card");if(!a)return;const s=k.some(l=>l.project===t.id);a.innerHTML=`
    <div class="project-icon"><i class="fas ${C[t.icon]||"fa-code"}"></i></div>
    <div>
      <div class="project-body-top">
        <div>
          <div class="project-context">${t.context}</div>
          <h3>${t.title}</h3>
        </div>
        ${t.badge?`<span class="project-badge">${t.badge}</span>`:""}
      </div>
      <p>${t.description}</p>
      <div class="project-tags">${t.tags.map(l=>`<span class="tag">${l}</span>`).join("")}</div>
      <div class="project-links">
        <a class="project-repo-link" href="${t.repo}" target="_blank" rel="noopener">
          View on GitHub <i class="fas fa-arrow-up-right-from-square" style="font-size:11px;"></i>
        </a>
        ${s?`<a class="project-repo-link project-demo-link" href="#cv-${t.id}">
          <i class="fas fa-circle-play" style="font-size:12px;"></i> Watch demo
        </a>`:""}
      </div>
    </div>
  `}export function initProjects(){const t=document.getElementById("conv-grid"),a=document.getElementById("conv-output"),s=document.getElementById("conv-replay-btn");if(!t||!a)return;const l=M();t.innerHTML=l.map(e=>`<div class="conv-cell" data-r="${e.r}" data-c="${e.c}">${e.val}</div>`).join("");const y=t.querySelectorAll(".conv-cell");a.innerHTML=i.map((e,n)=>`
    <button class="conv-output-cell" role="tab" data-index="${n}" aria-selected="false" aria-label="${e.title}">
      ${e.id}
    </button>`).join("");const p=a.querySelectorAll(".conv-output-cell");let v=0;function m(e,n){y.forEach(o=>{const c=Number(o.dataset.r),E=Number(o.dataset.c),j=c>=e&&c<e+$&&E>=n&&E<n+$;o.classList.toggle("kernel",j)})}function r(e){v=e;const n=i[e];p.forEach((o,c)=>{o.classList.toggle("active",c===e),o.setAttribute("aria-selected",c===e?"true":"false")}),m(n.pos[0],n.pos[1]),S(n)}const L=3200,h=window.matchMedia("(prefers-reduced-motion: reduce)").matches;let d=null,g=h;function u(){g||d||(d=setInterval(()=>r((v+1)%i.length),L))}function f(){clearInterval(d),d=null}function I(){g=!0,f()}p.forEach(e=>{const n=Number(e.dataset.index);e.addEventListener("mouseenter",()=>r(n)),e.addEventListener("click",()=>{I(),r(n)}),e.addEventListener("focus",()=>r(n))}),a.addEventListener("mouseenter",f),a.addEventListener("mouseleave",u),a.addEventListener("focusin",f),a.addEventListener("focusout",u),r(0),u(),s?.addEventListener("click",()=>{if(h)return;f();let e=0;s.disabled=!0;const n=()=>{if(m(i[e].pos[0],i[e].pos[1]),e++,e<i.length)setTimeout(n,260);else{s.disabled=!1;const o=[...p].findIndex(c=>c.classList.contains("active"));r(o>=0?o:0),u()}};n()})}
