(function () {
  "use strict";

  /* ---------- textos em inglês (o português fica no próprio HTML) ---------- */
  var EN = {
    skip: "Skip to content",
    print: "Print résumé",
    pr_role: "Full Stack Developer | Python, Flask, React, PostgreSQL",
    pr_city: "Rio de Janeiro, Brazil",
    pr_h_summary: "Summary",
    pr_summary: "Full Stack Developer with experience building internal production systems for a financial services company: automation and web scraping (RPA), REST and WebSocket APIs, spreadsheet ETL and real-time dashboards, always with automated tests and CI/CD. I work end to end, from PostgreSQL data modeling to Docker deployment. Promoted from intern to developer in eight months, after three years in IT support and infrastructure.",
    pr_h_skills: "Technical skills",
    pr_h_exp: "Professional experience",
    pr_job1: "Junior Full Stack Developer",
    pr_job1_meta: "Rio de Janeiro, Brazil | Oct 2024 to present | IT Intern from Oct 2024 to May 2025, hired in Jun 2025",
    pr_job2: "IT Technician",
    pr_job2_meta: "Rio de Janeiro, Brazil | Apr 2021 to May 2023",
    pr_job3: "IT Apprentice",
    pr_job3_meta: "Rio de Janeiro, Brazil | Sep 2017 to Aug 2018",
    pr_h_edu: "Education",
    pr_edu: "Systems Analysis and Development, Instituto Infnet | Oct 2023 to Dec 2026 (expected)",
    pr_h_lang: "Languages",
    pr_langs: "Portuguese: native | English: intermediate (fluent technical reading)",
    role: "Full Stack Developer in Python, Flask and React",
    lede: "I build internal systems that run in production at a financial services company, from the database all the way to the sales team's TV screens.",
    place: "Rio de Janeiro, Brazil",
    pause: "Pause board",
    h_about: "About",
    about_1: "I started in IT support and moved into development in 2024, as an intern at Vettore Promotora. Eight months later I was hired as a developer.",
    about_2: "Today I work end to end: I model the database in PostgreSQL, write the APIs in Flask, build the screens in React and handle deployment with Docker. I like problems that show up in production data, and code that ships with tests.",
    about_3: "I'm currently studying AI-driven software development and architecture: RAG, MCP, fine-tuning, AI agents, prompt and context engineering, and LLM evaluation.",
    h_work: "What I built at Vettore",
    work_note: "The code is private. Here is what each system does and how it was built.",
    c1_metric: "validation success rate",
    c1_title: "CNPJ automation and validation on a banking portal",
    c1_a: "An RPA and web scraping platform on a partner bank's portal: it logs in by itself, runs the lookups, validates CNPJs (Brazilian company IDs) and extracts the status of business accounts. Other internal systems use it through an API.",
    c1_b: "A Selenium and headless Chrome session pool running 24 hours a day, with automatic login including 2FA, session warm-up and a watchdog that recovers stuck sessions.",
    c1_c: "Circuit breaker, retries with backoff and a priority queue to handle the portal's instability. Using production data, I found that most failures were timeouts caused by a global lock on session acquisition. I rewrote that flow and the success rate went from 61% to 97%.",
    c1_d: "REST and WebSocket API with token authentication, permission scopes and replay of missed events. Sensitive data encrypted (Fernet/AES), full audit trail and role-based access control.",
    c1_e: "React dashboard with real-time charts and logs, CSV and Excel report ETL, and CI/CD with GitHub Actions and automatic Docker deployment.",
    c1_facts: "About 440 commits and 210 test files, from May 2025 to December 2026.",
    c2_metric: "migrations with the full data history",
    c2_title: "Automated scoring system",
    c2_a: "Processes the monthly scoring spreadsheets of the sales and after-sales teams and shows the results as slides on the company's TVs, in an admin panel and in a per-supervisor view. Updating the screens used to take weeks. Now it takes minutes.",
    c2_b: "Asynchronous ETL with Celery and real-time progress over WebSocket, with reusable import templates for Excel spreadsheets in different formats.",
    c2_c: "History of employment links, roles and score snapshots in JSONB, versioned with Alembic. Configurable TV slides with PDF and video export through Playwright.",
    c2_d: "JWT in httpOnly cookies with refresh tokens and three access levels, images stored in MinIO and converted to WebP, and CI/CD with automatic deployment.",
    c2_facts: "149 commits, all mine, and 101 test files, from May to December 2026.",
    c3_metric: "instead of weeks of work",
    c3_title: "Commission and scoring automation",
    c3_a: "While still an intern, I automated the monthly calculation of sales commissions, scores, targets and chargebacks with three Flask APIs and a React interface.",
    c3_b: "The process used to be semi-manual with no standard. The solution adapts to frequent rule changes and has been in production since March 2025.",
    c4_value: "Hundreds",
    c4_metric: "of leads a day",
    c4_title: "WhatsApp customer service",
    c4_stack: "Official WhatsApp Business API, qualification AI",
    c4_a: "Designed the flow that connects the qualification AI to internal systems and routes paid-traffic leads to the right consultant, with the conversation context attached.",
    c4_b: "In progress: an AI that handles the whole conversation up to the sale, with consultants taking over after-sales.",
    c5_metric: "minimum test coverage enforced in CI",
    c5_title: "Employee and contractor registry",
    c5_tag: "in development",
    c5_a: "A system being built to manage employees and contractors: documents, addresses, bank details, company hierarchy and the history of roles, units and departments.",
    c5_b: "Includes bank details (PIX and wire transfers) encrypted with pgcrypto, and meets LGPD (Brazil's data protection law) portability and anonymization requirements.",
    c5_c: "Includes bulk import from CSV and Excel, Excel export and individual PDF records, an integration API with API keys, scopes, auditing and rate limiting, and background emails with Celery and Redis caching.",
    c5_d: "CI enforces 80% minimum coverage, mutation testing with a 70% minimum score and security analysis with Bandit and pip-audit.",
    c5_facts: "32 commits since June 2026 and 52 test files.",
    h_path: "Career",
    t1_title: "IT Apprentice, Supermercado Zona Sul",
    t1_text: "Maintained and configured the computers at the distribution center and helped renew the machine fleet.",
    t2_title: "IT Technician, Clínica Cavallieri",
    t2_text: "Supported about 30 staff members and maintained the clinic's hardware, software and network.",
    t3_title: "Started a degree in Systems Analysis and Development, Instituto Infnet",
    t3_text: "Expected to graduate in December 2026.",
    t4_title: "IT Intern, Vettore Promotora",
    t4_text: "First system in production: the commission and scoring automation.",
    t5_title: "Junior Full Stack Developer, Vettore Promotora",
    t5_text: "Hired in June 2025. Since then: APIs, dashboards, AI integrations and infrastructure.",
    h_stack: "Tools",
    s_lang: "Languages",
    s_data: "Data",
    s_data_dd: "PostgreSQL (JSONB, pgcrypto), Redis (cache, Pub/Sub and Streams), MinIO, Pandas, openpyxl, spreadsheet ETL",
    s_auto: "Automation",
    s_devops_dd: "Docker, Docker Compose, GitHub Actions (CI/CD), Nginx, Caddy, VPS deployment, Windows Server, Linux, Git",
    s_quality: "Quality and security",
    s_quality_dd: "Pytest, Vitest, MSW, mutation testing (mutmut, Stryker), Bandit, pip-audit, JWT, encryption, LGPD",
    s_ai: "AI",
    s_ai_dd: "Anthropic API, Claude Code, LLM agents",
    s_acad: "At university",
    h_contact: "Contact",
    contact_lede: "Open to talking about development roles.",
    footer: "Built with plain HTML, CSS and JavaScript."
  };

  var META = {
    pt: { lang: "pt-BR", title: "Matheus Monteiro · Desenvolvedor Full Stack", pause: "Pausar painel", play: "Retomar painel", alt: "Foto de Matheus Monteiro" },
    en: { lang: "en", title: "Matheus Monteiro · Full Stack Developer", pause: "Pause board", play: "Resume board", alt: "Photo of Matheus Monteiro" }
  };

  var BOARD = {
    pt: [
      { text: "61%→97%", label: "Taxa de sucesso da API de validação depois que reescrevi o fluxo de sessões" },
      { text: "15 MIN", label: "Tempo do cálculo mensal de comissões, que antes levava semanas" },
      { text: "27.000+", label: "Requisições atendidas pela plataforma de validação em 10 semanas" },
      { text: "620+", label: "Commits nos três principais sistemas que desenvolvo desde maio de 2025" },
      { text: "24H", label: "Sessões automatizadas no portal do banco parceiro, recuperadas sozinhas quando travam" },
      { text: "8 MESES", label: "De estagiário a desenvolvedor efetivado" }
    ],
    en: [
      { text: "61%→97%", label: "Validation API success rate after I rewrote the session flow" },
      { text: "15 MIN", label: "Monthly commission calculation, which used to take weeks" },
      { text: "27,000+", label: "Requests handled by the validation platform in 10 weeks" },
      { text: "620+", label: "Commits across the three main systems I've built since May 2025" },
      { text: "24H", label: "Automated sessions on a partner bank's portal that recover by themselves when they get stuck" },
      { text: "8 MONTHS", label: "From intern to full-time developer" }
    ]
  };

  var CELLS = 9;
  var CHARS = " ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789%→.,+";
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var lang = "pt";
  var ptText = {};
  var index = 0;
  var paused = false;
  var timer = null;
  var runId = 0;

  var flapsEl = document.getElementById("flaps");
  var labelEl = document.getElementById("board-label");
  var srEl = document.getElementById("board-sr");
  var countEl = document.getElementById("board-count");
  var pauseBtn = document.getElementById("board-pause");

  /* ---------- idioma ---------- */
  var nodes = document.querySelectorAll("[data-i18n]");
  nodes.forEach(function (el) { ptText[el.getAttribute("data-i18n")] = el.innerHTML; });

  function setLang(next) {
    lang = next === "en" ? "en" : "pt";
    nodes.forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      var value = lang === "en" ? EN[key] : ptText[key];
      if (value !== undefined) el.innerHTML = value;
    });
    document.documentElement.lang = META[lang].lang;
    document.title = META[lang].title;
    var img = document.querySelector(".avatar img");
    if (img) img.alt = META[lang].alt;
    document.querySelectorAll(".lang button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang));
    });
    updatePauseLabel();
    try { localStorage.setItem("lang", lang); } catch (e) { /* sem armazenamento */ }
    showSlide(index, true);
  }

  document.querySelectorAll(".lang button").forEach(function (b) {
    b.addEventListener("click", function () { setLang(b.getAttribute("data-lang")); });
  });

  /* ---------- painel split-flap ---------- */
  var cells = [];
  for (var i = 0; i < CELLS; i++) {
    var c = document.createElement("span");
    c.className = "cell";
    c.textContent = " ";
    flapsEl.appendChild(c);
    cells.push(c);
  }
  flapsEl.style.setProperty("--cells", CELLS);

  function pad(text) {
    var t = text.toUpperCase().slice(0, CELLS);
    var left = Math.floor((CELLS - t.length) / 2);
    return (" ".repeat(left) + t + " ".repeat(CELLS)).slice(0, CELLS);
  }

  function flipCell(cell, target, steps, delay, id) {
    var n = 0;
    setTimeout(function tick() {
      if (id !== runId) return;
      var ch = n < steps ? CHARS.charAt(Math.floor(Math.random() * CHARS.length)) : target;
      cell.textContent = ch;
      cell.classList.remove("flip");
      void cell.offsetWidth;
      cell.classList.add("flip");
      n++;
      if (n <= steps) setTimeout(tick, 65);
    }, delay);
  }

  function showSlide(i, instant) {
    var slide = BOARD[lang][i];
    var target = pad(slide.text);
    runId++;
    var id = runId;

    labelEl.innerHTML = '<span class="dot" aria-hidden="true"></span>' + slide.label;
    srEl.textContent = slide.text + ": " + slide.label;
    countEl.textContent = (i + 1) + " / " + BOARD[lang].length;

    cells.forEach(function (cell, k) {
      var ch = target.charAt(k);
      if (instant || reduceMotion) {
        cell.textContent = ch;
        return;
      }
      if (cell.textContent === ch && ch === " ") return;
      flipCell(cell, ch, 3 + Math.floor(Math.random() * 4) + k, k * 45, id);
    });
  }

  function schedule() {
    clearTimeout(timer);
    if (paused) return;
    timer = setTimeout(function () {
      index = (index + 1) % BOARD[lang].length;
      showSlide(index, false);
      schedule();
    }, 5200);
  }

  function updatePauseLabel() {
    pauseBtn.textContent = paused ? META[lang].play : META[lang].pause;
  }

  pauseBtn.addEventListener("click", function () {
    paused = !paused;
    updatePauseLabel();
    schedule();
  });

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) clearTimeout(timer);
    else schedule();
  });

  /* ---------- impressão ---------- */
  document.getElementById("print-btn").addEventListener("click", function () { window.print(); });

  /* ---------- início ---------- */
  var start = "pt";
  var params = new URLSearchParams(location.search);
  if (params.get("lang") === "en") start = "en";
  else {
    try { if (localStorage.getItem("lang") === "en") start = "en"; } catch (e) { /* sem armazenamento */ }
  }

  setLang(start);
  showSlide(0, false);
  schedule();
})();
