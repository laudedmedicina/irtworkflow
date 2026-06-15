/* =====================================================================
   IRTAcademy — interactivity. Renders from WORKFLOW (data.js):
   workflow track, tool finder (live search + stage filter), step cards,
   progress tracker (localStorage), theme toggle, scroll-spy, reveals.

   NOTE: all rendered markup is built from the static, author-controlled
   WORKFLOW data in data.js (no user-supplied input is ever interpolated
   into markup), so template rendering here is safe from XSS.
   ===================================================================== */

(function () {
  "use strict";
  const $  = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const STORE_PROGRESS = "irt_progress_v1";
  const STORE_THEME = "irt_theme_v1";

  // Render a trusted HTML string into a (re-emptied) element.
  const render = (el, htmlString) => { el.replaceChildren(); el.insertAdjacentHTML("beforeend", htmlString); };

  const host = (url) => { try { return new URL(url).hostname.replace(/^www\./, ""); } catch { return url; } };
  const toolTotal = WORKFLOW.reduce((n, s) => n + s.tools.length, 0);

  /* ---------- Misc ---------- */
  $("#year").textContent = new Date().getFullYear();

  /* ---------- Hero: typewriter ---------- */
  (function typewriter() {
    const el = $("#heroType");
    if (!el) return;
    const text = "Glad you stopped by. Rigorous evidence starts with the right method — where shall we begin?";
    const speed = 38, startDelay = 600;
    const cursor = '<span class="vhero__cursor"></span>';
    let i = 0, interval;
    setTimeout(() => {
      interval = setInterval(() => {
        i += 1;
        el.textContent = text.slice(0, i);
        if (i < text.length) el.insertAdjacentHTML("beforeend", cursor);
        if (i >= text.length) clearInterval(interval);
      }, speed);
    }, startDelay);
  })();

  /* ---------- Hero: action pills fade-in (400ms, independent) ---------- */
  setTimeout(() => $("#heroPills")?.classList.add("is-in"), 400);

  /* ---------- Hero: print-cheat-sheet pill ---------- */
  $("#heroPrint")?.addEventListener("click", () => window.print());

  /* ---------- Hero: mouse-scrub background video ---------- */
  (function scrubVideo() {
    const video = $("#heroVideo");
    if (!video) return;
    const SENSITIVITY = 0.8;
    let prevX = null, targetTime = 0, isSeeking = false;

    const queueSeek = () => {
      if (isSeeking) return;
      if (Math.abs(video.currentTime - targetTime) < 0.001) return;
      isSeeking = true;
      video.currentTime = targetTime;
    };
    window.addEventListener("mousemove", (e) => {
      if (!video.duration || Number.isNaN(video.duration)) return;
      if (prevX === null) { prevX = e.clientX; return; }
      const delta = e.clientX - prevX;
      prevX = e.clientX;
      const offset = (delta / window.innerWidth) * SENSITIVITY * video.duration;
      targetTime = Math.max(0, Math.min(video.duration, targetTime + offset));
      queueSeek();
    }, { passive: true });
    video.addEventListener("seeked", () => {
      isSeeking = false;
      if (Math.abs(video.currentTime - targetTime) > 0.01) queueSeek();
    });
  })();

  /* ---------- Workflow track ---------- */
  render($("#workflowTrack"), WORKFLOW.map((s) => `
    <li>
      <a class="wf-node" href="#step-${s.id}">
        <span class="wf-node__badge">${s.n}</span>
        <span class="wf-node__n">STAGE ${String(s.n).padStart(2, "0")}</span>
        <span class="wf-node__t">${s.short}</span>
        <span class="wf-node__a">${s.title}</span>
      </a>
    </li>`).join(""));

  /* ---------- Filter pills ---------- */
  const pills = [`<button class="pill active" data-stage="all">All stages</button>`]
    .concat(WORKFLOW.map((s) => `<button class="pill" data-stage="${s.id}">${s.n}. ${s.short}</button>`));
  render($("#filterPills"), pills.join(""));

  /* ---------- Step cards ---------- */
  render($("#steps"), WORKFLOW.map((s, i) => `
    <article class="step ${i === 0 ? "open" : ""}" id="step-${s.id}" data-stage="${s.id}">
      <button class="step__header" aria-expanded="${i === 0}" aria-controls="body-${s.id}">
        <span class="step__index">${s.n}</span>
        <span class="step__heading">
          <span class="step__short">Stage ${String(s.n).padStart(2, "0")} · ${s.short}</span>
          <span class="step__title">${s.title}</span>
          <span class="step__aim">${s.aim}</span>
        </span>
        <span class="step__chev" aria-hidden="true">⌄</span>
      </button>
      <div class="step__body" id="body-${s.id}">
        <div class="step__bodyinner">
          <div class="step__content">
            <div class="step__prose">
              <p>${s.body}</p>
              <ul class="step__tips">${s.tips.map((t) => `<li>${t}</li>`).join("")}</ul>
              ${s.example ? `
              <aside class="step__ex">
                <span class="step__ex-label">Example</span>
                <p class="step__ex-text">${s.example.text}</p>
                ${s.example.code ? `<pre class="step__ex-code"><code>${s.example.code}</code></pre>` : ""}
              </aside>` : ""}
            </div>
            <div class="step__tools">
              <p class="tools-h">Tools · ${s.tools.length} (each links to its official source)</p>
              <div class="tool-grid">
                ${s.tools.map((t) => `
                  <a class="tool" href="${t.url}" target="_blank" rel="noopener"
                     data-name="${t.name.toLowerCase()}" data-desc="${t.desc.toLowerCase()}">
                    <span class="tool__top">
                      <span class="tool__name">${t.name}</span>
                      <span class="tool__go" aria-hidden="true">↗</span>
                    </span>
                    <span class="tool__desc">${t.desc}</span>
                    <span class="tool__host">${host(t.url)}</span>
                  </a>`).join("")}
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>`).join(""));

  /* ---------- Accordion ---------- */
  $$(".step__header").forEach((btn) => {
    btn.addEventListener("click", () => {
      const step = btn.closest(".step");
      const open = step.classList.toggle("open");
      btn.setAttribute("aria-expanded", open);
    });
  });

  /* ---------- Live search + stage filter ---------- */
  const searchInput = $("#toolSearch");
  let activeStage = "all";

  function applyFilter() {
    const q = searchInput.value.trim().toLowerCase();
    let visibleTools = 0, visibleSteps = 0;

    $$(".step").forEach((step) => {
      const stageOk = activeStage === "all" || step.dataset.stage === activeStage;
      let stepMatches = 0;

      $$(".tool", step).forEach((tool) => {
        const text = tool.dataset.name + " " + tool.dataset.desc;
        const match = q === "" || text.includes(q);
        tool.classList.toggle("dim", !match);
        if (match) stepMatches++;
      });

      const show = stageOk && (q === "" || stepMatches > 0);
      step.classList.toggle("is-hidden", !show);
      if (show) {
        visibleSteps++;
        visibleTools += stepMatches; // only count tools in shown stages
        if (q !== "") step.classList.add("open"); // expand to reveal matches
      }
    });

    const count = $("#resultCount");
    if (q === "" && activeStage === "all") {
      count.textContent = `Showing all ${toolTotal} tools across ${WORKFLOW.length} stages.`;
    } else {
      count.textContent = `${visibleTools} tool${visibleTools === 1 ? "" : "s"} in ${visibleSteps} stage${visibleSteps === 1 ? "" : "s"} match.`;
    }
  }

  searchInput.addEventListener("input", applyFilter);

  $("#filterPills").addEventListener("click", (e) => {
    const pill = e.target.closest(".pill");
    if (!pill) return;
    $$(".pill").forEach((p) => p.classList.remove("active"));
    pill.classList.add("active");
    activeStage = pill.dataset.stage;
    applyFilter();
    if (activeStage !== "all") $("#step-" + activeStage)?.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  // "/" focuses search, Escape clears it
  document.addEventListener("keydown", (e) => {
    if (e.key === "/" && document.activeElement !== searchInput) {
      e.preventDefault(); searchInput.focus();
    }
    if (e.key === "Escape" && document.activeElement === searchInput) {
      searchInput.value = ""; applyFilter(); searchInput.blur();
    }
  });
  applyFilter();

  /* ---------- Progress tracker ---------- */
  const saved = JSON.parse(localStorage.getItem(STORE_PROGRESS) || "{}");
  const progressList = $("#progressList");
  render(progressList, WORKFLOW.map((s) => `
    <li>
      <label>
        <input type="checkbox" data-id="${s.id}" ${saved[s.id] ? "checked" : ""} />
        <span class="${saved[s.id] ? "done" : ""}">${s.n}. ${s.title}</span>
      </label>
    </li>`).join(""));

  function renderProgress() {
    const done = Object.values(saved).filter(Boolean).length;
    const pct = Math.round((done / WORKFLOW.length) * 100);
    $("#progressFill").style.width = pct + "%";
    $("#progressText").textContent = `${done} of ${WORKFLOW.length} stages complete · ${pct}%`;
  }
  progressList.addEventListener("change", (e) => {
    const cb = e.target;
    if (cb.type !== "checkbox") return;
    saved[cb.dataset.id] = cb.checked;
    cb.nextElementSibling.classList.toggle("done", cb.checked);
    localStorage.setItem(STORE_PROGRESS, JSON.stringify(saved));
    renderProgress();
  });
  $("#resetProgress").addEventListener("click", () => {
    for (const k in saved) delete saved[k];
    localStorage.removeItem(STORE_PROGRESS);
    $$("#progressList input").forEach((cb) => { cb.checked = false; cb.nextElementSibling.classList.remove("done"); });
    renderProgress();
  });
  renderProgress();

  /* ---------- Printable cheat sheet ---------- */
  render($("#cheatsheet"), `
    <div class="cs-head">
      <div class="cs-title">
        <h1>The Meta-Analysis Workflow</h1>
        <p>A one-page field guide · IRTAcademy · ${toolTotal} source-linked tools</p>
      </div>
      <div class="cs-mark">IRT<span>Academy</span></div>
    </div>
    <div class="cs-grid">
      ${WORKFLOW.map((s) => `
        <section class="cs-card">
          <h2><span class="cs-n">${s.n}</span> ${s.title}</h2>
          <p class="cs-aim">${s.aim}</p>
          <ul class="cs-tools">
            ${s.tools.map((t) => `<li><strong>${t.name}</strong> — <span>${host(t.url)}</span></li>`).join("")}
          </ul>
          ${s.example ? `<p class="cs-ref"><em>Example:</em> ${s.example.text}</p>` : ""}
        </section>`).join("")}
    </div>
    <p class="cs-foot">Cross-check methods with the Cochrane Handbook (training.cochrane.org/handbook) &amp; PRISMA 2020 (prisma-statement.org). © ${new Date().getFullYear()} IRTAcademy.</p>
  `);
  $("#printSheet").addEventListener("click", () => window.print());

  /* ---------- Theme toggle ---------- */
  const root = document.documentElement;
  const savedTheme = localStorage.getItem(STORE_THEME)
    || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  root.setAttribute("data-theme", savedTheme);
  $("#themeToggle").addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem(STORE_THEME, next);
  });

  /* ---------- Scroll progress + back to top ---------- */
  const toTop = $("#toTop");
  const bar = $("#scrollProgress");
  addEventListener("scroll", () => {
    const h = document.documentElement;
    const pct = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
    bar.style.width = pct + "%";
    toTop.classList.toggle("show", h.scrollTop > 600);
  }, { passive: true });
  toTop.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));

  /* ---------- Scroll-spy nav ---------- */
  const navLinks = $$(".topnav a");
  const sections = ["workflow", "steps", "tools", "progress"].map((id) => $("#" + id)).filter(Boolean);
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        navLinks.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === "#" + en.target.id));
      }
    });
  }, { rootMargin: "-40% 0px -55% 0px" });
  sections.forEach((s) => spy.observe(s));

  /* ---------- Reveal on scroll ---------- */
  const revObs = new IntersectionObserver((entries, obs) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); obs.unobserve(en.target); } });
  }, { threshold: 0.12 });
  $$(".reveal").forEach((el) => revObs.observe(el));

  /* ---------- helpers ---------- */
  function animateCount(el, target) {
    let cur = 0; const step = Math.max(1, Math.ceil(target / 40));
    const t = setInterval(() => {
      cur += step;
      if (cur >= target) { cur = target; clearInterval(t); }
      el.textContent = cur;
    }, 28);
  }
})();
