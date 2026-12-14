import{PROJECTS as r,VISION_PROJECTS as j}from"./data.js";import{CASE_STUDY_URL as C}from"./vision.js";const S={graph:"fa-diagram-project",scissors:"fa-scissors",lock:"fa-lock",brain:"fa-brain",heartbeat:"fa-heart-pulse",radiation:"fa-radiation",chat:"fa-comments",cloud:"fa-cloud",plane:"fa-plane",drone:"fa-helicopter",car:"fa-car"},b=5,$=3;function M(){const t=[];for(let s=0;s<b;s++)for(let a=0;a<b;a++)t.push({r:s,c:a,val:1+Math.floor(Math.random()*9)});return t}function T(t){const s=document.getElementById("project-card");if(!s)return;const a=j.find(l=>l.project===t.id);s.innerHTML=`
    <div class="project-icon"><i class="fas ${S[t.icon]||"fa-code"}"></i></div>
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
        ${a?`<a class="project-repo-link project-demo-link" href="#cv-${t.id}">
          <i class="fas fa-circle-play" style="font-size:12px;"></i> Watch demo
        </a>
        <a class="project-repo-link" href="${C}#${a.slug}">
          <i class="fas fa-book-open" style="font-size:12px;"></i> Read case study
        </a>`:""}
      </div>
    </div>
  `}export function initProjects(){const t=document.getElementById("conv-grid"),s=document.getElementById("conv-output"),a=document.getElementById("conv-replay-btn");if(!t||!s)return;const l=M();t.innerHTML=l.map(e=>`<div class="conv-cell" data-r="${e.r}" data-c="${e.c}">${e.val}</div>`).join("");const y=t.querySelectorAll(".conv-cell");s.innerHTML=r.map((e,n)=>`
    <button class="conv-output-cell" role="tab" data-index="${n}" aria-selected="false" aria-label="${e.title}">
      ${e.id}
    </button>`).join("");const p=s.querySelectorAll(".conv-output-cell");let v=0;function m(e,n){y.forEach(o=>{const c=Number(o.dataset.r),E=Number(o.dataset.c),k=c>=e&&c<e+$&&E>=n&&E<n+$;o.classList.toggle("kernel",k)})}function i(e){v=e;const n=r[e];p.forEach((o,c)=>{o.classList.toggle("active",c===e),o.setAttribute("aria-selected",c===e?"true":"false")}),m(n.pos[0],n.pos[1]),T(n)}const L=3200,g=window.matchMedia("(prefers-reduced-motion: reduce)").matches;let d=null,h=g;function u(){h||d||(d=setInterval(()=>i((v+1)%r.length),L))}function f(){clearInterval(d),d=null}function I(){h=!0,f()}p.forEach(e=>{const n=Number(e.dataset.index);e.addEventListener("mouseenter",()=>i(n)),e.addEventListener("click",()=>{I(),i(n)}),e.addEventListener("focus",()=>i(n))}),s.addEventListener("mouseenter",f),s.addEventListener("mouseleave",u),s.addEventListener("focusin",f),s.addEventListener("focusout",u),i(0),u(),a?.addEventListener("click",()=>{if(g)return;f();let e=0;a.disabled=!0;const n=()=>{if(m(r[e].pos[0],r[e].pos[1]),e++,e<r.length)setTimeout(n,260);else{a.disabled=!1;const o=[...p].findIndex(c=>c.classList.contains("active"));i(o>=0?o:0),u()}};n()})}
