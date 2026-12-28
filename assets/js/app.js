// Portal LAC — Lógica Principal (Leitor MD/POPs, Atlas, Flashcards, Simulados e Calculadoras)
(() => {
  "use strict";

  const docs = window.LAC_DOCS_BUNDLE || [];
  const atlasItems = window.LAC_ATLAS_ITEMS || [];
  const studyData = window.LAC_STUDY_DATA || { flashcards: [], cases: [] };

  // ---------- 1. Tema Claro/Escuro (Padrão Modern Web Guidance) ----------
  const metaScheme = document.querySelector('meta[name="color-scheme"]');
  const themeBtn = document.getElementById("themeToggleBtn");
  const darkMQ = window.matchMedia("(prefers-color-scheme: dark)");

  function getRenderedScheme() {
    let stored = null;
    try { stored = localStorage.getItem("color-scheme"); } catch {}
    if (stored === "light" || stored === "dark") return stored;
    return darkMQ.matches ? "dark" : "light";
  }

  function updateThemeButtonLabel() {
    if (!themeBtn) return;
    const current = getRenderedScheme();
    themeBtn.textContent = current === "dark" ? "☀ Modo Claro" : "🌙 Modo Escuro";
    themeBtn.setAttribute("aria-label", current === "dark" ? "Alternar para tema claro" : "Alternar para tema escuro");
  }

  if (themeBtn && metaScheme) {
    themeBtn.addEventListener("click", () => {
      const current = getRenderedScheme();
      const target = current === "dark" ? "light" : "dark";
      const systemScheme = darkMQ.matches ? "dark" : "light";
      try {
        if (target === systemScheme) {
          localStorage.removeItem("color-scheme");
          metaScheme.content = "light dark";
        } else {
          localStorage.setItem("color-scheme", target);
          metaScheme.content = target;
        }
      } catch {
        metaScheme.content = target;
      }
      updateThemeButtonLabel();
    });
    darkMQ.addEventListener("change", updateThemeButtonLabel);
    window.addEventListener("storage", (e) => {
      if (e.key === "color-scheme" && metaScheme) {
        metaScheme.content = e.newValue ?? "light dark";
        updateThemeButtonLabel();
      }
    });
    updateThemeButtonLabel();
  }

  // ---------- 2. Fallback Light-Dismiss para <dialog closedby="any"> ----------
  const modal = document.getElementById("detailDialog");
  if (modal && !("closedBy" in HTMLDialogElement.prototype)) {
    modal.addEventListener("click", (event) => {
      if (event.target !== modal) return;
      const rect = modal.getBoundingClientRect();
      const inside =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!inside) modal.close();
    });
  }

  // ---------- 3. Conversor Markdown Leve e Seguro ----------
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function cleanLatexMath(expr) {
    return expr
      .replace(/\\text\{([^}]*)\}/g, "$1")
      .replace(/\\mathbf\{([^}]*)\}/g, "$1")
      .replace(/\\bar\{x\}/g, "x̄")
      .replace(/\\Delta\s*/g, "Δ")
      .replace(/\\mu\s*/g, "µ")
      .replace(/\\beta/g, "β")
      .replace(/\\alpha/g, "α")
      .replace(/\\gamma/g, "γ")
      .replace(/\\kappa/g, "κ")
      .replace(/\\ge\b|\\geq\b/g, "≥")
      .replace(/\\le\b|\\leq\b/g, "≤")
      .replace(/\\pm\b/g, "±")
      .replace(/\\times\b/g, "×")
      .replace(/\\approx\b/g, "≈")
      .replace(/\\rightarrow\b/g, "→")
      .replace(/\\sim\b/g, "~")
      .replace(/\\left|\\right/g, "")
      .replace(/\\frac\{([^}]*)\}\{([^}]*)\}/g, "($1) / ($2)")
      .replace(/\^\{([^}]*)\}/g, "^$1")
      .replace(/_\{([^}]*)\}/g, "_$1");
  }

  function formatInline(raw) {
    let s = escapeHtml(raw);
    // Display/Inline math $...$
    s = s.replace(/\$([^$]+)\$/g, (_, m) => `<code>${cleanLatexMath(m)}</code>`);
    // Imagens ![alt](src)
    s = s.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img src="$2" alt="$1" loading="lazy">');
    // Links internos .md ou externos
    s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, href) => {
      if (href.endsWith(".md") || href.includes(".md#")) {
        const cleanFile = href.replace(/^\.\//, "").split("#")[0];
        return `<a href="#doc:${cleanFile}" class="internal-md-link" data-doc-path="${cleanFile}">${label}</a>`;
      }
      return `<a href="${href}" target="_blank" rel="noopener">${label}</a>`;
    });
    // Código inline
    s = s.replace(/`([^`]+)`/g, "<code>$1</code>");
    // Negrito e itálico
    s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    s = s.replace(/\*([^*]+)\*/g, "<em>$1</em>");
    return s;
  }

  function renderMarkdown(mdText, applyPopVars = false) {
    let text = mdText;
    if (applyPopVars) {
      const cfg = getPopConfig();
      if (cfg.lab) {
        text = text.replace(/\[SMS \/ LABORATÓRIO MUNICIPAL\]|\[NOME DO LABORATÓRIO MUNICIPAL\]|\[Laboratório Municipal\]/g, cfg.lab);
      }
      if (cfg.author) {
        text = text.replace(/\[Seu Nome\]/g, cfg.author);
      }
      if (cfg.crf) {
        text = text.replace(/\[00000\]/g, cfg.crf);
      }
      if (cfg.rt) {
        text = text.replace(/\[RT\]|\[Nome do RT\]/g, cfg.rt);
      }
    }

    // Bloco de equação $$...$$
    text = text.replace(/\$\$([\s\S]*?)\$\$/g, (_, eq) => {
      return `\n> **Fórmula:** \`${cleanLatexMath(eq.trim())}\`\n`;
    });

    const lines = text.replace(/\r\n/g, "\n").split("\n");
    const out = [];
    let i = 0;

    while (i < lines.length) {
      const line = lines[i];

      if (!line.trim()) {
        i++;
        continue;
      }

      // Linha horizontal
      if (/^---+$/.test(line.trim())) {
        out.push("<hr>");
        i++;
        continue;
      }

      // Cabeçalhos
      const hMatch = line.match(/^(#{1,4})\s+(.*)$/);
      if (hMatch) {
        const lvl = hMatch[1].length;
        out.push(`<h${lvl}>${formatInline(hMatch[2])}</h${lvl}>`);
        i++;
        continue;
      }

      // Tabelas GFM
      if (line.includes("|") && i + 1 < lines.length && /^\s*\|?[\s:-]+\|[\s|:-]*$/.test(lines[i + 1])) {
        const parseRow = (r) =>
          r.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((c) => c.trim());
        const headers = parseRow(line);
        i += 2;
        const rows = [];
        while (i < lines.length && lines[i].includes("|") && lines[i].trim() !== "") {
          rows.push(parseRow(lines[i]));
          i++;
        }
        let tbl = `<div tabindex="0" role="region" aria-label="Tabela técnica" class="table-wrapper"><table><thead><tr>`;
        headers.forEach((h) => { tbl += `<th>${formatInline(h.replace(/&lt;br&gt;|<br>/gi, " "))}</th>`; });
        tbl += `</tr></thead><tbody>`;
        rows.forEach((r) => {
          tbl += "<tr>";
          headers.forEach((_, idx) => {
            const cellRaw = (r[idx] || "").replace(/<br\s*\/?>/gi, " • ");
            tbl += `<td>${formatInline(cellRaw)}</td>`;
          });
          tbl += "</tr>";
        });
        tbl += `</tbody></table></div>`;
        out.push(tbl);
        continue;
      }

      // Blockquote
      if (line.trim().startsWith(">")) {
        const bqLines = [];
        while (i < lines.length && lines[i].trim().startsWith(">")) {
          bqLines.push(lines[i].trim().replace(/^>\s?/, ""));
          i++;
        }
        out.push(`<blockquote>${bqLines.map(formatInline).join("<br>")}</blockquote>`);
        continue;
      }

      // Lista não ordenada / checklist
      if (/^\s*[-*]\s+/.test(line)) {
        out.push("<ul>");
        while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) {
          let itemText = lines[i].replace(/^\s*[-*]\s+/, "");
          if (itemText.startsWith("[ ] ")) {
            out.push(`<li><label><input type="checkbox"> ${formatInline(itemText.slice(4))}</label></li>`);
          } else if (/^\[[xX]\] /.test(itemText)) {
            out.push(`<li><label><input type="checkbox" checked> ${formatInline(itemText.slice(4))}</label></li>`);
          } else {
            out.push(`<li>${formatInline(itemText)}</li>`);
          }
          i++;
        }
        out.push("</ul>");
        continue;
      }

      // Lista numerada
      if (/^\s*\d+\.\s+/.test(line)) {
        out.push("<ol>");
        while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
          out.push(`<li>${formatInline(lines[i].replace(/^\s*\d+\.\s+/, ""))}</li>`);
          i++;
        }
        out.push("</ol>");
        continue;
      }

      // Parágrafo comum
      const pLines = [];
      while (
        i < lines.length &&
        lines[i].trim() !== "" &&
        !/^(#{1,4}\s+|---+$|>\s*|\s*[-*]\s+|\s*\d+\.\s+)/.test(lines[i]) &&
        !(lines[i].includes("|") && i + 1 < lines.length && /^\s*\|?[\s:-]+\|/.test(lines[i + 1]))
      ) {
        pLines.push(lines[i]);
        i++;
      }
      out.push(`<p>${pLines.map(formatInline).join(" ")}</p>`);
    }

    return out.join("\n");
  }

  // ---------- 4. Navegação Entre Seções Principais ----------
  const navButtons = document.querySelectorAll(".nav-btn[data-view]");
  const sections = document.querySelectorAll(".view-section");

  function switchView(viewId) {
    sections.forEach((sec) => {
      sec.hidden = sec.id !== `view-${viewId}`;
    });
    navButtons.forEach((btn) => {
      if (btn.dataset.view === viewId) {
        btn.setAttribute("aria-current", "page");
      } else {
        btn.removeAttribute("aria-current");
      }
    });
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  navButtons.forEach((btn) => {
    btn.addEventListener("click", () => switchView(btn.dataset.view));
  });

  // ---------- 5. Leitor de Módulos de Estudo ----------
  const modulosDocs = docs.filter((d) => d.group === "modulos");
  const modListEl = document.getElementById("modulosList");
  const modContentEl = document.getElementById("moduloContent");
  const modTitleBar = document.getElementById("moduloPathBadge");
  let activeModulo = modulosDocs.find((d) => d.filename.startsWith("00_")) || modulosDocs[0];

  function openModulo(doc) {
    if (!doc) return;
    activeModulo = doc;
    modTitleBar.textContent = doc.path;
    modContentEl.innerHTML = renderMarkdown(doc.content, false);
    modListEl.querySelectorAll(".doc-item-btn").forEach((b) => {
      b.setAttribute("aria-current", b.dataset.id === doc.id ? "true" : "false");
    });
  }

  modulosDocs.forEach((doc) => {
    const li = document.createElement("li");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "doc-item-btn";
    btn.dataset.id = doc.id;
    btn.textContent = doc.filename === "README.md" ? "📌 Índice e Plano de 4 Semanas" : doc.title;
    btn.addEventListener("click", () => openModulo(doc));
    li.appendChild(btn);
    modListEl.appendChild(li);
  });
  if (activeModulo) openModulo(activeModulo);

  // Links internos entre arquivos .md e Zoom ao clicar em qualquer figura dos módulos
  document.addEventListener("click", (e) => {
    const mdImg = e.target.closest(".md-body img");
    if (mdImg && modal) {
      document.getElementById("dialogTitle").textContent = mdImg.alt || "Visualização Ampliada";
      document.getElementById("dialogBody").innerHTML = `
        <figure style="margin:0;text-align:center">
          <img src="${escapeHtml(mdImg.getAttribute("src"))}" alt="${escapeHtml(mdImg.alt || "")}" style="max-inline-size:100%;max-block-size:72svh;border-radius:0.6rem;border:1px solid var(--border)">
          <figcaption style="font-size:0.86rem;color:var(--muted);margin-top:0.6rem">${escapeHtml(mdImg.alt || "")}</figcaption>
        </figure>
      `;
      modal.showModal();
      return;
    }
    const link = e.target.closest(".internal-md-link");
    if (!link) return;
    e.preventDefault();
    const targetPath = link.dataset.docPath;
    const found = docs.find((d) => d.path === targetPath || d.filename === targetPath);
    if (found) {
      if (found.group === "modulos") {
        switchView("modulos");
        openModulo(found);
      } else {
        switchView("pops");
        openPopDoc(found);
      }
    }
  });

  // ---------- 6. POPs e Fichas Imprimíveis (RDC 978/2025) ----------
  const popsAndFichas = docs.filter((d) => d.group === "pops" || d.group === "fichas");
  const popListEl = document.getElementById("popsList");
  const popContentEl = document.getElementById("popContent");
  const popBadgeEl = document.getElementById("popPathBadge");
  let activePop = popsAndFichas[0];

  function getPopConfig() {
    try {
      return JSON.parse(localStorage.getItem("lac_pop_cfg") || "{}");
    } catch {
      return {};
    }
  }

  function openPopDoc(doc) {
    if (!doc) return;
    activePop = doc;
    popBadgeEl.textContent = doc.path;
    popContentEl.innerHTML = renderMarkdown(doc.content, true);
    popListEl.querySelectorAll(".doc-item-btn").forEach((b) => {
      b.setAttribute("aria-current", b.dataset.id === doc.id ? "true" : "false");
    });
  }

  popsAndFichas.forEach((doc) => {
    const li = document.createElement("li");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "doc-item-btn";
    btn.dataset.id = doc.id;
    const prefix = doc.group === "fichas" ? "📋 " : "📄 ";
    btn.textContent = prefix + doc.title.replace(/^POP-[A-Z]+-\d+\s+—\s+/, (m) => m);
    btn.addEventListener("click", () => openPopDoc(doc));
    li.appendChild(btn);
    popListEl.appendChild(li);
  });
  if (activePop) openPopDoc(activePop);

  // Salvar cabeçalho institucional personalizado dos POPs
  const popCfgInputs = ["cfgLabName", "cfgAuthorName", "cfgCrf", "cfgRtName"];
  const savedCfg = getPopConfig();
  if (document.getElementById("cfgLabName")) {
    document.getElementById("cfgLabName").value = savedCfg.lab || "";
    document.getElementById("cfgAuthorName").value = savedCfg.author || "";
    document.getElementById("cfgCrf").value = savedCfg.crf || "";
    document.getElementById("cfgRtName").value = savedCfg.rt || "";
  }
  document.getElementById("applyPopCfgBtn")?.addEventListener("click", () => {
    const cfg = {
      lab: document.getElementById("cfgLabName").value.trim(),
      author: document.getElementById("cfgAuthorName").value.trim(),
      crf: document.getElementById("cfgCrf").value.trim(),
      rt: document.getElementById("cfgRtName").value.trim()
    };
    try { localStorage.setItem("lac_pop_cfg", JSON.stringify(cfg)); } catch {}
    if (activePop) openPopDoc(activePop);
  });

  document.getElementById("printModuloBtn")?.addEventListener("click", () => window.print());
  document.getElementById("printPopBtn")?.addEventListener("click", () => window.print());

  // ---------- 7. Atlas Visual de Microscopia (com Modo Treino Cego + Zoom) ----------
  const atlasGrid = document.getElementById("atlasGrid");
  const atlasSearch = document.getElementById("atlasSearchInput");
  const blindToggle = document.getElementById("blindModeBtn");
  let atlasCat = "Todos";
  let blindMode = false;

  function urgencyBadgeClass(u) {
    if (u.includes("Crítico")) return "badge badge-crit";
    if (u.includes("Patológico")) return "badge badge-pat";
    return "badge badge-com";
  }

  function openAtlasModal(item) {
    if (!modal) return;
    document.getElementById("dialogTitle").textContent = item.name;
    const body = document.getElementById("dialogBody");
    body.innerHTML = `
      <p style="margin-top:0"><span class="${urgencyBadgeClass(item.urgency)}">${escapeHtml(item.urgency)}</span>
      <strong style="margin-left:0.5rem;font-size:0.86rem;color:var(--muted)">${escapeHtml(item.category)} • ${escapeHtml(item.stain)}</strong></p>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:1rem;margin-block:1rem">
        ${item.photo ? `<figure style="margin:0;text-align:center"><img src="${item.photo}" alt="${escapeHtml(item.name)}" style="max-inline-size:100%;max-block-size:300px;border-radius:0.6rem;border:1px solid var(--border)"><figcaption style="font-size:0.78rem;color:var(--muted);margin-top:0.35rem">Fotomicrografia Clínica Real (Wikimedia Commons / CDC)</figcaption></figure>` : ""}
        <figure style="margin:0;text-align:center"><div style="max-inline-size:320px;margin:0 auto">${item.svg}</div><figcaption style="font-size:0.78rem;color:var(--muted);margin-top:0.35rem">Esquema Didático de Identificação</figcaption></figure>
      </div>
      <h4 style="margin-bottom:0.35rem">Chaves Visuais ao Microscópio:</h4>
      <ul>${item.features.map((f) => `<li>${escapeHtml(f)}</li>`).join("")}</ul>
      <p><strong>⚠ Não confundir com:</strong> ${escapeHtml(item.dontConfuse)}</p>
      <p><strong>🩺 Significado Clínico e Laudo na UBS:</strong> ${escapeHtml(item.clinical)}</p>
    `;
    modal.showModal();
  }

  function renderAtlas() {
    const q = (atlasSearch?.value || "").trim().toLowerCase();
    atlasGrid.classList.toggle("blind-mode", blindMode);
    atlasGrid.innerHTML = "";

    const filtered = atlasItems.filter((item) => {
      const matchCat = atlasCat === "Todos" || item.category === atlasCat;
      const matchQ =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.clinical.toLowerCase().includes(q) ||
        item.subcategory.toLowerCase().includes(q) ||
        item.features.some((f) => f.toLowerCase().includes(q));
      return matchCat && matchQ;
    });

    filtered.forEach((item) => {
      const card = document.createElement("article");
      card.className = "atlas-card";
      card.innerHTML = `
        <div class="atlas-visuals ${item.photo ? "" : "single-visual"}">
          ${
            item.photo
              ? `<div class="atlas-photo-box">
                  <img src="${item.photo}" alt="Fotomicrografia de microscopia clínica" loading="lazy">
                  <span class="visual-tag">Foto Real</span>
                </div>`
              : ""
          }
          <div class="atlas-svg-box">
            ${item.svg}
            <span class="visual-tag">Esquema</span>
          </div>
        </div>
        <div class="atlas-body">
          <div>
            <span class="${urgencyBadgeClass(item.urgency)}">${escapeHtml(item.urgency)}</span>
            <span style="font-size:0.75rem;color:var(--muted);margin-left:0.35rem">${escapeHtml(item.category)} • ${escapeHtml(item.subcategory)}</span>
          </div>
          <h3 class="atlas-secret" style="margin:0.15rem 0;font-size:1.02rem">${escapeHtml(item.name)}</h3>
          <p style="margin:0;font-size:0.8rem;color:var(--muted)">${escapeHtml(item.stain)}</p>
          <p class="atlas-secret" style="margin:0.25rem 0;font-size:0.86rem">${escapeHtml(item.features[0])}</p>
          <div style="margin-top:auto;padding-top:0.5rem;display:flex;gap:0.45rem">
            <button type="button" class="btn detail-btn" style="flex:1;font-size:0.8rem">🔍 Ampliar & Diferenciais</button>
            ${blindMode ? `<button type="button" class="btn reveal-btn" style="font-size:0.8rem">👁 Revelar</button>` : ""}
          </div>
        </div>
      `;
      card.querySelector(".detail-btn").addEventListener("click", () => openAtlasModal(item));
      card.querySelector(".atlas-photo-box img")?.addEventListener("click", () => openAtlasModal(item));
      card.querySelector(".reveal-btn")?.addEventListener("click", () => card.classList.toggle("revealed"));
      atlasGrid.appendChild(card);
    });
  }

  document.querySelectorAll("[data-atlas-cat]").forEach((chip) => {
    chip.addEventListener("click", () => {
      atlasCat = chip.dataset.atlasCat;
      document.querySelectorAll("[data-atlas-cat]").forEach((c) =>
        c.setAttribute("aria-pressed", c === chip ? "true" : "false")
      );
      renderAtlas();
    });
  });

  atlasSearch?.addEventListener("input", renderAtlas);
  blindToggle?.addEventListener("click", () => {
    blindMode = !blindMode;
    blindToggle.setAttribute("aria-pressed", blindMode ? "true" : "false");
    blindToggle.textContent = blindMode ? "👁 Sair do Modo Treino Cego" : "🎯 Modo Treino Cego (Ocultar Nomes)";
    renderAtlas();
  });
  renderAtlas();

  // ---------- 8. Flashcards Interativos ----------
  let fcSector = "Todos";
  let fcIndex = 0;
  let masteredIds = new Set();
  try {
    masteredIds = new Set(JSON.parse(localStorage.getItem("lac_fc_mastered") || "[]"));
  } catch {}

  const fcQuestionEl = document.getElementById("fcQuestion");
  const fcAnswerEl = document.getElementById("fcAnswer");
  const fcCounterEl = document.getElementById("fcCounter");
  const fcSectorBadge = document.getElementById("fcSectorBadge");

  function getFilteredFlashcards() {
    return studyData.flashcards.filter((f) => fcSector === "Todos" || f.sector === fcSector);
  }

  function renderFlashcard() {
    const list = getFilteredFlashcards();
    if (!list.length) return;
    if (fcIndex >= list.length) fcIndex = 0;
    if (fcIndex < 0) fcIndex = list.length - 1;
    const item = list[fcIndex];
    const isMastered = masteredIds.has(item.id);
    fcSectorBadge.textContent = `${item.sector} ${isMastered ? "• ✓ Dominado" : ""}`;
    fcCounterEl.textContent = `Cartão ${fcIndex + 1} de ${list.length} (${masteredIds.size}/${studyData.flashcards.length} dominados)`;
    fcQuestionEl.textContent = item.q;
    fcAnswerEl.textContent = item.a;
    fcAnswerEl.hidden = true;
  }

  document.getElementById("fcFlipBtn")?.addEventListener("click", () => {
    fcAnswerEl.hidden = !fcAnswerEl.hidden;
  });
  document.getElementById("fcPrevBtn")?.addEventListener("click", () => {
    fcIndex--;
    renderFlashcard();
  });
  document.getElementById("fcNextBtn")?.addEventListener("click", () => {
    fcIndex++;
    renderFlashcard();
  });
  document.getElementById("fcMasterBtn")?.addEventListener("click", () => {
    const list = getFilteredFlashcards();
    if (!list.length) return;
    const item = list[fcIndex];
    if (masteredIds.has(item.id)) masteredIds.delete(item.id);
    else masteredIds.add(item.id);
    try { localStorage.setItem("lac_fc_mastered", JSON.stringify([...masteredIds])); } catch {}
    fcIndex++;
    renderFlashcard();
  });

  const fcChipBar = document.getElementById("fcChipBar");
  if (fcChipBar) {
    const sectors = ["Todos", ...new Set(studyData.flashcards.map((f) => f.sector))];
    sectors.forEach((sec) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "chip";
      b.textContent = sec;
      b.setAttribute("aria-pressed", sec === "Todos" ? "true" : "false");
      b.addEventListener("click", () => {
        fcSector = sec;
        fcIndex = 0;
        fcChipBar.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-pressed", c === b ? "true" : "false"));
        renderFlashcard();
      });
      fcChipBar.appendChild(b);
    });
    renderFlashcard();
  }

  // ---------- 9. Simulados de Casos Clínicos de Bancada ----------
  const casesContainer = document.getElementById("casesContainer");
  const scoreBadge = document.getElementById("quizScoreBadge");
  let answeredCases = 0;
  let correctCases = 0;

  function renderCases() {
    if (!casesContainer) return;
    casesContainer.innerHTML = "";
    answeredCases = 0;
    correctCases = 0;
    scoreBadge.textContent = `Acertos: 0 / ${studyData.cases.length}`;

    studyData.cases.forEach((c) => {
      const box = document.createElement("article");
      box.className = "card-box";
      box.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;margin-bottom:0.4rem">
          <span class="badge badge-pat">${escapeHtml(c.sector)}</span>
        </div>
        <h3 style="margin:0.2rem 0 0.5rem">${escapeHtml(c.title)}</h3>
        <p style="margin-top:0">${escapeHtml(c.scenario)}</p>
        <p><strong>${escapeHtml(c.question)}</strong></p>
        <div class="options-wrap"></div>
        <div class="case-feedback fc-answer" hidden></div>
      `;
      const optsWrap = box.querySelector(".options-wrap");
      const feedback = box.querySelector(".case-feedback");

      c.options.forEach((optText, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "quiz-option";
        btn.textContent = optText;
        btn.addEventListener("click", () => {
          optsWrap.querySelectorAll("button").forEach((b, bIdx) => {
            b.disabled = true;
            if (bIdx === c.correct) b.classList.add("correct");
          });
          answeredCases++;
          if (idx === c.correct) {
            correctCases++;
            feedback.innerHTML = `<strong>✓ Conduta Perfeita!</strong> ${escapeHtml(c.explanation)}`;
          } else {
            btn.classList.add("wrong");
            feedback.innerHTML = `<strong>✗ Atenção na Bancada:</strong> ${escapeHtml(c.explanation)}`;
          }
          feedback.hidden = false;
          scoreBadge.textContent = `Acertos: ${correctCases} / ${answeredCases} respondidos (Total: ${studyData.cases.length})`;
        });
        optsWrap.appendChild(btn);
      });
      casesContainer.appendChild(box);
    });
  }
  renderCases();
  document.getElementById("resetCasesBtn")?.addEventListener("click", renderCases);

  // ---------- 10. Calculadoras Diárias de Bancada ----------
  // 10.1 CKD-EPI 2021 (Sem Raça)
  document.getElementById("btnCalcCkd")?.addEventListener("click", () => {
    const cr = parseFloat(document.getElementById("ckdCr").value);
    const age = parseFloat(document.getElementById("ckdAge").value);
    const sex = document.getElementById("ckdSex").value;
    const out = document.getElementById("outCkd");
    if (!cr || cr <= 0 || !age || age < 18) {
      out.innerHTML = "Informe Creatinina (> 0 mg/dL) e Idade ≥ 18 anos (CKD-EPI 2021 aplica-se a adultos).";
      return;
    }
    const kappa = sex === "F" ? 0.7 : 0.9;
    const alpha = sex === "F" ? -0.241 : -0.302;
    const femMult = sex === "F" ? 1.012 : 1.0;
    const ratio = cr / kappa;
    const tfg = 142 * Math.pow(Math.min(ratio, 1), alpha) * Math.pow(Math.max(ratio, 1), -1.2) * Math.pow(0.9938, age) * femMult;
    let stage = "G1 (≥ 90 — Normal ou elevada)";
    if (tfg < 15) stage = "G5 (< 15 — Falência renal)";
    else if (tfg < 30) stage = "G4 (15–29 — Redução grave)";
    else if (tfg < 45) stage = "G3b (30–44 — Redução moderada a grave)";
    else if (tfg < 60) stage = "G3a (45–59 — Redução leve a moderada)";
    else if (tfg < 90) stage = "G2 (60–89 — Discretamente reduzida)";
    out.innerHTML = `<strong>TFGe (CKD-EPI 2021): ${tfg.toFixed(1)} mL/min/1,73 m²</strong><br>Estágio KDIGO: ${stage}`;
  });

  // 10.2 Perfil Lipídico (Não-HDL, Martin/Hopkins aproximado e Friedewald)
  document.getElementById("btnCalcLip")?.addEventListener("click", () => {
    const ct = parseFloat(document.getElementById("lipCt").value);
    const hdl = parseFloat(document.getElementById("lipHdl").value);
    const tg = parseFloat(document.getElementById("lipTg").value);
    const out = document.getElementById("outLip");
    if (!ct || !hdl || !tg) {
      out.textContent = "Preencha Colesterol Total, HDL-C e Triglicérides.";
      return;
    }
    const nonHdl = ct - hdl;
    // Fator ajustável aproximado inspirado na matriz Martin/Hopkins por faixas de TG e Não-HDL
    let factor = 5.0;
    if (tg < 100) factor = nonHdl < 100 ? 4.5 : 4.2;
    else if (tg < 150) factor = nonHdl < 100 ? 5.2 : 4.9;
    else if (tg < 200) factor = nonHdl < 100 ? 5.8 : (nonHdl < 160 ? 5.4 : 5.1);
    else if (tg < 300) factor = nonHdl < 100 ? 6.8 : (nonHdl < 160 ? 6.1 : 5.7);
    else if (tg <= 400) factor = nonHdl < 100 ? 8.0 : (nonHdl < 160 ? 7.0 : 6.4);
    else factor = nonHdl < 130 ? 9.2 : 7.8;

    const ldlMartin = ct - hdl - tg / factor;
    const ldlFried = tg <= 400 ? (ct - hdl - tg / 5).toFixed(0) + " mg/dL" : "Inviável (TG > 400)";
    let alertMsg = "";
    if (tg >= 880) alertMsg = "<br><strong style='color:var(--danger)'>⚠ ALERTA CRÍTICO: TG ≥ 880–1.000 mg/dL — Risco de Pancreatite Aguda! Conferir aspecto leitoso do soro!</strong>";
    else if (tg > 440) alertMsg = "<br><strong>Nota:</strong> Se coletado sem jejum (TG > 440 mg/dL), sugerir nova coleta com jejum de 12h.";

    out.innerHTML = `<strong>Colesterol Não-HDL: ${nonHdl.toFixed(0)} mg/dL</strong><br>
      <strong>LDL-C (Martin/Hopkins est., fator ${factor.toFixed(1)}): ${Math.max(0, ldlMartin).toFixed(0)} mg/dL</strong><br>
      LDL-C (Friedewald legado): ${ldlFried}${alertMsg}`;
  });

  // 10.3 Correção Hematológica (Eritroblastos e Plaquetas no Citrato)
  document.getElementById("btnCalcHem")?.addEventListener("click", () => {
    const wbc = parseFloat(document.getElementById("hemWbc").value) || 0;
    const nrbc = parseFloat(document.getElementById("hemNrbc").value) || 0;
    const pltCit = parseFloat(document.getElementById("hemPltCit").value) || 0;
    const out = document.getElementById("outHem");
    const parts = [];
    if (wbc > 0) {
      const corrWbc = (wbc * 100) / (100 + nrbc);
      parts.push(`<strong>Leucócitos Corrigidos: ${Math.round(corrWbc).toLocaleString("pt-BR")} /µL</strong> (${nrbc} eritroblastos/100 WBC)`);
    }
    if (pltCit > 0) {
      parts.push(`<strong>Plaquetas Corrigidas (Citrato × 1,1): ${Math.round(pltCit * 1.1).toLocaleString("pt-BR")} /µL</strong>`);
    }
    out.innerHTML = parts.length ? parts.join("<br>") : "Informe a leucometria + eritroblastos e/ou plaquetas medidas no tubo de Citrato.";
  });

  // 10.4 Coagulação (INR e Ajuste de Citrato para Ht > 55%)
  document.getElementById("btnCalcCoag")?.addEventListener("click", () => {
    const tpPac = parseFloat(document.getElementById("coagTpPac").value) || 0;
    const tpNorm = parseFloat(document.getElementById("coagTpNorm").value) || 0;
    const isi = parseFloat(document.getElementById("coagIsi").value) || 1.0;
    const ht = parseFloat(document.getElementById("coagHt").value) || 0;
    const volTube = parseFloat(document.getElementById("coagVol").value) || 2.7;
    const out = document.getElementById("outCoag");
    const res = [];
    if (tpPac > 0 && tpNorm > 0) {
      const inr = Math.pow(tpPac / tpNorm, isi);
      const warn = inr > 4.5 ? " <strong style='color:var(--danger)'>(VALOR CRÍTICO > 4,5 — Notificar!)</strong>" : "";
      res.push(`<strong>INR Calculado: ${inr.toFixed(2)}</strong>${warn}`);
    }
    if (ht > 55) {
      const cNeeded = 0.00185 * (100 - ht) * volTube;
      const cOrig = volTube / 9;
      const removeVol = Math.max(0, cOrig - cNeeded);
      res.push(`<strong>Ht ${ht}% (> 55%):</strong> Manter ${cNeeded.toFixed(2)} mL de citrato no tubo de ${volTube} mL (retirar ~${removeVol.toFixed(2)} mL de citrato assepticamente).`);
    } else if (ht > 0) {
      res.push(`Ht ${ht}% ≤ 55%: Não requer ajuste de volume de citrato.`);
    }
    out.innerHTML = res.length ? res.join("<br>") : "Preencha TP paciente + TP normal + ISI ou Hematócrito.";
  });

  // 10.5 Diluição Bioquímica & Glicemia Média Estimada (HbA1c)
  document.getElementById("btnCalcDil")?.addEventListener("click", () => {
    const vSample = parseFloat(document.getElementById("dilSample").value) || 0;
    const vDil = parseFloat(document.getElementById("dilSaline").value) || 0;
    const rawRead = parseFloat(document.getElementById("dilRead").value) || 0;
    const a1c = parseFloat(document.getElementById("dilA1c").value) || 0;
    const out = document.getElementById("outDil");
    const lines = [];
    if (vSample > 0 && vDil >= 0) {
      const factor = (vSample + vDil) / vSample;
      lines.push(`<strong>Fator de Diluição: 1:${factor.toFixed(1).replace(".0", "")} (Multiplicar por ${factor.toFixed(2)})</strong>`);
      if (rawRead > 0) {
        lines.push(`<strong>Resultado Final Corrigido: ${(rawRead * factor).toFixed(1)}</strong>`);
      }
    }
    if (a1c > 0) {
      const gme = 28.7 * a1c - 46.7;
      lines.push(`<strong>Glicemia Média Estimada (HbA1c ${a1c}%): ${gme.toFixed(0)} mg/dL</strong>`);
    }
    out.innerHTML = lines.length ? lines.join("<br>") : "Informe volumes da diluição e/ou HbA1c (%).";
  });

  // 10.6 Urocultura Quantitativa (UFC/mL)
  document.getElementById("btnCalcUro")?.addEventListener("click", () => {
    const loopFactor = parseFloat(document.getElementById("uroLoop").value);
    const cols = parseFloat(document.getElementById("uroCols").value);
    const out = document.getElementById("outUro");
    if (isNaN(cols) || cols < 0) {
      out.textContent = "Informe o número de colônias contadas na placa.";
      return;
    }
    const ufc = cols * loopFactor;
    let interp = "Abaixo de 10.000 UFC/mL (geralmente colonização/contaminação em jato médio).";
    if (ufc >= 100000) interp = "≥ 100.000 UFC/mL: ITU confirmada (se cultura pura) → Identificar + Antibiograma BrCAST!";
    else if (ufc >= 10000) interp = "10.000 a 99.000 UFC/mL: Valorizar se cultura pura + piúria/sintomas, gestante (S. agalactiae em qualquer contagem!), homem ou criança.";
    out.innerHTML = `<strong>Contagem: ${ufc.toLocaleString("pt-BR")} UFC/mL</strong><br>${interp}`;
  });

  // 10.7 Técnicas Manuais (VHS Ajustado por Idade, Neubauer Leucócitos 1:20 e Reticulócitos)
  document.getElementById("btnCalcMan")?.addEventListener("click", () => {
    const age = parseFloat(document.getElementById("manAge").value) || 0;
    const sex = document.getElementById("manSex").value;
    const neuSum = parseFloat(document.getElementById("manNeuWbc").value) || 0;
    const retCount = parseFloat(document.getElementById("manRet").value) || 0;
    const out = document.getElementById("outMan");
    const lines = [];
    if (age > 0) {
      let maxVhs = sex === "F" ? 20 : 15;
      if (age >= 50) maxVhs = sex === "F" ? (age + 10) / 2 : age / 2;
      lines.push(`<strong>Limite Superior Esperado do VHS (1ªh — Miller): até ${Math.round(maxVhs)} mm/h</strong>`);
    }
    if (neuSum > 0) {
      lines.push(`<strong>Neubauer Leucócitos (Soma ${neuSum} × 50): ${(neuSum * 50).toLocaleString("pt-BR")} /µL</strong>`);
    }
    if (retCount > 0) {
      lines.push(`<strong>Reticulócitos: ${(retCount / 10).toFixed(1)}%</strong> (${retCount} contados em 1.000 hemácias)`);
    }
    out.innerHTML = lines.length ? lines.join("<br>") : "Preencha ao menos um dos campos (Idade p/ VHS, Soma Neubauer ou Reticulócitos).";
  });

  // ---------- 11. Busca Global Rápida ----------
  const globalSearch = document.getElementById("globalSearchInput");
  globalSearch?.addEventListener("keydown", (e) => {
    if (e.key !== "Enter") return;
    const q = globalSearch.value.trim().toLowerCase();
    if (!q) return;
    const hitDoc = docs.find(
      (d) => d.title.toLowerCase().includes(q) || d.content.toLowerCase().includes(q)
    );
    if (hitDoc) {
      if (hitDoc.group === "modulos") {
        switchView("modulos");
        openModulo(hitDoc);
      } else {
        switchView("pops");
        openPopDoc(hitDoc);
      }
      return;
    }
    switchView("atlas");
    if (atlasSearch) {
      atlasSearch.value = globalSearch.value.trim();
      renderAtlas();
    }
  });
})();
