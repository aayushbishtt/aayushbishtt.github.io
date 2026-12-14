import{VISION_PROJECTS as d,PROJECTS as v}from"./data.js";export const CASE_STUDY_URL="computer-vision.html";function c(i){return i.start?`${i.src}#t=${i.start}`:i.src}function p(i){return d.find(e=>e.project===i)}export function playerHtml(i){const e=i.clips[0],a=i.clips.length>1?`<div class="vision-clip-tabs" role="tablist" aria-label="${i.title} demo clips">
          ${i.clips.map((t,o)=>`<button type="button" class="vision-clip-tab${o===0?" active":""}" role="tab"
                aria-selected="${o===0}" data-clip="${o}">${t.label}</button>`).join("")}
        </div>`:"";return`
    <figure class="vision-media" data-project="${i.project}">
      <div class="vision-screen">
        <div class="vision-screen-bar" aria-hidden="true">
          <span class="vision-rec"><span class="vision-rec-dot"></span>DEMO</span>
          <span class="vision-feed">${e.feed}</span>
        </div>
        ${a}
        <div class="vision-video-wrap">
          <video class="vision-video" src="${c(e)}" poster="${e.poster}" preload="none"
            muted loop playsinline controls aria-label="${i.title} demo video: ${e.label}"></video>
        </div>
      </div>
      <figcaption class="vision-caption" aria-live="polite">${e.caption}</figcaption>
    </figure>`}function f(i){return i.pipeline.map(e=>`
      <li class="vision-step${e.model?" vision-step-model":""}">
        <span class="vision-step-label">${e.label}</span>
        <span class="vision-step-detail">${e.detail}</span>
      </li>`).join('<li class="vision-step-arrow" aria-hidden="true"><i class="fas fa-arrow-right"></i></li>')}export function initVision(){const i=document.getElementById("vision-list");i&&(i.innerHTML=d.map((e,a)=>{const t=v.find(s=>s.id===e.project),o=String(a+1).padStart(2,"0");return`
    <article class="vision-feature reveal${a%2?" is-flipped":""}" id="cv-${e.project}" aria-labelledby="cv-${e.project}-title">
      ${playerHtml(e)}

      <div class="vision-info">
        <div class="vision-kicker"><span class="vision-index">${o}</span>${e.kicker}</div>
        <h3 class="vision-title" id="cv-${e.project}-title">${e.title}</h3>
        <div class="vision-subtitle">${e.subtitle}${t?` \xB7 ${t.context}`:""}</div>
        <p class="vision-summary">${e.summary}</p>

        <dl class="vision-metrics">
          ${e.metrics.map(s=>`<div class="vision-metric"><dt>${s.label}</dt><dd>${s.value}</dd></div>`).join("")}
        </dl>

        <div class="vision-pipeline-label">Pipeline</div>
        <ol class="vision-pipeline">${f(e)}</ol>

        <div class="project-tags">${e.stack.map(s=>`<span class="tag">${s}</span>`).join("")}</div>
        <div class="vision-actions">
          <a class="btn btn-primary" href="${CASE_STUDY_URL}#${e.slug}">
            Read the case study <i class="fas fa-arrow-right" aria-hidden="true"></i>
          </a>
          <a class="project-repo-link" href="${e.repo}" target="_blank" rel="noopener">
            View on GitHub <i class="fas fa-arrow-up-right-from-square" style="font-size:11px;"></i>
          </a>
        </div>
      </div>
    </article>`}).join(""),u(i))}export function initVisionPlayers(i=document){const e=i.querySelectorAll("[data-vision-player]");e.forEach(a=>{const t=p(a.dataset.visionPlayer);t&&(a.innerHTML=playerHtml(t))}),e.length&&u(i)}function u(i){i.querySelectorAll(".vision-media").forEach($),b(i.querySelectorAll(".vision-video"))}function $(i){const e=p(i.dataset.project),a=i.querySelectorAll(".vision-clip-tab");if(!e||!a.length)return;const t=i.querySelector(".vision-video"),o=i.querySelector(".vision-feed"),s=i.querySelector(".vision-caption");a.forEach(n=>n.addEventListener("click",()=>{const l=e.clips[Number(n.dataset.clip)];t.getAttribute("src")!==c(l)&&(a.forEach(r=>{r.classList.toggle("active",r===n),r.setAttribute("aria-selected",r===n?"true":"false")}),t.poster=l.poster,t.src=c(l),t.setAttribute("aria-label",`${e.title} demo video: ${l.label}`),o.textContent=l.feed,s.textContent=l.caption,t.play().catch(()=>{}))}))}function b(i){const e=window.matchMedia("(prefers-reduced-motion: reduce)").matches,a=navigator.connection?.saveData===!0;if(e||a||!("IntersectionObserver"in window))return;const t=new WeakSet,o=new IntersectionObserver(s=>{s.forEach(({target:n,isIntersecting:l})=>{l&&!t.has(n)?n.play().catch(()=>{}):!l&&!n.paused&&(n.dataset.autoPaused="1",n.pause())})},{threshold:.4});i.forEach(s=>{s.addEventListener("pause",()=>{s.dataset.autoPaused?delete s.dataset.autoPaused:t.add(s)}),s.addEventListener("play",()=>t.delete(s)),o.observe(s)})}
