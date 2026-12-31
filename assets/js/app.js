// Portal LAC — Lógica Principal (Leitor MD/POPs, Busca Global, Atlas/Quiz, Flashcards, Simulados, Timers e Calculadoras)
(() => {
  "use strict";

  const docs = window.LAC_DOCS_BUNDLE || [];
  const atlasItems = window.LAC_ATLAS_ITEMS || [];
  const studyData = window.LAC_STUDY_DATA || { flashcards: [], cases: [] };

  // ---------- 0. Utilitários Gerais ----------
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function norm(str) {
    return String(str || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();
  }

  function slugify(str) {
    return norm(str)
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "secao";
  }

  function safeUrl(url) {
    const trimmed = String(url || "").trim();
    if (/^(javascript|data|vbscript):/i.test(trimmed)) return "#";
    return escapeHtml(trimmed);
  }

  function renderPictureHtml(src, alt, extraAttrs = 'loading="lazy" decoding="async"', altIsEscaped = false) {
    const cleanSrc = String(src || "").trim();
    const altAttr = altIsEscaped ? String(alt || "") : escapeHtml(alt || "");
    const imgTag = `<img src="${safeUrl(cleanSrc)}" alt="${altAttr}"${extraAttrs ? " " + extraAttrs : ""}>`;
    if (/^(?:\.\/)?assets\/.+\.jpg$/i.test(cleanSrc)) {
      const webpSrc = cleanSrc.replace(/\.jpg$/i, ".webp");
      return `<picture><source srcset="${safeUrl(webpSrc)}" type="image/webp">${imgTag}</picture>`;
    }
    return imgTag;
  }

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
  const searchDialog = document.getElementById("searchDialog");

  function attachLightDismissFallback(dlg) {
    if (!dlg || "closedBy" in HTMLDialogElement.prototype) return;
    dlg.addEventListener("click", (event) => {
      if (event.target !== dlg) return;
      const rect = dlg.getBoundingClientRect();
      const inside =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!inside) dlg.close();
    });
  }
  attachLightDismissFallback(modal);
  attachLightDismissFallback(searchDialog);

  // ---------- 3. Conversor Markdown Completo (Listas Aninhadas, Código, IDs e Checklists) ----------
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
    s = s.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, (_, alt, src) => renderPictureHtml(src, alt, 'loading="lazy" decoding="async"', true));
    // Links internos .md ou externos
    s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, href) => {
      if (href.endsWith(".md") || href.includes(".md#")) {
        const cleanFile = href.replace(/^\.\//, "").split("#")[0];
        return `<a href="#doc:${escapeHtml(cleanFile)}" class="internal-md-link" data-doc-path="${escapeHtml(cleanFile)}">${label}</a>`;
      }
      return `<a href="${safeUrl(href)}" target="_blank" rel="noopener">${label}</a>`;
    });
    // Código inline
    s = s.replace(/`([^`]+)`/g, "<code>$1</code>");
    // Negrito e itálico (permite *itálico* dentro de **negrito**)
    s = s.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
    s = s.replace(/\*([^*]+)\*/g, "<em>$1</em>");
    return s;
  }

  function getPopConfig() {
    try {
      return JSON.parse(localStorage.getItem("lac_pop_cfg") || "{}");
    } catch {
      return {};
    }
  }

  function applyPopPlaceholders(text) {
    const cfg = getPopConfig();
    if (cfg.lab) {
      text = text.replace(
        /\[(SMS\s*\/\s*LABORATÓRIO MUNICIPAL|NOME DO LABORATÓRIO MUNICIPAL|Nome do Laboratório Municipal|Laboratório Municipal)\]/gi,
        cfg.lab
      );
    }
    if (cfg.author) {
      text = text.replace(/\[Seu Nome\]/gi, cfg.author);
    }
    if (cfg.revisor) {
      text = text.replace(/\[(Revisão|Coordenação\s*\/\s*Equipe)\]/gi, cfg.revisor);
    }
    if (cfg.rt) {
      text = text.replace(/\[(RT|Nome do RT)\]/gi, cfg.rt);
    }
    const rawCrf = (cfg.crf || "").trim();
    const rawUf = (cfg.cityUf || "").trim().toUpperCase();
    const crfHasUf = /[-/]\s*[A-Za-z]{2}$/.test(rawCrf);
    const crfDisplay = rawCrf
      ? (rawUf && !crfHasUf ? `${rawCrf}-${rawUf}` : rawCrf)
      : "";

    if (cfg.rt || cfg.author || crfDisplay) {
      const person = cfg.rt || cfg.author || "[Nome]";
      const combined = crfDisplay ? `${person} — CRF ${crfDisplay}` : person;
      text = text.replace(/\[Nome\s*\/\s*CRF\]/gi, combined);
    }
    if (rawUf) {
      text = text.replace(/CRF\/\[UF\]/gi, `CRF/${rawUf}`);
    } else if (crfHasUf) {
      text = text.replace(/CRF\/\[UF\]/gi, "CRF");
    }
    if (rawCrf) {
      // Usa apenas o número quando a UF já aparece imediatamente antes (ex.: CRF/SP: [00000])
      text = text.replace(/(CRF\/[A-Z]{2}:?\*{0,2}\s*`?)\[00000\]/gi, `$1${rawCrf}`);
      text = text.replace(/\[00000\]/g, crfDisplay);
    }
    if (cfg.vigencia) {
      text = text
        .replace(/`?\[MM\/2026\]`?\s*a\s*`?\[MM\/2028\]`?/gi, cfg.vigencia)
        .replace(/`?\[MM\/AAAA\]`?\s*a\s*`?\[MM\/AAAA\]`?/gi, cfg.vigencia);
    }
    return text;
  }

  function parseListLine(line) {
    const expanded = line.replace(/\t/g, "  ");
    const ulMatch = expanded.match(/^(\s*)[-*]\s+(.*)$/);
    if (ulMatch) return { indent: ulMatch[1].length, ordered: false, content: ulMatch[2] };
    const olMatch = expanded.match(/^(\s*)\d+\.\s+(.*)$/);
    if (olMatch) return { indent: olMatch[1].length, ordered: true, content: olMatch[2] };
    return null;
  }

  function parseListBlock(lines, startIdx, baseIndent, isOrdered, state) {
    const tag = isOrdered ? "ol" : "ul";
    const parts = [`<${tag}>`];
    let i = startIdx;

    while (i < lines.length) {
      const rawLine = lines[i];
      if (!rawLine.trim()) {
        // Avança linha em branco apenas se o próximo bloco não-vazio continuar esta lista ou sublista
        let j = i + 1;
        while (j < lines.length && !lines[j].trim()) j++;
        if (j < lines.length) {
          const nextItem = parseListLine(lines[j]);
          if (nextItem && (nextItem.indent > baseIndent || (nextItem.indent === baseIndent && nextItem.ordered === isOrdered))) {
            i = j;
            continue;
          }
        }
        break;
      }

      const item = parseListLine(rawLine);
      if (!item) break;
      if (item.indent < baseIndent) break;
      if (item.indent === baseIndent && item.ordered !== isOrdered) break;
      if (item.indent > baseIndent) {
        // Sublista órfã (sem item pai aberto): anexa ao nível atual
        const sub = parseListBlock(lines, i, item.indent, item.ordered, state);
        parts.push(`<li>${sub.html}</li>`);
        i = sub.nextIdx;
        continue;
      }

      const itemText = item.content;
      let liInner = "";
      if (!isOrdered && (itemText.startsWith("[ ] ") || /^\[[xX]\] /.test(itemText))) {
        const defaultChecked = /^\[[xX]\] /.test(itemText);
        const chkIdx = state.chkCount++;
        const key = `lac_chk_${state.docId}_${chkIdx}`;
        let isChecked = defaultChecked;
        try {
          const saved = localStorage.getItem(key);
          if (saved === "1") isChecked = true;
          else if (saved === "0") isChecked = false;
        } catch {}
        liInner = `<label><input type="checkbox" data-chk-key="${escapeHtml(key)}"${isChecked ? " checked" : ""}> ${formatInline(itemText.slice(4))}</label>`;
      } else {
        liInner = formatInline(itemText);
      }

      i++;

      // Consome sublistas indentadas diretamente dentro deste <li>
      const subBlocks = [];
      while (i < lines.length) {
        let j = i;
        while (j < lines.length && !lines[j].trim()) j++;
        if (j >= lines.length) break;
        const nextItem = parseListLine(lines[j]);
        if (nextItem && nextItem.indent > baseIndent) {
          const sub = parseListBlock(lines, j, nextItem.indent, nextItem.ordered, state);
          subBlocks.push(sub.html);
          i = sub.nextIdx;
        } else {
          break;
        }
      }

      parts.push(`<li>${liInner}${subBlocks.join("")}</li>`);
    }

    parts.push(`</${tag}>`);
    return { html: parts.join(""), nextIdx: i };
  }

  function stripMarkdownPlain(mdText) {
    return String(mdText || "")
      .replace(/```[\s\S]*?```/g, " ")
      .replace(/!\[[^\]]*\]\([^)]+\)/g, " ")
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .replace(/[#>*_`~$]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function renderMarkdown(mdText, opts = {}) {
    const { applyPopVars = false, docId = "" } = opts;
    let text = String(mdText || "");
    if (applyPopVars) {
      text = applyPopPlaceholders(text);
    }

    // Bloco de equação $$...$$
    text = text.replace(/\$\$([\s\S]*?)\$\$/g, (_, eq) => {
      return `\n> **Fórmula:** \`${cleanLatexMath(eq.trim())}\`\n`;
    });

    const lines = text.replace(/\r\n/g, "\n").split("\n");
    const out = [];
    const headings = [];
    const usedIds = new Map();
    const state = { docId: docId || "doc", chkCount: 0 };
    let i = 0;

    while (i < lines.length) {
      const line = lines[i];

      if (!line.trim()) {
        i++;
        continue;
      }

      // Bloco de código cercado ```...```
      const fenceMatch = line.trim().match(/^```([a-zA-Z0-9_-]*)\s*$/);
      if (fenceMatch) {
        const lang = fenceMatch[1];
        const codeLines = [];
        i++;
        while (i < lines.length && !/^```\s*$/.test(lines[i].trim())) {
          codeLines.push(lines[i]);
          i++;
        }
        if (i < lines.length) i++;
        const langClass = lang ? ` class="language-${escapeHtml(lang)}"` : "";
        out.push(`<pre role="region" aria-label="Código" tabindex="0"><code${langClass}>${escapeHtml(codeLines.join("\n"))}</code></pre>`);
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
        const rawTitle = hMatch[2].trim();
        let idAttr = "";
        if (lvl === 2 || lvl === 3) {
          const base = slugify(stripMarkdownPlain(rawTitle));
          const count = usedIds.get(base) || 0;
          usedIds.set(base, count + 1);
          const id = count === 0 ? `${state.docId}-${base}` : `${state.docId}-${base}-${count}`;
          idAttr = ` id="${escapeHtml(id)}"`;
          headings.push({ level: lvl, id, text: stripMarkdownPlain(rawTitle) });
        }
        out.push(`<h${lvl}${idAttr}>${formatInline(rawTitle)}</h${lvl}>`);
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
        headers.forEach((h) => { tbl += `<th>${formatInline(h.replace(/&lt;br&gt;|<br\s*\/?>/gi, " "))}</th>`; });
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

      // Lista ordenada ou não ordenada (com suporte a aninhamento real)
      const listInfo = parseListLine(line);
      if (listInfo) {
        const block = parseListBlock(lines, i, listInfo.indent, listInfo.ordered, state);
        out.push(block.html);
        i = block.nextIdx;
        continue;
      }

      // Parágrafo comum
      const pLines = [];
      while (
        i < lines.length &&
        lines[i].trim() !== "" &&
        !/^(#{1,4}\s+|---+$|```|>\s*)/.test(lines[i].trim()) &&
        !parseListLine(lines[i]) &&
        !(lines[i].includes("|") && i + 1 < lines.length && /^\s*\|?[\s:-]+\|/.test(lines[i + 1]))
      ) {
        pLines.push(lines[i]);
        i++;
      }
      out.push(`<p>${pLines.map(formatInline).join(" ")}</p>`);
    }

    return { html: out.join("\n"), headings, hasCheckboxes: state.chkCount > 0 };
  }

  // ---------- 4. Destaque de Texto (CSS Custom Highlight API + Fallback <mark>) ----------
  const clearHighlightBtn = document.getElementById("clearHighlightBtn");
  const clearPopHighlightBtn = document.getElementById("clearPopHighlightBtn");

  function clearSearchHighlights() {
    if (window.CSS && CSS.highlights) {
      CSS.highlights.clear();
    }
    document.querySelectorAll("mark.search-hit").forEach((m) => {
      const parent = m.parentNode;
      if (!parent) return;
      parent.replaceChild(document.createTextNode(m.textContent), m);
      parent.normalize();
    });
    if (clearHighlightBtn) clearHighlightBtn.hidden = true;
    if (clearPopHighlightBtn) clearPopHighlightBtn.hidden = true;
  }

  function findNormMatches(text, normTerm) {
    // Mapeia cada índice da string normalizada (sem acentos, minúscula) para índices UTF-16 originais
    let normStr = "";
    const idxMap = [];
    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      const base = ch.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
      for (let k = 0; k < base.length; k++) {
        normStr += base[k];
        idxMap.push(i);
      }
    }
    const hits = [];
    if (!normTerm) return hits;
    let from = 0;
    while (from < normStr.length) {
      const pos = normStr.indexOf(normTerm, from);
      if (pos === -1) break;
      const start = idxMap[pos];
      const lastPos = pos + normTerm.length - 1;
      let end = (idxMap[lastPos] ?? start) + 1;
      while (end < text.length && /[\u0300-\u036f]/.test(text[end])) end++;
      hits.push([start, end]);
      from = pos + normTerm.length;
    }
    return hits;
  }

  function highlightTermInContainer(containerEl, rawTerm, targetBtn) {
    clearSearchHighlights();
    const term = String(rawTerm || "").trim();
    const normTerm = norm(term);
    if (!containerEl || !normTerm) return false;

    const walker = document.createTreeWalker(containerEl, NodeFilter.SHOW_TEXT);
    const textNodes = [];
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
      if (n.textContent && n.textContent.trim().length > 0) textNodes.push(n);
    }

    let firstScrollTarget = null;

    if (window.CSS && CSS.highlights && typeof Highlight === "function") {
      const ranges = [];
      for (const textNode of textNodes) {
        const hits = findNormMatches(textNode.textContent, normTerm);
        for (const [start, end] of hits) {
          try {
            const range = new Range();
            range.setStart(textNode, start);
            range.setEnd(textNode, end);
            ranges.push(range);
            if (!firstScrollTarget && textNode.parentElement) {
              firstScrollTarget = textNode.parentElement;
            }
          } catch {}
        }
      }
      if (ranges.length) {
        CSS.highlights.set("search-results", new Highlight(...ranges));
        if (targetBtn) targetBtn.hidden = false;
        firstScrollTarget?.scrollIntoView({ behavior: "smooth", block: "center" });
        return true;
      }
      return false;
    }

    // Fallback seguro usando <mark class="search-hit"> + DocumentFragment
    let foundAny = false;
    for (const textNode of textNodes) {
      const text = textNode.textContent;
      const hits = findNormMatches(text, normTerm);
      if (!hits.length) continue;
      foundAny = true;
      const frag = document.createDocumentFragment();
      let last = 0;
      for (const [start, end] of hits) {
        if (start > last) frag.append(text.slice(last, start));
        const mark = document.createElement("mark");
        mark.className = "search-hit";
        mark.textContent = text.slice(start, end);
        frag.append(mark);
        if (!firstScrollTarget) firstScrollTarget = mark;
        last = end;
      }
      if (last < text.length) frag.append(text.slice(last));
      textNode.replaceWith(frag);
    }
    if (foundAny) {
      if (targetBtn) targetBtn.hidden = false;
      firstScrollTarget?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    return foundAny;
  }

  clearHighlightBtn?.addEventListener("click", clearSearchHighlights);
  clearPopHighlightBtn?.addEventListener("click", clearSearchHighlights);

  // ---------- 5. Navegação Principal e Roteamento por Hash ----------
  const navButtons = document.querySelectorAll(".nav-btn[data-view]");
  const sections = document.querySelectorAll(".view-section");
  let currentView = "modulos";
  let ignoreHashChange = false;

  function setAppHash(hashStr) {
    const clean = hashStr.startsWith("#") ? hashStr : `#${hashStr}`;
    if (location.hash === clean) return;
    ignoreHashChange = true;
    try {
      history.pushState(null, "", clean);
    } catch {
      location.hash = clean;
    }
    setTimeout(() => { ignoreHashChange = false; }, 0);
  }

  function switchView(viewId, opts = {}) {
    const { updateHash = true, docId = null, keepScroll = false } = opts;
    const valid = [...sections].some((s) => s.id === `view-${viewId}`);
    if (!valid) viewId = "modulos";
    currentView = viewId;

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
    if (updateHash) {
      const targetHash = docId ? `${viewId}/${docId}` : viewId;
      setAppHash(targetHash);
    }
    if (!keepScroll) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }

  navButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const v = btn.dataset.view;
      if (v === "modulos" && activeModulo) switchView(v, { docId: activeModulo.id });
      else if (v === "pops" && activePop) switchView(v, { docId: activePop.id });
      else switchView(v);
    });
  });

  // ---------- 6. Leitor de Módulos de Estudo (TOC + Checklists Persistentes) ----------
  const modulosDocs = docs.filter((d) => d.group === "modulos");
  const modListEl = document.getElementById("modulosList");
  const modContentEl = document.getElementById("moduloContent");
  const modTitleBar = document.getElementById("moduloPathBadge");
  const moduloTocWrap = document.getElementById("moduloTocWrap");
  const moduloTocList = document.getElementById("moduloTocList");
  const resetChecklistBtn = document.getElementById("resetChecklistBtn");
  let activeModulo = modulosDocs.find((d) => d.filename.startsWith("00_")) || modulosDocs[0];

  function populateToc(headings) {
    if (!moduloTocWrap || !moduloTocList) return;
    moduloTocList.innerHTML = "";
    if (!headings.length) {
      moduloTocWrap.hidden = true;
      return;
    }
    headings.forEach((h) => {
      const li = document.createElement("li");
      li.className = h.level === 3 ? "toc-item-h3" : "toc-item-h2";
      const a = document.createElement("a");
      a.className = "toc-link";
      a.href = `#${h.id}`;
      a.textContent = h.text;
      a.addEventListener("click", (e) => {
        e.preventDefault();
        const target = document.getElementById(h.id);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
      li.appendChild(a);
      moduloTocList.appendChild(li);
    });
    moduloTocWrap.hidden = false;
  }

  function openModulo(doc, opts = {}) {
    if (!doc) return;
    const { updateHash = true } = opts;
    clearSearchHighlights();
    activeModulo = doc;
    modTitleBar.textContent = doc.path;
    const rendered = renderMarkdown(doc.content, { applyPopVars: false, docId: doc.id });
    modContentEl.innerHTML = rendered.html;
    populateToc(rendered.headings);
    if (resetChecklistBtn) resetChecklistBtn.hidden = !rendered.hasCheckboxes;
    modListEl.querySelectorAll(".doc-item-btn").forEach((b) => {
      b.setAttribute("aria-current", b.dataset.id === doc.id ? "true" : "false");
    });
    if (updateHash) setAppHash(`modulos/${doc.id}`);
  }

  modulosDocs.forEach((doc) => {
    const li = document.createElement("li");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "doc-item-btn";
    btn.dataset.id = doc.id;
    btn.textContent = doc.filename === "README.md" ? "📌 Índice e Plano de 4 Semanas" : doc.title;
    btn.addEventListener("click", () => {
      switchView("modulos", { updateHash: false });
      openModulo(doc, { updateHash: true });
    });
    li.appendChild(btn);
    modListEl.appendChild(li);
  });

  // Persistência de Checklists
  function handleChecklistChange(e) {
    const chk = e.target;
    if (!(chk instanceof HTMLInputElement) || chk.type !== "checkbox" || !chk.dataset.chkKey) return;
    try {
      localStorage.setItem(chk.dataset.chkKey, chk.checked ? "1" : "0");
    } catch {}
  }
  modContentEl?.addEventListener("change", handleChecklistChange);

  resetChecklistBtn?.addEventListener("click", () => {
    if (!modContentEl) return;
    modContentEl.querySelectorAll('input[type="checkbox"][data-chk-key]').forEach((chk) => {
      chk.checked = false;
      try { localStorage.removeItem(chk.dataset.chkKey); } catch {}
    });
  });

  // Links internos entre arquivos .md e Zoom ao clicar em qualquer figura dos módulos
  document.addEventListener("click", (e) => {
    const mdImg = e.target.closest(".md-body img");
    if (mdImg && modal) {
      document.getElementById("dialogTitle").textContent = mdImg.alt || "Visualização Ampliada";
      document.getElementById("dialogBody").innerHTML = `
        <figure style="margin:0;text-align:center">
          ${renderPictureHtml(mdImg.getAttribute("src"), mdImg.alt || "", 'style="max-inline-size:100%;max-block-size:72svh;border-radius:0.6rem;border:1px solid var(--border)"')}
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
        switchView("modulos", { updateHash: false });
        openModulo(found, { updateHash: true });
      } else {
        switchView("pops", { updateHash: false });
        openPopDoc(found, { updateHash: true });
      }
    }
  });

  // ---------- 7. POPs e Fichas Imprimíveis (RDC 978/2025) ----------
  const popsAndFichas = docs.filter((d) => d.group === "pops" || d.group === "fichas");
  const popListEl = document.getElementById("popsList");
  const popContentEl = document.getElementById("popContent");
  const popBadgeEl = document.getElementById("popPathBadge");
  let activePop = popsAndFichas[0];

  function openPopDoc(doc, opts = {}) {
    if (!doc) return;
    const { updateHash = true } = opts;
    clearSearchHighlights();
    activePop = doc;
    popBadgeEl.textContent = doc.path;
    const rendered = renderMarkdown(doc.content, { applyPopVars: true, docId: doc.id });
    popContentEl.innerHTML = rendered.html;
    popListEl.querySelectorAll(".doc-item-btn").forEach((b) => {
      b.setAttribute("aria-current", b.dataset.id === doc.id ? "true" : "false");
    });
    if (updateHash) setAppHash(`pops/${doc.id}`);
  }

  popsAndFichas.forEach((doc) => {
    const li = document.createElement("li");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "doc-item-btn";
    btn.dataset.id = doc.id;
    const prefix = doc.group === "fichas" ? "📋 " : "📄 ";
    btn.textContent = prefix + doc.title;
    btn.addEventListener("click", () => {
      switchView("pops", { updateHash: false });
      openPopDoc(doc, { updateHash: true });
    });
    li.appendChild(btn);
    popListEl.appendChild(li);
  });

  popContentEl?.addEventListener("change", handleChecklistChange);

  const cfgFieldMap = {
    lab: "cfgLabName",
    author: "cfgAuthorName",
    crf: "cfgCrf",
    cityUf: "cfgCityUf",
    revisor: "cfgRevisor",
    rt: "cfgRtName",
    vigencia: "cfgVigencia"
  };

  function syncPopConfigInputs() {
    const saved = getPopConfig();
    Object.entries(cfgFieldMap).forEach(([k, id]) => {
      const el = document.getElementById(id);
      if (el) el.value = saved[k] || "";
    });
  }
  syncPopConfigInputs();

  document.getElementById("applyPopCfgBtn")?.addEventListener("click", () => {
    const cfg = {};
    Object.entries(cfgFieldMap).forEach(([k, id]) => {
      cfg[k] = (document.getElementById(id)?.value || "").trim();
    });
    try { localStorage.setItem("lac_pop_cfg", JSON.stringify(cfg)); } catch {}
    if (activePop) openPopDoc(activePop, { updateHash: false });
  });

  document.getElementById("clearPopCfgBtn")?.addEventListener("click", () => {
    try { localStorage.removeItem("lac_pop_cfg"); } catch {}
    syncPopConfigInputs();
    if (activePop) openPopDoc(activePop, { updateHash: false });
  });

  document.getElementById("printModuloBtn")?.addEventListener("click", () => window.print());
  document.getElementById("printPopBtn")?.addEventListener("click", () => window.print());

  // ---------- 8. Atlas Visual de Microscopia (Modo Treino Cego Corrigido + Quiz de Lâmina) ----------
  const atlasGrid = document.getElementById("atlasGrid");
  const atlasSearch = document.getElementById("atlasSearchInput");
  const blindToggle = document.getElementById("blindModeBtn");
  const quizToggle = document.getElementById("atlasQuizToggleBtn");
  const quizStage = document.getElementById("atlasQuizStage");
  let atlasCat = "Todos";
  let blindMode = false;
  let quizMode = false;

  const atlasQuizState = {
    score: 0,
    attempts: 0,
    streak: 0,
    current: null,
    options: [],
    answered: false,
    lastId: null
  };

  function urgencyBadgeClass(u) {
    if (u.includes("Crítico")) return "badge badge-crit";
    if (u.includes("Patológico")) return "badge badge-pat";
    return "badge badge-com";
  }

  function shuffleArray(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function openPhotoZoomOnly(src, titleText) {
    if (!modal) return;
    document.getElementById("dialogTitle").textContent = titleText || "Fotomicrografia";
    document.getElementById("dialogBody").innerHTML = `
      <figure style="margin:0;text-align:center">
        ${renderPictureHtml(src, titleText || "Fotomicrografia", 'style="max-inline-size:100%;max-block-size:74svh;border-radius:0.6rem;border:1px solid var(--border)"')}
      </figure>
    `;
    modal.showModal();
  }

  function openAtlasModal(item) {
    if (!modal) return;
    document.getElementById("dialogTitle").textContent = item.name;
    const body = document.getElementById("dialogBody");
    body.innerHTML = `
      <p style="margin-top:0"><span class="${urgencyBadgeClass(item.urgency)}">${escapeHtml(item.urgency)}</span>
      <strong style="margin-left:0.5rem;font-size:0.86rem;color:var(--muted)">${escapeHtml(item.category)} • ${escapeHtml(item.stain)}</strong></p>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:1rem;margin-block:1rem">
        ${item.photo ? `<figure style="margin:0;text-align:center">${renderPictureHtml(item.photo, item.name, 'style="max-inline-size:100%;max-block-size:300px;border-radius:0.6rem;border:1px solid var(--border)"')}<figcaption style="font-size:0.78rem;color:var(--muted);margin-top:0.35rem">Fotomicrografia Clínica Real (Wikimedia Commons / CDC)</figcaption></figure>` : ""}
        <figure style="margin:0;text-align:center"><div style="max-inline-size:320px;margin:0 auto">${item.svg}</div><figcaption style="font-size:0.78rem;color:var(--muted);margin-top:0.35rem">Esquema Didático de Identificação</figcaption></figure>
      </div>
      <h4 style="margin-bottom:0.35rem">Chaves Visuais ao Microscópio:</h4>
      <ul>${item.features.map((f) => `<li>${escapeHtml(f)}</li>`).join("")}</ul>
      <p><strong>⚠ Não confundir com:</strong> ${escapeHtml(item.dontConfuse)}</p>
      <p><strong>🩺 Significado Clínico e Laudo na UBS:</strong> ${escapeHtml(item.clinical)}</p>
    `;
    modal.showModal();
  }

  function updateAtlasCounts() {
    document.querySelectorAll("[data-atlas-cat]").forEach((chip) => {
      const cat = chip.dataset.atlasCat;
      const count = cat === "Todos" ? atlasItems.length : atlasItems.filter((it) => it.category === cat).length;
      if (cat === "Todos") chip.textContent = `Todos (${count})`;
      else if (cat === "Hematologia") chip.innerHTML = `<span aria-hidden="true">🩸</span> Hematologia (${count})`;
      else if (cat === "Urinálise") chip.innerHTML = `<span aria-hidden="true">🧪</span> Urinálise (${count})`;
      else if (cat === "Parasitologia") chip.innerHTML = `<span aria-hidden="true">🦠</span> Exames de Fezes (${count})`;
    });
  }
  updateAtlasCounts();

  function renderAtlas() {
    const q = norm(atlasSearch?.value || "");
    atlasGrid.classList.toggle("blind-mode", blindMode);
    atlasGrid.innerHTML = "";

    const filtered = atlasItems.filter((item) => {
      const matchCat = atlasCat === "Todos" || item.category === atlasCat;
      const matchQ =
        !q ||
        norm(item.name).includes(q) ||
        norm(item.clinical).includes(q) ||
        norm(item.subcategory).includes(q) ||
        item.features.some((f) => norm(f).includes(q));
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
                  ${renderPictureHtml(item.photo, blindMode ? "Fotomicrografia oculta para treino" : item.name, 'loading="lazy" decoding="async"')}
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
            <span style="font-size:0.75rem;color:var(--muted)">${escapeHtml(item.category)}</span>
            <span class="atlas-meta-secret">
              <span class="${urgencyBadgeClass(item.urgency)}" style="margin-left:0.35rem">${escapeHtml(item.urgency)}</span>
              <span style="font-size:0.75rem;color:var(--muted);margin-left:0.3rem">• ${escapeHtml(item.subcategory)}</span>
            </span>
          </div>
          <h3 class="atlas-secret" style="margin:0.15rem 0;font-size:1.02rem">${escapeHtml(item.name)}</h3>
          <p style="margin:0;font-size:0.8rem;color:var(--muted)">${escapeHtml(item.stain)}</p>
          <p class="atlas-secret" style="margin:0.25rem 0;font-size:0.86rem">${escapeHtml(item.features[0])}</p>
          <div style="margin-top:auto;padding-top:0.5rem;display:flex;gap:0.45rem">
            <button type="button" class="btn detail-btn" style="flex:1;font-size:0.8rem">🔍 Ampliar &amp; Diferenciais</button>
            ${blindMode ? `<button type="button" class="btn reveal-btn" style="font-size:0.8rem">👁 Revelar</button>` : ""}
          </div>
        </div>
      `;
      card.querySelector(".detail-btn").addEventListener("click", () => {
        if (blindMode && !card.classList.contains("revealed")) {
          card.classList.add("revealed");
        }
        openAtlasModal(item);
      });
      card.querySelector(".atlas-photo-box img")?.addEventListener("click", () => {
        if (blindMode && !card.classList.contains("revealed")) {
          openPhotoZoomOnly(item.photo, "Fotomicrografia (Modo Treino Cego)");
        } else {
          openAtlasModal(item);
        }
      });
      card.querySelector(".reveal-btn")?.addEventListener("click", () => card.classList.toggle("revealed"));
      atlasGrid.appendChild(card);
    });
  }

  function pickAtlasQuizQuestion() {
    let pool = atlasItems.filter((it) => it.photo && (atlasCat === "Todos" || it.category === atlasCat));
    if (pool.length < 4) pool = atlasItems.filter((it) => it.photo);
    const candidates = pool.filter((it) => it.id !== atlasQuizState.lastId);
    const targetPool = candidates.length ? candidates : pool;
    const chosen = targetPool[Math.floor(Math.random() * targetPool.length)];
    atlasQuizState.current = chosen;
    atlasQuizState.lastId = chosen.id;
    atlasQuizState.answered = false;

    const sameCatOthers = pool.filter((it) => it.id !== chosen.id && it.category === chosen.category);
    const anyOthers = atlasItems.filter((it) => it.id !== chosen.id && it.category !== chosen.category);
    const dcNorm = norm(chosen.dontConfuse);

    // Prioriza distratores da mesma categoria mencionados em dontConfuse
    const preferred = sameCatOthers.filter((it) => {
      const baseName = norm(it.name).split("(")[0].trim().split(" ")[0];
      return baseName.length >= 4 && dcNorm.includes(baseName);
    });
    const distractorCandidates = [...preferred, ...shuffleArray(sameCatOthers.filter((it) => !preferred.includes(it))), ...shuffleArray(anyOthers)];
    const distractors = [];
    for (const d of distractorCandidates) {
      if (distractors.length >= 3) break;
      if (!distractors.some((x) => x.id === d.id)) distractors.push(d);
    }
    atlasQuizState.options = shuffleArray([chosen, ...distractors]);
    renderAtlasQuiz();
  }

  function renderAtlasQuiz() {
    if (!quizStage) return;
    if (!quizMode) {
      quizStage.hidden = true;
      atlasGrid.hidden = false;
      return;
    }
    atlasGrid.hidden = true;
    quizStage.hidden = false;
    const item = atlasQuizState.current;
    if (!item) {
      pickAtlasQuizQuestion();
      return;
    }

    quizStage.innerHTML = `
      <div class="fc-meta">
        <div>
          <span class="badge badge-pat">${escapeHtml(item.category)}</span>
          <span style="margin-left:0.5rem;font-size:0.84rem;color:var(--muted)">${escapeHtml(item.stain)}</span>
        </div>
        <div class="toolbar-actions">
          <strong>Acertos: ${atlasQuizState.score} / ${atlasQuizState.attempts}</strong>
          <span class="badge badge-com">Sequência: ${atlasQuizState.streak}</span>
        </div>
      </div>
      <div class="quiz-photo-frame">
        ${renderPictureHtml(item.photo, "Fotomicrografia para identificação", 'id="atlasQuizPhoto" decoding="async"')}
      </div>
      <p style="margin:0 0 0.75rem;font-weight:700">Qual estrutura está representada nesta fotomicrografia?</p>
      <div id="atlasQuizOptions"></div>
      <div id="atlasQuizFeedback" class="fc-answer" hidden></div>
      <div style="display:flex;justify-content:flex-end;gap:0.5rem;margin-top:1rem">
        <button type="button" id="atlasQuizNextBtn" class="btn btn-primary">Próxima Lâmina ➡</button>
      </div>
    `;

    quizStage.querySelector("#atlasQuizPhoto")?.addEventListener("click", () => {
      openPhotoZoomOnly(item.photo, atlasQuizState.answered ? item.name : "Fotomicrografia (Quiz de Lâmina)");
    });

    const optsEl = quizStage.querySelector("#atlasQuizOptions");
    const fbEl = quizStage.querySelector("#atlasQuizFeedback");

    atlasQuizState.options.forEach((opt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-option";
      btn.textContent = opt.name;
      btn.addEventListener("click", () => {
        if (atlasQuizState.answered) return;
        atlasQuizState.answered = true;
        atlasQuizState.attempts++;
        const isCorrect = opt.id === item.id;
        if (isCorrect) {
          atlasQuizState.score++;
          atlasQuizState.streak++;
        } else {
          atlasQuizState.streak = 0;
        }
        optsEl.querySelectorAll("button").forEach((b, idx) => {
          b.disabled = true;
          if (atlasQuizState.options[idx].id === item.id) b.classList.add("correct");
          else if (b === btn && !isCorrect) b.classList.add("wrong");
        });
        fbEl.innerHTML = `
          <p style="margin-top:0"><strong>${isCorrect ? "✓ Excelente identificação!" : `✗ Era: ${escapeHtml(item.name)}`}</strong></p>
          <p style="margin:0.35rem 0"><strong>⚠ Não confundir com:</strong> ${escapeHtml(item.dontConfuse)}</p>
          <p style="margin:0.35rem 0"><strong>🩺 Significado clínico:</strong> ${escapeHtml(item.clinical)}</p>
          <div class="quiz-svg-reveal">${item.svg}</div>
        `;
        fbEl.hidden = false;
        const metaRight = quizStage.querySelector(".fc-meta .toolbar-actions");
        if (metaRight) {
          metaRight.innerHTML = `<strong>Acertos: ${atlasQuizState.score} / ${atlasQuizState.attempts}</strong><span class="badge badge-com">Sequência: ${atlasQuizState.streak}</span>`;
        }
      });
      optsEl.appendChild(btn);
    });

    quizStage.querySelector("#atlasQuizNextBtn")?.addEventListener("click", pickAtlasQuizQuestion);
  }

  document.querySelectorAll("[data-atlas-cat]").forEach((chip) => {
    chip.addEventListener("click", () => {
      atlasCat = chip.dataset.atlasCat;
      document.querySelectorAll("[data-atlas-cat]").forEach((c) =>
        c.setAttribute("aria-pressed", c === chip ? "true" : "false")
      );
      if (quizMode) pickAtlasQuizQuestion();
      else renderAtlas();
    });
  });

  atlasSearch?.addEventListener("input", renderAtlas);

  blindToggle?.addEventListener("click", () => {
    if (quizMode) {
      quizMode = false;
      quizToggle?.setAttribute("aria-pressed", "false");
      if (quizStage) quizStage.hidden = true;
      atlasGrid.hidden = false;
    }
    blindMode = !blindMode;
    blindToggle.setAttribute("aria-pressed", blindMode ? "true" : "false");
    blindToggle.innerHTML = blindMode
      ? `<span aria-hidden="true">👁</span> Sair do Modo Cego`
      : `<span aria-hidden="true">🎯</span> Modo Treino Cego`;
    renderAtlas();
  });

  quizToggle?.addEventListener("click", () => {
    quizMode = !quizMode;
    quizToggle.setAttribute("aria-pressed", quizMode ? "true" : "false");
    if (quizMode) {
      pickAtlasQuizQuestion();
    } else {
      renderAtlasQuiz();
      renderAtlas();
    }
  });

  renderAtlas();

  // ---------- 9. Flashcards Interativos (Pendentes, Embaralhar e Atalhos) ----------
  let fcSector = "Todos";
  let fcUnmasteredOnly = false;
  let fcIndex = 0;
  let fcOrder = studyData.flashcards.map((f) => f.id);
  let masteredIds = new Set();
  try {
    masteredIds = new Set(JSON.parse(localStorage.getItem("lac_fc_mastered") || "[]"));
  } catch {}

  const fcQuestionEl = document.getElementById("fcQuestion");
  const fcAnswerEl = document.getElementById("fcAnswer");
  const fcCounterEl = document.getElementById("fcCounter");
  const fcSectorBadge = document.getElementById("fcSectorBadge");
  const fcFlipBtn = document.getElementById("fcFlipBtn");
  const fcMasterBtn = document.getElementById("fcMasterBtn");

  function getFilteredFlashcards() {
    const byId = new Map(studyData.flashcards.map((f) => [f.id, f]));
    return fcOrder
      .map((id) => byId.get(id))
      .filter(Boolean)
      .filter((f) => (fcSector === "Todos" || f.sector === fcSector) && (!fcUnmasteredOnly || !masteredIds.has(f.id)));
  }

  function renderFlashcard() {
    const list = getFilteredFlashcards();
    if (!list.length) {
      fcSectorBadge.textContent = fcSector;
      fcCounterEl.textContent = `${masteredIds.size}/${studyData.flashcards.length} dominados`;
      fcQuestionEl.textContent = fcUnmasteredOnly
        ? "🎉 Todos os cartões deste setor foram dominados!"
        : "Nenhum cartão disponível neste filtro.";
      fcAnswerEl.hidden = true;
      if (fcFlipBtn) fcFlipBtn.disabled = true;
      if (fcMasterBtn) fcMasterBtn.disabled = true;
      return;
    }
    if (fcFlipBtn) fcFlipBtn.disabled = false;
    if (fcMasterBtn) fcMasterBtn.disabled = false;
    if (fcIndex >= list.length) fcIndex = 0;
    if (fcIndex < 0) fcIndex = list.length - 1;
    const item = list[fcIndex];
    const isMastered = masteredIds.has(item.id);
    fcSectorBadge.textContent = `${item.sector}${isMastered ? " • ✓ Dominado" : ""}`;
    fcCounterEl.textContent = `Cartão ${fcIndex + 1} de ${list.length} (${masteredIds.size}/${studyData.flashcards.length} dominados)`;
    fcQuestionEl.textContent = item.q;
    fcAnswerEl.textContent = item.a;
    fcAnswerEl.hidden = true;
    if (fcMasterBtn) {
      fcMasterBtn.innerHTML = isMastered
        ? `<span aria-hidden="true">↺</span> Desmarcar`
        : `<span aria-hidden="true">✓</span> Marcar Dominado`;
    }
  }

  function toggleCurrentMastered() {
    const list = getFilteredFlashcards();
    if (!list.length) return;
    const item = list[fcIndex];
    if (masteredIds.has(item.id)) masteredIds.delete(item.id);
    else masteredIds.add(item.id);
    try { localStorage.setItem("lac_fc_mastered", JSON.stringify([...masteredIds])); } catch {}
    if (!fcUnmasteredOnly) fcIndex++;
    renderFlashcard();
  }

  fcFlipBtn?.addEventListener("click", () => {
    if (!fcFlipBtn.disabled) fcAnswerEl.hidden = !fcAnswerEl.hidden;
  });
  document.getElementById("fcPrevBtn")?.addEventListener("click", () => { fcIndex--; renderFlashcard(); });
  document.getElementById("fcNextBtn")?.addEventListener("click", () => { fcIndex++; renderFlashcard(); });
  fcMasterBtn?.addEventListener("click", toggleCurrentMastered);

  document.getElementById("fcUnmasteredOnlyBtn")?.addEventListener("click", (e) => {
    fcUnmasteredOnly = !fcUnmasteredOnly;
    e.currentTarget.setAttribute("aria-pressed", fcUnmasteredOnly ? "true" : "false");
    fcIndex = 0;
    renderFlashcard();
  });

  document.getElementById("fcShuffleBtn")?.addEventListener("click", () => {
    fcOrder = shuffleArray(fcOrder);
    fcIndex = 0;
    renderFlashcard();
  });

  document.getElementById("fcResetMasteredBtn")?.addEventListener("click", () => {
    masteredIds.clear();
    try { localStorage.removeItem("lac_fc_mastered"); } catch {}
    fcIndex = 0;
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

  // ---------- 10. Simulados de Casos Clínicos (Filtro por Setor + Persistência) ----------
  const casesContainer = document.getElementById("casesContainer");
  const casesChipBar = document.getElementById("casesChipBar");
  const casesSubtitle = document.getElementById("casesSubtitle");
  const scoreBadge = document.getElementById("quizScoreBadge");
  let casesSector = "Todos";
  let savedAnswers = {};
  try {
    savedAnswers = JSON.parse(localStorage.getItem("lac_cases_answers") || "{}") || {};
  } catch {
    savedAnswers = {};
  }

  if (casesSubtitle) {
    casesSubtitle.textContent = `${studyData.cases.length} situações reais críticas que derrubam quem está voltando à rotina.`;
  }

  function updateCasesScoreBadge() {
    if (!scoreBadge) return;
    let answered = 0;
    let correct = 0;
    studyData.cases.forEach((c) => {
      if (Object.prototype.hasOwnProperty.call(savedAnswers, c.id)) {
        answered++;
        if (savedAnswers[c.id] === c.correct) correct++;
      }
    });
    scoreBadge.textContent = `Acertos: ${correct} / ${answered} respondidos (Total: ${studyData.cases.length})`;
  }

  function renderCases() {
    if (!casesContainer) return;
    casesContainer.innerHTML = "";
    const list = studyData.cases.filter((c) => casesSector === "Todos" || c.sector === casesSector);
    updateCasesScoreBadge();

    list.forEach((c) => {
      const box = document.createElement("article");
      box.className = "card-box";
      box.id = `case-card-${c.id}`;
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
      const alreadyAnswered = Object.prototype.hasOwnProperty.call(savedAnswers, c.id);
      const chosenIdx = alreadyAnswered ? savedAnswers[c.id] : null;

      function applyAnswerVisual(selectedIdx) {
        optsWrap.querySelectorAll("button").forEach((b, bIdx) => {
          b.disabled = true;
          if (bIdx === c.correct) b.classList.add("correct");
          else if (bIdx === selectedIdx && selectedIdx !== c.correct) b.classList.add("wrong");
        });
        if (selectedIdx === c.correct) {
          feedback.innerHTML = `<strong>✓ Conduta Perfeita!</strong> ${escapeHtml(c.explanation)}`;
        } else {
          feedback.innerHTML = `<strong>✗ Atenção na Bancada:</strong> ${escapeHtml(c.explanation)}`;
        }
        feedback.hidden = false;
      }

      c.options.forEach((optText, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "quiz-option";
        btn.textContent = optText;
        btn.addEventListener("click", () => {
          savedAnswers[c.id] = idx;
          try { localStorage.setItem("lac_cases_answers", JSON.stringify(savedAnswers)); } catch {}
          applyAnswerVisual(idx);
          updateCasesScoreBadge();
        });
        optsWrap.appendChild(btn);
      });

      if (alreadyAnswered) {
        applyAnswerVisual(chosenIdx);
      }
      casesContainer.appendChild(box);
    });
  }

  if (casesChipBar) {
    const sectors = ["Todos", ...new Set(studyData.cases.map((c) => c.sector))];
    sectors.forEach((sec) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "chip";
      b.textContent = sec;
      b.setAttribute("aria-pressed", sec === "Todos" ? "true" : "false");
      b.addEventListener("click", () => {
        casesSector = sec;
        casesChipBar.querySelectorAll(".chip").forEach((ch) => ch.setAttribute("aria-pressed", ch === b ? "true" : "false"));
        renderCases();
      });
      casesChipBar.appendChild(b);
    });
  }
  renderCases();

  document.getElementById("resetCasesBtn")?.addEventListener("click", () => {
    savedAnswers = {};
    try { localStorage.removeItem("lac_cases_answers"); } catch {}
    renderCases();
  });

  // ---------- 11. Cronômetros Múltiplos de Bancada ----------
  const activeTimersList = document.getElementById("activeTimersList");
  let benchTimers = [];
  try {
    benchTimers = JSON.parse(localStorage.getItem("lac_bench_timers") || "[]") || [];
  } catch {
    benchTimers = [];
  }

  function saveTimers() {
    try { localStorage.setItem("lac_bench_timers", JSON.stringify(benchTimers)); } catch {}
  }

  function playTimerBeep() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      [0, 0.28, 0.56].forEach((offset) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = 880;
        gain.gain.value = 0.14;
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + offset);
        osc.stop(ctx.currentTime + offset + 0.18);
      });
    } catch {}
  }

  function formatMMSS(sec) {
    const s = Math.max(0, Math.ceil(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  function addBenchTimer(label, minutes) {
    const totalSec = Math.max(10, Math.round(minutes * 60));
    benchTimers.push({
      id: `t-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      label: label || `Cronômetro (${minutes} min)`,
      totalSec,
      remainingSec: totalSec,
      running: true,
      endAtMs: Date.now() + totalSec * 1000,
      notified: false
    });
    saveTimers();
    renderBenchTimers();
  }

  function renderBenchTimers() {
    if (!activeTimersList) return;
    if (!benchTimers.length) {
      activeTimersList.innerHTML = `<p class="section-subtitle" style="margin:0">Nenhum cronômetro ativo. Clique em um atalho acima para iniciar.</p>`;
      return;
    }
    activeTimersList.innerHTML = "";
    const now = Date.now();
    benchTimers.forEach((t) => {
      if (t.running && t.endAtMs) {
        t.remainingSec = Math.max(0, (t.endAtMs - now) / 1000);
        if (t.remainingSec <= 0) {
          t.running = false;
          if (!t.notified) {
            t.notified = true;
            playTimerBeep();
          }
          saveTimers();
        }
      }
      const done = t.remainingSec <= 0;
      const pct = Math.min(100, Math.max(0, ((t.totalSec - t.remainingSec) / t.totalSec) * 100));
      const el = document.createElement("div");
      el.className = `timer-item${done ? " timer-done" : ""}`;
      el.innerHTML = `
        <div class="timer-item-top">
          <strong style="font-size:0.86rem">${escapeHtml(t.label)}</strong>
          <span class="timer-readout">${done ? "TEMPO!" : formatMMSS(t.remainingSec)}</span>
        </div>
        <progress max="100" value="${pct.toFixed(1)}" aria-label="Progresso de ${escapeHtml(t.label)}"></progress>
        <div class="timer-item-actions">
          ${!done ? `<button type="button" class="btn timer-toggle-btn">${t.running ? "⏸ Pausar" : "▶ Retomar"}</button>` : ""}
          <button type="button" class="btn timer-remove-btn">✕ Remover</button>
        </div>
      `;
      el.querySelector(".timer-toggle-btn")?.addEventListener("click", () => {
        if (t.running) {
          t.remainingSec = Math.max(0, (t.endAtMs - Date.now()) / 1000);
          t.running = false;
          t.endAtMs = null;
        } else {
          t.running = true;
          t.endAtMs = Date.now() + t.remainingSec * 1000;
        }
        saveTimers();
        renderBenchTimers();
      });
      el.querySelector(".timer-remove-btn")?.addEventListener("click", () => {
        benchTimers = benchTimers.filter((x) => x.id !== t.id);
        saveTimers();
        renderBenchTimers();
      });
      activeTimersList.appendChild(el);
    });
  }

  document.querySelectorAll(".timer-preset-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const customLbl = (document.getElementById("timerLabelInput")?.value || "").trim();
      const base = btn.dataset.presetLabel;
      const mins = parseFloat(btn.dataset.presetMin);
      addBenchTimer(customLbl ? `${base} — ${customLbl}` : base, mins);
      const lblInput = document.getElementById("timerLabelInput");
      if (lblInput) lblInput.value = "";
    });
  });

  document.getElementById("btnAddCustomTimer")?.addEventListener("click", () => {
    const mins = parseFloat(document.getElementById("timerCustomMin")?.value);
    const lbl = (document.getElementById("timerLabelInput")?.value || "").trim();
    if (!mins || mins <= 0) return;
    addBenchTimer(lbl || `Timer ${mins} min`, mins);
    document.getElementById("timerLabelInput").value = "";
    document.getElementById("timerCustomMin").value = "";
  });

  renderBenchTimers();
  setInterval(() => {
    if (benchTimers.some((t) => t.running)) renderBenchTimers();
  }, 1000);

  // ---------- 12. Calculadoras Diárias de Bancada (1 a 9) ----------
  // 12.1 Matriz Oficial Martin/Hopkins 180 Células (Martin et al., JAMA 2013)
  const MARTIN_180_TABLE = [
    { maxTg: 49,  f: [3.5, 3.4, 3.3, 3.3, 3.2, 3.1] },
    { maxTg: 56,  f: [4.0, 3.9, 3.7, 3.6, 3.6, 3.4] },
    { maxTg: 61,  f: [4.3, 4.1, 4.0, 3.9, 3.8, 3.6] },
    { maxTg: 66,  f: [4.5, 4.3, 4.1, 4.0, 3.9, 3.9] },
    { maxTg: 71,  f: [4.7, 4.4, 4.3, 4.2, 4.1, 3.9] },
    { maxTg: 75,  f: [4.8, 4.6, 4.4, 4.2, 4.2, 4.1] },
    { maxTg: 79,  f: [4.9, 4.6, 4.5, 4.3, 4.3, 4.2] },
    { maxTg: 83,  f: [5.0, 4.8, 4.6, 4.4, 4.3, 4.2] },
    { maxTg: 87,  f: [5.1, 4.8, 4.6, 4.5, 4.4, 4.3] },
    { maxTg: 92,  f: [5.2, 4.9, 4.7, 4.6, 4.4, 4.3] },
    { maxTg: 96,  f: [5.3, 5.0, 4.8, 4.7, 4.5, 4.4] },
    { maxTg: 100, f: [5.4, 5.1, 4.8, 4.7, 4.5, 4.3] },
    { maxTg: 105, f: [5.5, 5.2, 5.0, 4.7, 4.6, 4.5] },
    { maxTg: 110, f: [5.6, 5.3, 5.0, 4.8, 4.6, 4.5] },
    { maxTg: 115, f: [5.7, 5.4, 5.1, 4.9, 4.7, 4.5] },
    { maxTg: 120, f: [5.8, 5.5, 5.2, 5.0, 4.8, 4.6] },
    { maxTg: 126, f: [6.0, 5.5, 5.3, 5.0, 4.8, 4.6] },
    { maxTg: 132, f: [6.1, 5.7, 5.3, 5.1, 4.9, 4.7] },
    { maxTg: 138, f: [6.2, 5.8, 5.4, 5.2, 5.0, 4.7] },
    { maxTg: 146, f: [6.3, 5.9, 5.6, 5.3, 5.0, 4.8] },
    { maxTg: 154, f: [6.5, 6.0, 5.7, 5.4, 5.1, 4.8] },
    { maxTg: 163, f: [6.7, 6.2, 5.8, 5.4, 5.2, 4.9] },
    { maxTg: 173, f: [6.8, 6.3, 5.9, 5.5, 5.3, 5.0] },
    { maxTg: 185, f: [7.0, 6.5, 6.0, 5.7, 5.4, 5.1] },
    { maxTg: 201, f: [7.3, 6.7, 6.2, 5.8, 5.5, 5.2] },
    { maxTg: 220, f: [7.6, 6.9, 6.4, 6.0, 5.6, 5.3] },
    { maxTg: 247, f: [8.0, 7.2, 6.6, 6.2, 5.9, 5.4] },
    { maxTg: 292, f: [8.5, 7.6, 7.0, 6.5, 6.1, 5.6] },
    { maxTg: 399, f: [9.5, 8.3, 7.5, 7.0, 6.5, 5.9] },
    { maxTg: Infinity, f: [11.9, 10.0, 8.8, 8.1, 7.5, 6.7] }
  ];

  function getMartinFactor(tg, nonHdl) {
    let col = 5;
    if (nonHdl < 100) col = 0;
    else if (nonHdl < 130) col = 1;
    else if (nonHdl < 160) col = 2;
    else if (nonHdl < 190) col = 3;
    else if (nonHdl < 220) col = 4;
    const row = MARTIN_180_TABLE.find((r) => tg <= r.maxTg) || MARTIN_180_TABLE[MARTIN_180_TABLE.length - 1];
    return row.f[col];
  }

  // 1. Função Renal (CKD-EPI 2021, Schwartz Pediátrico & RAC Urinária)
  document.getElementById("btnCalcCkd")?.addEventListener("click", () => {
    const cr = parseFloat(document.getElementById("ckdCr").value);
    const age = parseFloat(document.getElementById("ckdAge").value);
    const sex = document.getElementById("ckdSex").value;
    const height = parseFloat(document.getElementById("ckdHeight").value);
    const racAlb = parseFloat(document.getElementById("racAlb").value);
    const racCrU = parseFloat(document.getElementById("racCrU").value);
    const out = document.getElementById("outCkd");
    const lines = [];

    if (cr > 0 && age >= 18) {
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
      lines.push(`<strong>TFGe (CKD-EPI 2021): ${tfg.toFixed(1)} mL/min/1,73 m²</strong><br>Estágio KDIGO: ${stage}`);
    } else if (cr > 0 && age > 0 && age < 18) {
      if (height > 0) {
        const tfgPed = (0.413 * height) / cr;
        lines.push(`<strong>TFGe Pediátrica (Schwartz bedside): ${tfgPed.toFixed(1)} mL/min/1,73 m²</strong><br>Aplicável a menores de 18 anos com estatura informada.`);
      } else {
        lines.push(`Para idade &lt; 18 anos, informe também a <strong>Estatura (cm)</strong> para calcular pela equação de Schwartz.`);
      }
    }

    if (racAlb > 0 && racCrU > 0) {
      // Albumina mg/L -> mg/dL (/10), dividido por Cr mg/dL, * 1000 => mg/g = (alb * 100) / crU
      const rac = (racAlb * 100) / racCrU;
      let racClass = "A1 (&lt; 30 mg/g — Normal a levemente aumentada)";
      if (rac > 300) racClass = "A3 (&gt; 300 mg/g — Acentuadamente aumentada)";
      else if (rac >= 30) racClass = "A2 (30–300 mg/g — Moderadamente aumentada)";
      lines.push(`<strong>RAC Urinária: ${rac.toFixed(1)} mg/g de creatinina</strong><br>KDIGO: ${racClass}`);
    }

    out.innerHTML = lines.length
      ? lines.join("<hr style='border:0;border-top:1px solid var(--border);margin:0.5rem 0'>")
      : "Informe Creatinina + Idade (e Estatura se &lt; 18a) e/ou Albumina + Creatinina urinárias para RAC.";
  });

  // 2. Perfil Lipídico (Martin/Hopkins 180 células + Sampson/NIH + Friedewald)
  document.getElementById("btnCalcLip")?.addEventListener("click", () => {
    const ct = parseFloat(document.getElementById("lipCt").value);
    const hdl = parseFloat(document.getElementById("lipHdl").value);
    const tg = parseFloat(document.getElementById("lipTg").value);
    const out = document.getElementById("outLip");
    if (!ct || ct <= 0 || !hdl || hdl <= 0 || !tg || tg <= 0) {
      out.textContent = "Preencha Colesterol Total, HDL-C e Triglicérides (> 0).";
      return;
    }
    if (hdl >= ct) {
      out.innerHTML = `<strong style="color:var(--danger)">⚠ Incoerência analítica: HDL-C (≥ CT) não pode ser maior ou igual ao Colesterol Total!</strong> Confira as dosagens.`;
      return;
    }
    const nonHdl = ct - hdl;
    const sampson = ct / 0.948 - hdl / 0.971 - (tg / 8.56 + (tg * nonHdl) / 2140 - (tg * tg) / 16100) - 9.44;
    const lines = [`<strong>Colesterol Não-HDL: ${nonHdl.toFixed(0)} mg/dL</strong>`];

    if (tg < 400) {
      const factor = getMartinFactor(tg, nonHdl);
      const ldlMartin = nonHdl - tg / factor;
      const ldlFried = nonHdl - tg / 5;
      lines.push(`<strong>LDL-C (Martin/Hopkins 180 cél., fator ${factor.toFixed(1)}): ${ldlMartin < 0 ? "Inválido (< 0)" : ldlMartin.toFixed(1) + " mg/dL"}</strong>`);
      lines.push(`LDL-C (Sampson/NIH 2020): ${sampson < 0 ? "Inválido (< 0)" : sampson.toFixed(1) + " mg/dL"}`);
      lines.push(`LDL-C (Friedewald legado): ${ldlFried < 0 ? "Inválido (< 0)" : ldlFried.toFixed(0) + " mg/dL"}`);
    } else if (tg <= 800) {
      lines.push(`<strong>LDL-C (Sampson/NIH 2020, validado até TG 800): ${sampson < 0 ? "Inválido (< 0)" : sampson.toFixed(1) + " mg/dL"}</strong>`);
      lines.push(`<span style="color:var(--warn)">Nota: Martin/Hopkins original (180 cél.) e Friedewald não são validados para TG ≥ 400 mg/dL; preferir LDL direto ou Sampson/NIH.</span>`);
    } else {
      lines.push(`<strong style="color:var(--danger)">LDL-C calculado inviável (TG &gt; 800 mg/dL): realizar dosagem direta de LDL-C!</strong>`);
    }

    if (tg >= 880) {
      lines.push(`<strong style="color:var(--danger)">⚠ ALERTA CRÍTICO: TG ≥ 880–1.000 mg/dL — Risco de Pancreatite Aguda! Conferir aspecto leitoso do soro!</strong>`);
    } else if (tg > 440) {
      lines.push(`<strong>Nota:</strong> Se coletado sem jejum (TG &gt; 440 mg/dL), sugerir nova coleta com jejum de 12h.`);
    }
    out.innerHTML = lines.join("<br>");
  });

  // 3. Correção Hematológica (Eritroblastos e Plaquetas no Citrato)
  document.getElementById("btnCalcHem")?.addEventListener("click", () => {
    const wbc = parseFloat(document.getElementById("hemWbc").value) || 0;
    const nrbc = Math.max(0, parseFloat(document.getElementById("hemNrbc").value) || 0);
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

  // 4. Coagulação (INR e Ajuste de Citrato para Ht > 55%)
  document.getElementById("btnCalcCoag")?.addEventListener("click", () => {
    const tpPac = parseFloat(document.getElementById("coagTpPac").value) || 0;
    const tpNorm = parseFloat(document.getElementById("coagTpNorm").value) || 0;
    const isi = parseFloat(document.getElementById("coagIsi").value) || 1.0;
    const ht = parseFloat(document.getElementById("coagHt").value) || 0;
    const volTube = parseFloat(document.getElementById("coagVol").value) || 2.7;
    const out = document.getElementById("outCoag");
    const res = [];
    if (tpPac > 0 && tpNorm > 0 && isi > 0) {
      const inr = Math.pow(tpPac / tpNorm, isi);
      const warn = inr > 4.5 ? " <strong style='color:var(--danger)'>(VALOR CRÍTICO &gt; 4,5 — Notificar!)</strong>" : "";
      res.push(`<strong>INR Calculado: ${inr.toFixed(2)}</strong>${warn}`);
    }
    if (ht > 55 && ht < 100) {
      const cNeeded = 0.00185 * (100 - ht) * volTube;
      const cOrig = volTube / 9;
      const removeVol = Math.max(0, cOrig - cNeeded);
      res.push(`<strong>Ht ${ht}% (&gt; 55%):</strong> Manter ${cNeeded.toFixed(2)} mL de citrato no tubo de ${volTube} mL (retirar ~${removeVol.toFixed(2)} mL de citrato assepticamente).`);
    } else if (ht > 0 && ht <= 55) {
      res.push(`Ht ${ht}% ≤ 55%: Não requer ajuste de volume de citrato.`);
    }
    out.innerHTML = res.length ? res.join("<br>") : "Preencha TP paciente + TP normal + ISI ou Hematócrito.";
  });

  // 5. Diluição Bioquímica & Glicemia Média Estimada (HbA1c)
  document.getElementById("btnCalcDil")?.addEventListener("click", () => {
    const vSample = parseFloat(document.getElementById("dilSample").value) || 0;
    const vDil = parseFloat(document.getElementById("dilSaline").value);
    const rawRead = parseFloat(document.getElementById("dilRead").value) || 0;
    const a1c = parseFloat(document.getElementById("dilA1c").value) || 0;
    const out = document.getElementById("outDil");
    const lines = [];
    if (vSample > 0 && !isNaN(vDil) && vDil >= 0) {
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

  // 6. Urocultura Quantitativa (UFC/mL)
  document.getElementById("btnCalcUro")?.addEventListener("click", () => {
    const loopFactor = parseFloat(document.getElementById("uroLoop").value);
    const cols = parseFloat(document.getElementById("uroCols").value);
    const out = document.getElementById("outUro");
    if (isNaN(cols) || cols < 0) {
      out.textContent = "Informe o número de colônias contadas na placa (≥ 0).";
      return;
    }
    const ufc = cols * loopFactor;
    let interp = "Abaixo de 10.000 UFC/mL (geralmente colonização/contaminação em jato médio).";
    if (ufc >= 100000) interp = "≥ 100.000 UFC/mL: ITU confirmada (se cultura pura) → Identificar + Antibiograma BrCAST!";
    else if (ufc >= 10000) interp = "10.000 a 99.000 UFC/mL: Valorizar se cultura pura + piúria/sintomas, gestante (S. agalactiae em qualquer contagem!), homem ou criança.";
    out.innerHTML = `<strong>Contagem: ${ufc.toLocaleString("pt-BR")} UFC/mL</strong><br>${interp}`;
  });

  // 7. Técnicas Manuais (VHS Ajustado por Idade, Neubauer Leucócitos 1:20 e Reticulócitos)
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

  // 8. Anemias: Índice de Mentzer & IPR (Produção Reticulocitária)
  document.getElementById("btnCalcAnem")?.addEventListener("click", () => {
    const vcm = parseFloat(document.getElementById("anemVcm").value) || 0;
    const rbc = parseFloat(document.getElementById("anemRbc").value) || 0;
    const retPct = parseFloat(document.getElementById("anemRetPct").value) || 0;
    const ht = parseFloat(document.getElementById("anemHt").value) || 0;
    const out = document.getElementById("outAnem");
    const lines = [];

    if (vcm > 0 && rbc > 0) {
      const mentzer = vcm / rbc;
      let interp = mentzer < 13
        ? "Sugere <strong>Traço Beta-Talassêmico</strong> (confirmar com RDW normal e Eletroforese/HPLC)."
        : "Sugere <strong>Anemia Ferropriva</strong> (confirmar com RDW alto e Ferritina baixa).";
      if (vcm >= 80) interp = `Nota: O Índice de Mentzer aplica-se primariamente à <strong>microcitose (VCM &lt; 80 fL)</strong>.`;
      lines.push(`<strong>Índice de Mentzer (VCM ÷ Hemácias): ${mentzer.toFixed(1)}</strong><br>${interp}`);
    }

    if (retPct > 0 && ht > 0) {
      const retCorr = retPct * (ht / 45);
      const mat = ht >= 40 ? 1.0 : (ht >= 30 ? 1.5 : (ht >= 20 ? 2.0 : 2.5));
      const ipr = retCorr / mat;
      const iprInterp = ipr >= 2.0
        ? "<strong>Anemia Regenerativa (≥ 2,0):</strong> resposta medular adequada (hemólise ou perda sanguínea aguda)."
        : "<strong>Anemia Hipoproliferativa (&lt; 2,0):</strong> resposta medular inadequada (carência, DRC, inflamação crônica ou aplasia).";
      lines.push(`<strong>Reticulócitos Corrigidos: ${retCorr.toFixed(2)}%</strong> (Fator de maturação: ${mat.toFixed(1)})<br><strong>IPR: ${ipr.toFixed(2)}</strong><br>${iprInterp}`);
    }

    out.innerHTML = lines.length ? lines.join("<hr style='border:0;border-top:1px solid var(--border);margin:0.5rem 0'>") : "Informe VCM + Hemácias (Mentzer) e/ou Reticulócitos % + Hematócrito % (IPR).";
  });

  // 9. Centrífuga: Conversor RPM ↔ RCF (× g) — ABNT NBR 15268:2025
  document.getElementById("btnCalcCent")?.addEventListener("click", () => {
    const radius = parseFloat(document.getElementById("centRadius").value) || 0;
    const targetG = parseFloat(document.getElementById("centTargetG").value) || 0;
    const currentRpm = parseFloat(document.getElementById("centCurrentRpm").value) || 0;
    const out = document.getElementById("outCent");
    if (radius <= 0) {
      out.textContent = "Informe o raio do rotor em centímetros (> 0 cm).";
      return;
    }
    const lines = [];
    if (targetG > 0) {
      const rpm = Math.round(Math.sqrt(targetG / (0.00001118 * radius)));
      lines.push(`<strong>Para obter ${targetG} × g (raio ${radius} cm): programar ${rpm.toLocaleString("pt-BR")} RPM</strong>`);
    }
    if (currentRpm > 0) {
      const rcf = Math.round(0.00001118 * radius * currentRpm * currentRpm);
      lines.push(`<strong>${currentRpm.toLocaleString("pt-BR")} RPM equivalem a ${rcf.toLocaleString("pt-BR")} × g</strong>`);
    }
    out.innerHTML = lines.length ? lines.join("<br>") : "Informe a força g desejada e/ou a rotação em RPM.";
  });

  // ---------- 12.10 Contador Diferencial Manual de Leucócitos (100 Células) ----------
  const wbcCounterCard = document.getElementById("wbcCounterCard");
  const wbcTotalInput = document.getElementById("wbcTotalInput");
  const wbcSoundToggle = document.getElementById("wbcSoundToggle");
  const wbcProgress = document.getElementById("wbcProgress");
  const wbcCountBadge = document.getElementById("wbcCountBadge");
  const wbcNrbcBadge = document.getElementById("wbcNrbcBadge");
  const wbcSummaryOut = document.getElementById("wbcSummaryOut");
  const wbcCopyBtn = document.getElementById("wbcCopyBtn");

  const WBC_FIELDS = [
    { key: "seg",   label: "Segmentados",            kbd: "1" },
    { key: "band",  label: "Bastonetes",             kbd: "2" },
    { key: "lymph", label: "Linfócitos",             kbd: "3" },
    { key: "mono",  label: "Monócitos",              kbd: "4" },
    { key: "eos",   label: "Eosinófilos",            kbd: "5" },
    { key: "baso",  label: "Basófilos",              kbd: "6" },
    { key: "react", label: "Linf. Reativos",         kbd: "7" },
    { key: "meta",  label: "Metamielócitos",         kbd: "8" },
    { key: "blast", label: "Mielócitos / Blastos",   kbd: "9" },
    { key: "nrbc",  label: "Eritroblastos (NRBC)",   kbd: "0" }
  ];
  const wbcKeyMap = Object.fromEntries(WBC_FIELDS.map((f) => [f.kbd, f.key]));
  const wbcCounts = Object.fromEntries(WBC_FIELDS.map((f) => [f.key, 0]));
  let wbcHistory = [];

  function playWbcBeep(kind = "tick") {
    if (!wbcSoundToggle?.checked) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const pattern = kind === "done" ? [0, 0.16, 0.32] : [0];
      const freq = kind === "done" ? 1046 : 660;
      const dur = kind === "done" ? 0.11 : 0.06;
      pattern.forEach((offset) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = freq;
        gain.gain.value = kind === "done" ? 0.14 : 0.08;
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + offset);
        osc.stop(ctx.currentTime + offset + dur);
      });
    } catch {}
  }

  function getWbcTotalCounted() {
    return WBC_FIELDS.filter((f) => f.key !== "nrbc").reduce((sum, f) => sum + wbcCounts[f.key], 0);
  }

  function buildWbcReportText() {
    const totalWbc = getWbcTotalCounted();
    if (!totalWbc && !wbcCounts.nrbc) return "";
    const rawTotalInput = parseFloat(wbcTotalInput?.value) || 0;
    const needsCorr = wbcCounts.nrbc >= 5 && rawTotalInput > 0;
    const effTotal = needsCorr ? (rawTotalInput * 100) / (100 + wbcCounts.nrbc) : rawTotalInput;
    const lines = [`Diferencial Manual (${totalWbc} leucócitos contados):`];
    WBC_FIELDS.filter((f) => f.key !== "nrbc").forEach((f) => {
      if (!wbcCounts[f.key]) return;
      const pct = totalWbc > 0 ? (wbcCounts[f.key] / totalWbc) * 100 : 0;
      const absPart = effTotal > 0 ? ` (${Math.round((effTotal * pct) / 100).toLocaleString("pt-BR")} /µL)` : "";
      lines.push(`- ${f.label}: ${pct.toFixed(1).replace(".0", "")}%${absPart}`);
    });
    if (wbcCounts.nrbc > 0) {
      lines.push(`Eritroblastos (NRBC): ${wbcCounts.nrbc} / 100 leucócitos`);
      if (needsCorr) {
        lines.push(`Leucometria corrigida: ${Math.round(effTotal).toLocaleString("pt-BR")} /µL (bruta: ${Math.round(rawTotalInput).toLocaleString("pt-BR")} /µL)`);
      }
    }
    return lines.join("\n");
  }

  function renderWbcCounter() {
    if (!wbcSummaryOut) return;
    const totalWbc = getWbcTotalCounted();
    WBC_FIELDS.forEach((f) => {
      const el = document.querySelector(`[data-wbc-val="${f.key}"]`);
      if (el) el.textContent = String(wbcCounts[f.key]);
    });
    if (wbcCountBadge) wbcCountBadge.textContent = `${totalWbc} / 100`;
    if (wbcNrbcBadge) wbcNrbcBadge.textContent = String(wbcCounts.nrbc);
    if (wbcProgress) wbcProgress.value = Math.min(100, totalWbc);

    if (!totalWbc && !wbcCounts.nrbc) {
      wbcSummaryOut.innerHTML = "Inicie a contagem clicando nos botões ou pressionando as teclas 1–9 e 0.";
      return;
    }

    const rawTotalInput = parseFloat(wbcTotalInput?.value) || 0;
    const needsCorr = wbcCounts.nrbc >= 5 && rawTotalInput > 0;
    const effTotal = needsCorr ? (rawTotalInput * 100) / (100 + wbcCounts.nrbc) : rawTotalInput;
    const parts = [];

    if (wbcCounts.blast > 0) {
      parts.push(`<p style="margin:0 0 0.5rem;color:var(--danger)"><strong>⚠ ALERTA CRÍTICO:</strong> Presença de ${wbcCounts.blast} célula(s) em <em>Mielócitos / Blastos</em>! Revisar morfologia com cuidado e comunicar imediatamente ao médico caso confirme blastos.</p>`);
    }
    if (needsCorr) {
      parts.push(`<p style="margin:0 0 0.5rem"><strong>Leucometria Corrigida (NRBC ≥ 5): ${Math.round(effTotal).toLocaleString("pt-BR")} /µL</strong> <span style="color:var(--muted)">(aparelho: ${Math.round(rawTotalInput).toLocaleString("pt-BR")} /µL • ${wbcCounts.nrbc} eritroblastos/100 WBC)</span></p>`);
    } else if (wbcCounts.nrbc > 0) {
      parts.push(`<p style="margin:0 0 0.5rem"><strong>Eritroblastos (NRBC):</strong> ${wbcCounts.nrbc} / ${totalWbc || 100} WBC</p>`);
    }

    const rows = WBC_FIELDS.filter((f) => f.key !== "nrbc" && wbcCounts[f.key] > 0).map((f) => {
      const pct = totalWbc > 0 ? (wbcCounts[f.key] / totalWbc) * 100 : 0;
      const absCell = effTotal > 0 ? `<td>${Math.round((effTotal * pct) / 100).toLocaleString("pt-BR")} /µL</td>` : "";
      return `<tr><td>${escapeHtml(f.label)}</td><td>${wbcCounts[f.key]}</td><td><strong>${pct.toFixed(1).replace(".0", "")}%</strong></td>${absCell}</tr>`;
    });

    if (rows.length) {
      parts.push(
        `<div class="table-wrapper" style="margin:0"><table><thead><tr><th>Célula</th><th>Cont.</th><th>%</th>${effTotal > 0 ? "<th>Absoluto</th>" : ""}</tr></thead><tbody>${rows.join("")}</tbody></table></div>`
      );
    }
    wbcSummaryOut.innerHTML = parts.join("");
  }

  function incrementWbcCell(key) {
    if (!Object.prototype.hasOwnProperty.call(wbcCounts, key)) return;
    const prevTotal = getWbcTotalCounted();
    wbcCounts[key]++;
    wbcHistory.push(key);
    const nextTotal = getWbcTotalCounted();
    if (key !== "nrbc" && prevTotal < 100 && nextTotal === 100) {
      playWbcBeep("done");
    } else {
      playWbcBeep("tick");
    }
    renderWbcCounter();
  }

  function undoWbcCell() {
    if (!wbcHistory.length) return;
    const lastKey = wbcHistory.pop();
    if (wbcCounts[lastKey] > 0) wbcCounts[lastKey]--;
    renderWbcCounter();
  }

  document.querySelectorAll("[data-wbc-key]").forEach((btn) => {
    btn.addEventListener("click", () => incrementWbcCell(btn.dataset.wbcKey));
  });
  wbcTotalInput?.addEventListener("input", renderWbcCounter);
  document.getElementById("wbcUndoBtn")?.addEventListener("click", undoWbcCell);
  document.getElementById("wbcResetBtn")?.addEventListener("click", () => {
    WBC_FIELDS.forEach((f) => { wbcCounts[f.key] = 0; });
    wbcHistory = [];
    renderWbcCounter();
  });
  wbcCopyBtn?.addEventListener("click", () => {
    const txt = buildWbcReportText();
    if (!txt) return;
    const doneFeedback = () => {
      const prev = wbcCopyBtn.innerHTML;
      wbcCopyBtn.textContent = "✓ Copiado!";
      setTimeout(() => { wbcCopyBtn.innerHTML = prev; }, 1600);
    };
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(txt).then(doneFeedback).catch(() => {});
    } else {
      const ta = document.createElement("textarea");
      ta.value = txt;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); doneFeedback(); } catch {}
      ta.remove();
    }
  });

  // ---------- 13. Busca Global Instantânea (Ctrl+K / #searchDialog) ----------
  const globalSearch = document.getElementById("globalSearchInput");
  const openSearchBtn = document.getElementById("openSearchBtn");
  const modalSearchInput = document.getElementById("modalSearchInput");
  const searchResultsList = document.getElementById("searchResultsList");
  const searchScopeBar = document.getElementById("searchScopeBar");
  let searchScope = "Todos";

  const CALC_INDEX = [
    { id: "wbcCounterCard", title: "Contador Diferencial Manual de Leucócitos (100 Células)", text: "hematoscopia lamina diferencial segmentados bastonetes linfocitos monocitos eosinofilos basofilos blastos eritroblastos nrbc teclado", openDetails: true },
    { id: "calc-renal", title: "Função Renal — CKD-EPI 2021, Schwartz & RAC", text: "creatinina tfge kdigo pediatria estatura albumina urinaria microalbuminuria g1 g5 a1 a2 a3" },
    { id: "calc-lipidico", title: "Perfil Lipídico — Martin/Hopkins 180 Células, Sampson & Não-HDL", text: "colesterol total hdl ldl triglicerides friedewald pancreatite vldl" },
    { id: "calc-hemato", title: "Correções Hematológicas — NRBC & Citrato", text: "eritroblastos leucocitos plaquetas pseudotrombocitopenia edta 1,1" },
    { id: "calc-coag", title: "Coagulação — INR e Ajuste de Citrato Ht > 55%", text: "tp tap isi pool varfarina marevan hematocrito tubo azul" },
    { id: "calc-diluicao", title: "Diluição de Soro & Glicemia Média Estimada (HbA1c)", text: "salina fator diluicao deplecao substrato gme hemoglobina glicada" },
    { id: "calc-urocultura", title: "Urocultura Quantitativa (UFC/mL)", text: "alca calibrada 1 ul 10 ul colonias itu brcast agalactiae" },
    { id: "calc-manuais", title: "Técnicas Manuais — VHS (Miller), Neubauer & Reticulócitos", text: "westergren idade turk leucocitos soma 4q 50 1000 rbc" },
    { id: "calc-anemias", title: "Anemias — Índice de Mentzer & IPR", text: "vcm hemacias ferropriva talassemia reticulocitos corrigidos saturacao maturacao" },
    { id: "calc-centrifuga", title: "Centrífuga — Conversor RPM ↔ RCF (× g)", text: "nbr 15268 eas urina raio rotor 400 g" },
    { id: "benchTimersCard", title: "Cronômetros Múltiplos de Bancada", text: "timer alarme vhs 60 min teste rapido 15 min banho maria vdrl 4 min" }
  ];

  // Constrói índice de busca (dividindo módulos e POPs por seções ##/### para salto direto)
  const searchIndex = [];
  docs.forEach((doc) => {
    const scope = doc.group === "modulos" ? "Módulos" : "POPs & Fichas";
    const badge = doc.group === "modulos" ? "Módulo" : (doc.group === "fichas" ? "Ficha" : "POP");
    const lines = doc.content.replace(/\r\n/g, "\n").split("\n");
    const usedIds = new Map();
    let curHeading = doc.title;
    let curId = "";
    let buf = [];

    function flush() {
      const plain = stripMarkdownPlain(buf.join(" "));
      if (plain || curId) {
        searchIndex.push({
          scope,
          badge,
          title: curHeading === doc.title ? doc.title : `${doc.filename.replace(/\.md$/, "")} › ${curHeading}`,
          doc,
          headingId: curId,
          text: plain,
          normAll: norm(`${doc.title} ${curHeading} ${plain}`)
        });
      }
      buf = [];
    }

    for (const line of lines) {
      const hm = line.match(/^(#{2,3})\s+(.*)$/);
      if (hm) {
        flush();
        const plainH = stripMarkdownPlain(hm[2]);
        const base = slugify(plainH);
        const cnt = usedIds.get(base) || 0;
        usedIds.set(base, cnt + 1);
        curId = cnt === 0 ? `${doc.id}-${base}` : `${doc.id}-${base}-${cnt}`;
        curHeading = plainH;
      } else {
        buf.push(line);
      }
    }
    flush();
  });

  atlasItems.forEach((item) => {
    const text = `${item.category} • ${item.subcategory} • ${item.stain} • ${item.features.join(" ")} • ${item.dontConfuse} • ${item.clinical}`;
    searchIndex.push({
      scope: "Atlas",
      badge: "Atlas",
      title: item.name,
      atlasItem: item,
      text,
      normAll: norm(`${item.name} ${text}`)
    });
  });

  studyData.flashcards.forEach((fc) => {
    const text = `${fc.q} — ${fc.a}`;
    searchIndex.push({
      scope: "Estudo",
      badge: "Flashcard",
      title: `${fc.sector} (Flashcard)`,
      flashcard: fc,
      text,
      normAll: norm(`${fc.sector} ${text}`)
    });
  });

  studyData.cases.forEach((c) => {
    const text = `${c.scenario} ${c.question} ${c.explanation}`;
    searchIndex.push({
      scope: "Estudo",
      badge: "Simulado",
      title: c.title,
      caseItem: c,
      text,
      normAll: norm(`${c.sector} ${c.title} ${text}`)
    });
  });

  CALC_INDEX.forEach((ci) => {
    searchIndex.push({
      scope: "Calculadoras",
      badge: "Bancada",
      title: ci.title,
      calcId: ci.id,
      text: ci.text,
      normAll: norm(`${ci.title} ${ci.text}`)
    });
  });

  function buildSnippetHtml(text, rawQuery) {
    const normQ = norm(rawQuery.trim());
    const clean = String(text || "");
    if (!normQ) return escapeHtml(clean.slice(0, 140));
    const matches = findNormMatches(clean, normQ);
    if (!matches.length) return escapeHtml(clean.slice(0, 140)) + (clean.length > 140 ? "…" : "");
    const [mStart, mEnd] = matches[0];
    const start = Math.max(0, mStart - 45);
    const end = Math.min(clean.length, mEnd + 85);
    const prefix = start > 0 ? "…" : "";
    const suffix = end < clean.length ? "…" : "";
    const before = escapeHtml(clean.slice(start, mStart));
    const hit = escapeHtml(clean.slice(mStart, mEnd));
    const after = escapeHtml(clean.slice(mEnd, end));
    return `${prefix}${before}<mark class="search-hit">${hit}</mark>${after}${suffix}`;
  }

  const QUICK_ACCESS_ITEMS = [
    { label: "🚨 Tabela de Valores Críticos (Pânico)", action: () => {
      const d = docs.find((x) => x.id === "07_Qualidade_RDC978_e_Consulta_Rapida");
      if (d) { switchView("modulos", { updateHash: false }); openModulo(d, { updateHash: true }); highlightTermInContainer(modContentEl, "Valores Críticos", clearHighlightBtn); }
    }},
    { label: "🩸 Ordem dos Tubos e Critérios de Rejeição", action: () => {
      const d = docs.find((x) => x.id === "01_Pre_Analitico_e_Coleta");
      if (d) { switchView("modulos", { updateHash: false }); openModulo(d, { updateHash: true }); }
    }},
    { label: "🤰 Sífilis (Fluxograma Reverso) e VDRL Anti-Prozona", action: () => {
      const d = docs.find((x) => x.id === "POPs__POP-IMU-001_Imunologia_Sorologia_VDRL_Testes_Rapidos_e_Imunohematologia");
      if (d) { switchView("pops", { updateHash: false }); openPopDoc(d, { updateHash: true }); }
    }},
    { label: "🦠 Antibiograma BrCAST e Resistências Intrínsecas", action: () => {
      const d = docs.find((x) => x.id === "05_Microbiologia_e_Culturas");
      if (d) { switchView("modulos", { updateHash: false }); openModulo(d, { updateHash: true }); }
    }},
    { label: "🔬 Contador Diferencial Manual de 100 Leucócitos", action: () => {
      switchView("calculadoras");
      if (wbcCounterCard) { wbcCounterCard.open = true; wbcCounterCard.scrollIntoView({ behavior: "smooth", block: "start" }); }
    }},
    { label: "🏆 Quiz de Lâmina (Treino de Microscopia)", action: () => {
      switchView("atlas");
      quizMode = true;
      quizToggle?.setAttribute("aria-pressed", "true");
      pickAtlasQuizQuestion();
    }}
  ];

  function renderSearchResults() {
    if (!searchResultsList) return;
    const rawQ = (modalSearchInput?.value || "").trim();
    const normQ = norm(rawQ);
    const filtered = searchIndex
      .filter((entry) => searchScope === "Todos" || entry.scope === searchScope)
      .filter((entry) => !normQ || entry.normAll.includes(normQ))
      .slice(0, 30);

    searchResultsList.innerHTML = "";

    if (!normQ && searchScope === "Todos") {
      const heading = document.createElement("p");
      heading.className = "quick-access-heading";
      heading.textContent = "⚡ Acesso Rápido de Bancada";
      searchResultsList.appendChild(heading);

      const qaGrid = document.createElement("div");
      qaGrid.className = "quick-access-grid";
      QUICK_ACCESS_ITEMS.forEach((qa) => {
        const qb = document.createElement("button");
        qb.type = "button";
        qb.className = "btn quick-access-btn";
        qb.textContent = qa.label;
        qb.addEventListener("click", () => {
          searchDialog?.close();
          qa.action();
        });
        qaGrid.appendChild(qb);
      });
      searchResultsList.appendChild(qaGrid);

      const listHeading = document.createElement("p");
      listHeading.className = "quick-access-heading";
      listHeading.textContent = "Explorar Conteúdo";
      searchResultsList.appendChild(listHeading);
    }

    if (!filtered.length) {
      const empty = document.createElement("p");
      empty.className = "section-subtitle";
      empty.style.padding = "0.75rem 0";
      empty.innerHTML = `Nenhum resultado encontrado para <strong>${escapeHtml(rawQ)}</strong>.`;
      searchResultsList.appendChild(empty);
      return;
    }

    filtered.forEach((entry) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "search-result-item";
      btn.innerHTML = `
        <div class="search-result-head">
          <span class="badge ${entry.scope === "Atlas" ? "badge-com" : "badge-pat"}">${escapeHtml(entry.badge)}</span>
          <span class="search-result-title">${escapeHtml(entry.title)}</span>
        </div>
        <span class="search-result-snippet">${buildSnippetHtml(entry.text, rawQ)}</span>
      `;
      btn.addEventListener("click", () => {
        searchDialog?.close();
        if (entry.doc) {
          if (entry.doc.group === "modulos") {
            switchView("modulos", { updateHash: false });
            openModulo(entry.doc, { updateHash: true });
            if (entry.headingId) {
              document.getElementById(entry.headingId)?.scrollIntoView({ behavior: "smooth", block: "start" });
            }
            if (rawQ) highlightTermInContainer(modContentEl, rawQ, clearHighlightBtn);
          } else {
            switchView("pops", { updateHash: false });
            openPopDoc(entry.doc, { updateHash: true });
            if (entry.headingId) {
              document.getElementById(entry.headingId)?.scrollIntoView({ behavior: "smooth", block: "start" });
            }
            if (rawQ) highlightTermInContainer(popContentEl, rawQ, clearPopHighlightBtn);
          }
        } else if (entry.atlasItem) {
          switchView("atlas");
          if (quizMode) {
            quizMode = false;
            quizToggle?.setAttribute("aria-pressed", "false");
            renderAtlasQuiz();
          }
          if (atlasSearch) atlasSearch.value = "";
          atlasCat = "Todos";
          document.querySelectorAll("[data-atlas-cat]").forEach((c) => c.setAttribute("aria-pressed", c.dataset.atlasCat === "Todos" ? "true" : "false"));
          renderAtlas();
          openAtlasModal(entry.atlasItem);
        } else if (entry.flashcard) {
          switchView("flashcards");
          fcSector = "Todos";
          fcUnmasteredOnly = false;
          document.getElementById("fcUnmasteredOnlyBtn")?.setAttribute("aria-pressed", "false");
          fcChipBar?.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-pressed", c.textContent === "Todos" ? "true" : "false"));
          const pos = fcOrder.indexOf(entry.flashcard.id);
          if (pos >= 0) fcIndex = pos;
          renderFlashcard();
        } else if (entry.caseItem) {
          switchView("simulados");
          casesSector = "Todos";
          casesChipBar?.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-pressed", c.textContent === "Todos" ? "true" : "false"));
          renderCases();
          document.getElementById(`case-card-${entry.caseItem.id}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
        } else if (entry.calcId) {
          switchView("calculadoras");
          const targetEl = document.getElementById(entry.calcId);
          if (targetEl && targetEl.tagName === "DETAILS") targetEl.open = true;
          targetEl?.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
      searchResultsList.appendChild(btn);
    });
  }

  function openSearchModal(initialText = "") {
    if (!searchDialog) return;
    if (modalSearchInput) {
      modalSearchInput.value = initialText;
    }
    renderSearchResults();
    if (!searchDialog.open) searchDialog.showModal();
    setTimeout(() => modalSearchInput?.focus(), 0);
  }

  openSearchBtn?.addEventListener("click", () => openSearchModal(globalSearch?.value || ""));
  globalSearch?.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      openSearchModal(globalSearch.value);
    }
  });
  globalSearch?.addEventListener("input", () => {
    if (globalSearch.value.trim().length >= 2 && searchDialog && !searchDialog.open) {
      openSearchModal(globalSearch.value);
    }
  });
  modalSearchInput?.addEventListener("input", () => {
    if (globalSearch) globalSearch.value = modalSearchInput.value;
    renderSearchResults();
  });
  searchScopeBar?.querySelectorAll("[data-search-scope]").forEach((chip) => {
    chip.addEventListener("click", () => {
      searchScope = chip.dataset.searchScope;
      searchScopeBar.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-pressed", c === chip ? "true" : "false"));
      renderSearchResults();
    });
  });

  // Atalhos globais: Ctrl+K / Cmd+K (Busca), Contador WBC (1-9/0/Backspace) e Flashcards
  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      openSearchModal(globalSearch?.value || "");
      return;
    }
    if (searchDialog?.open || modal?.open) return;
    const tag = (document.activeElement?.tagName || "").toUpperCase();
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

    if (currentView === "calculadoras" && wbcCounterCard?.open && !e.ctrlKey && !e.metaKey && !e.altKey) {
      if (Object.prototype.hasOwnProperty.call(wbcKeyMap, e.key)) {
        e.preventDefault();
        incrementWbcCell(wbcKeyMap[e.key]);
        return;
      }
      if (e.key === "Backspace") {
        e.preventDefault();
        undoWbcCell();
        return;
      }
    }

    if (currentView !== "flashcards") return;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      fcIndex--;
      renderFlashcard();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      fcIndex++;
      renderFlashcard();
    } else if (e.key.toLowerCase() === "m") {
      e.preventDefault();
      toggleCurrentMastered();
    } else if (e.code === "Space" && tag !== "BUTTON" && tag !== "A") {
      e.preventDefault();
      if (fcFlipBtn && !fcFlipBtn.disabled) fcAnswerEl.hidden = !fcAnswerEl.hidden;
    }
  });

  // ---------- 14. Restauração Inicial pela URL (#hash) ----------
  function applyHashRoute(initialLoad = false) {
    const raw = (location.hash || "").replace(/^#/, "");
    if (!raw) {
      if (initialLoad) {
        if (activeModulo) openModulo(activeModulo, { updateHash: false });
        if (activePop) openPopDoc(activePop, { updateHash: false });
        switchView("modulos", { updateHash: false });
      }
      return;
    }
    const [viewPart, docPart] = raw.split("/");
    if (viewPart === "modulos") {
      const targetDoc = docPart ? modulosDocs.find((d) => d.id === docPart) : activeModulo;
      if (targetDoc) openModulo(targetDoc, { updateHash: false });
      if (initialLoad && activePop) openPopDoc(activePop, { updateHash: false });
      switchView("modulos", { updateHash: false });
    } else if (viewPart === "pops") {
      const targetDoc = docPart ? popsAndFichas.find((d) => d.id === docPart) : activePop;
      if (initialLoad && activeModulo) openModulo(activeModulo, { updateHash: false });
      if (targetDoc) openPopDoc(targetDoc, { updateHash: false });
      switchView("pops", { updateHash: false });
    } else if (["atlas", "flashcards", "simulados", "calculadoras"].includes(viewPart)) {
      if (initialLoad) {
        if (activeModulo) openModulo(activeModulo, { updateHash: false });
        if (activePop) openPopDoc(activePop, { updateHash: false });
      }
      switchView(viewPart, { updateHash: false });
    } else if (initialLoad) {
      if (activeModulo) openModulo(activeModulo, { updateHash: false });
      if (activePop) openPopDoc(activePop, { updateHash: false });
      switchView("modulos", { updateHash: false });
    }
  }

  window.addEventListener("hashchange", () => {
    if (!ignoreHashChange) applyHashRoute(false);
  });
  applyHashRoute(true);

  // ---------- 15. Registro Seguro do Service Worker (Somente HTTP/HTTPS) ----------
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.protocol === "http:")) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }
})();
