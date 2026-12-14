import{VISION_PROJECTS as u,PROJECTS as $}from"./data.js";export function initVision(){const n=document.getElementById("vision-list");if(!n)return;n.innerHTML=u.map((i,t)=>{const a=$.find(s=>s.id===i.project),c=String(t+1).padStart(2,"0"),e=i.clips[0],r=i.clips.length>1?`<div class="vision-clip-tabs" role="tablist" aria-label="${i.title} demo clips">
            ${i.clips.map((s,p)=>`<button type="button" class="vision-clip-tab${p===0?" active":""}" role="tab"
                  aria-selected="${p===0}" data-clip="${p}">${s.label}</button>`).join("")}
          </div>`:"",f=i.pipeline.map((s,p)=>`
        <li class="vision-step${s.model?" vision-step-model":""}">
          <span class="vision-step-label">${s.label}</span>
          <span class="vision-step-detail">${s.detail}</span>
        </li>`).join('<li class="vision-step-arrow" aria-hidden="true"><i class="fas fa-arrow-right"></i></li>');return`
    <article class="vision-feature reveal${t%2?" is-flipped":""}" id="cv-${i.project}" aria-labelledby="cv-${i.project}-title">
      <figure class="vision-media">
        <div class="vision-screen">
          <div class="vision-screen-bar" aria-hidden="true">
            <span class="vision-rec"><span class="vision-rec-dot"></span>DEMO</span>
            <span class="vision-feed">${e.feed}</span>
          </div>
          ${r}
          <div class="vision-video-wrap">
            <video class="vision-video" src="${e.src}" poster="${e.poster}" preload="none"
              muted loop playsinline controls aria-label="${i.title} demo video: ${e.label}"></video>
          </div>
        </div>
        <figcaption class="vision-caption" aria-live="polite">${e.caption}</figcaption>
      </figure>

      <div class="vision-info">
        <div class="vision-kicker"><span class="vision-index">${c}</span>${i.kicker}</div>
        <h3 class="vision-title" id="cv-${i.project}-title">${i.title}</h3>
        <div class="vision-subtitle">${i.subtitle}${a?` \xB7 ${a.context}`:""}</div>
        <p class="vision-summary">${i.summary}</p>

        <dl class="vision-metrics">
          ${i.metrics.map(s=>`<div class="vision-metric"><dt>${s.label}</dt><dd>${s.value}</dd></div>`).join("")}
        </dl>

        <div class="vision-pipeline-label">Pipeline</div>
        <ol class="vision-pipeline">${f}</ol>

        <div class="project-tags">${i.stack.map(s=>`<span class="tag">${s}</span>`).join("")}</div>
        <a class="project-repo-link" href="${i.repo}" target="_blank" rel="noopener">
          View on GitHub <i class="fas fa-arrow-up-right-from-square" style="font-size:11px;"></i>
        </a>
      </div>
    </article>`}).join(""),b(n);const l=window.matchMedia("(prefers-reduced-motion: reduce)").matches,v=navigator.connection?.saveData===!0;if(l||v||!("IntersectionObserver"in window))return;const o=new WeakSet,d=new IntersectionObserver(i=>{i.forEach(({target:t,isIntersecting:a})=>{a&&!o.has(t)?t.play().catch(()=>{}):!a&&!t.paused&&(t.dataset.autoPaused="1",t.pause())})},{threshold:.4});n.querySelectorAll(".vision-video").forEach(i=>{i.addEventListener("pause",()=>{i.dataset.autoPaused?delete i.dataset.autoPaused:o.add(i)}),i.addEventListener("play",()=>o.delete(i)),d.observe(i)})}function b(n){n.querySelectorAll(".vision-feature").forEach((l,v)=>{const o=u[v],d=l.querySelectorAll(".vision-clip-tab");if(!d.length)return;const i=l.querySelector(".vision-video"),t=l.querySelector(".vision-feed"),a=l.querySelector(".vision-caption");d.forEach(c=>c.addEventListener("click",()=>{const e=o.clips[Number(c.dataset.clip)];i.getAttribute("src")!==e.src&&(d.forEach(r=>{r.classList.toggle("active",r===c),r.setAttribute("aria-selected",r===c?"true":"false")}),i.poster=e.poster,i.src=e.src,i.setAttribute("aria-label",`${o.title} demo video: ${e.label}`),t.textContent=e.feed,a.textContent=e.caption,i.play().catch(()=>{}))}))})}
