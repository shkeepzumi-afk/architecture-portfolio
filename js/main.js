// ポートフォリオサイト — 骨格 v1 / Issue #1
// 氏名・所属・連絡先は data/site.json、作品は data/works.json から読む。
// 表示側はここから読むだけで、文言を各所に直書きしない。
// PDF は assets/portfolio.pdf を外部ファイルとして参照する（差し替えはファイル置き換えだけ）。

async function loadJSON(path) {
  const res = await fetch(path);
  if (!res.ok) throw new Error(path + " が読めませんでした (" + res.status + ")");
  return res.json();
}

function fillSite(site) {
  document.querySelectorAll("[data-site='name']").forEach((el) => { el.textContent = site.name; });
  document.querySelectorAll("[data-site='nameReading']").forEach((el) => { el.textContent = site.nameReading || ""; });
  document.querySelectorAll("[data-site='affiliation']").forEach((el) => { el.textContent = site.affiliation; });
  document.querySelectorAll("[data-site='title']").forEach((el) => { el.textContent = site.title || ""; });
  document.querySelectorAll("[data-site='tagline']").forEach((el) => { el.textContent = site.tagline; });
  document.querySelectorAll("[data-site='about']").forEach((el) => { el.textContent = site.about; });
  document.title = site.name + " — ポートフォリオ";
  renderPrinciples(site.principles);

  // 画像パスが入っていれば「差し替え予定」の箱を <img> に置き換える。
  // 空のままなら箱がそのまま残る。
  fillImageBox(document.querySelector(".hero-visual"), site.heroImage, site.name + " の代表作");
  fillImageBox(document.querySelector(".portrait"), site.portrait, site.name + " の顔写真");

  const pdfLinks = document.querySelectorAll("[data-pdf-link]");
  pdfLinks.forEach((a) => { a.href = site.contact.pdfPath; });
  checkPdfAvailable(site.contact.pdfPath, pdfLinks);

  const mail = document.querySelector("[data-contact-email]");
  if (mail) {
    if (site.contact.email) {
      mail.textContent = site.contact.email;
      mail.href = "mailto:" + site.contact.email;
    } else {
      mail.textContent = site.contact.emailNote;
      mail.removeAttribute("href");
    }
  }
}

// PDF ファイルがまだ置かれていない間は、ボタンを「準備中」にして
// 404 へのリンクにしない。assets/portfolio.pdf を置けば自動で有効になる。
async function checkPdfAvailable(path, links) {
  let available = false;
  try {
    const res = await fetch(path, { method: "HEAD" });
    available = res.ok;
  } catch (err) {
    available = false;
  }
  if (available) return;
  links.forEach((a) => {
    a.removeAttribute("href");
    a.removeAttribute("download");
    a.setAttribute("aria-disabled", "true");
    a.classList.add("btn-disabled");
    a.textContent = "ポートフォリオ PDF（準備中）";
  });
}

// 画像パスが設定されていれば「差し替え予定」の箱を <img> に置き換える。
// 空のままなら箱がそのまま残る。パスは data/site.json・data/works.json に書く。
// パスの書き間違いなどで読み込めない場合も、壊れたアイコンではなく箱に戻す。
function fillImageBox(box, src, alt) {
  if (!box || !src) return;
  const placeholder = box.textContent;
  const img = document.createElement("img");
  img.alt = alt;
  img.addEventListener("error", () => {
    box.textContent = placeholder;
    box.setAttribute("role", "img");
    box.setAttribute("aria-label", alt + "（差し替え予定）");
  });
  img.src = src;
  box.textContent = "";
  box.removeAttribute("role");
  box.removeAttribute("aria-label");
  box.appendChild(img);
}

// 設計の考え方（data/site.json の principles）。文章は本人の言葉に差し替える前提の仮。
function renderPrinciples(principles) {
  const wrap = document.getElementById("principles");
  if (!wrap || !Array.isArray(principles)) return;
  wrap.innerHTML = "";
  principles.forEach((item, i) => {
    const card = document.createElement("article");
    card.className = "principle fade-in";
    const num = document.createElement("p");
    num.className = "p-num";
    num.textContent = String(i + 1).padStart(2, "0");
    const title = document.createElement("h3");
    title.textContent = item.title;
    const text = document.createElement("p");
    text.textContent = item.text;
    card.appendChild(num);
    card.appendChild(title);
    card.appendChild(text);
    wrap.appendChild(card);
  });
  observeFadeIns();
}

function renderWorks(works) {
  const grid = document.getElementById("works-grid");
  if (!grid) return;
  grid.innerHTML = "";
  works.forEach((work, i) => {
    const article = document.createElement("article");
    article.className = "work fade-in";
    const visual = document.createElement("div");
    visual.className = "work-visual";
    if (work.image) {
      const img = document.createElement("img");
      img.alt = work.title + " の画像";
      img.addEventListener("error", () => {
        visual.textContent = "画像差し替え予定";
        visual.setAttribute("role", "img");
        visual.setAttribute("aria-label", work.title + " の画像（差し替え予定）");
      });
      img.src = work.image;
      visual.appendChild(img);
    } else {
      visual.setAttribute("role", "img");
      visual.setAttribute("aria-label", work.title + " の画像（差し替え予定）");
      visual.textContent = "画像差し替え予定";
    }
    const body = document.createElement("div");
    body.className = "work-body";
    body.innerHTML =
      '<p class="work-index"></p>' +
      "<h3></h3>" +
      '<p class="work-meta"></p>' +
      "<p></p>" +
      '<p class="work-tools"></p>' +
      '<ul class="work-process"></ul>';
    article.appendChild(visual);
    article.appendChild(body);
    article.querySelector(".work-index").textContent = String(i + 1).padStart(2, "0");
    article.querySelector("h3").textContent = work.title;
    article.querySelector(".work-meta").textContent = work.type + " / " + work.year + " / " + work.role;
    article.querySelector(".work-body > p").textContent = work.concept;
    // 使用ソフト・手法（要件 §6 推奨）。未記入（空・「—」）なら行ごと出さない。
    const tools = (work.tools || "").trim();
    const toolsEl = article.querySelector(".work-tools");
    if (tools && tools !== "—") {
      toolsEl.textContent = "使用ソフト・手法：" + tools;
    } else {
      toolsEl.remove();
    }
    const list = article.querySelector(".work-process");
    work.process.forEach((step) => {
      const li = document.createElement("li");
      li.textContent = step;
      list.appendChild(li);
    });
    grid.appendChild(article);
  });
  observeFadeIns();
}

function observeFadeIns() {
  const items = document.querySelectorAll(".fade-in:not(.is-visible)");
  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  items.forEach((el) => observer.observe(el));
}

// テーマ切り替え（ライト／ダーク）。初期値は OS 設定、選んだら保存する。
function currentTheme() {
  const manual = document.documentElement.dataset.theme;
  if (manual === "dark" || manual === "light") return manual;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function setupThemeToggle() {
  const btn = document.getElementById("theme-toggle");
  if (!btn) return;
  const syncLabel = () => {
    const dark = currentTheme() === "dark";
    btn.textContent = dark ? "ライト" : "ダーク";
    btn.setAttribute("aria-pressed", String(dark));
  };
  btn.addEventListener("click", () => {
    const next = currentTheme() === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("portfolio-theme", next); } catch (e) { /* 保存できなくても切り替えは効く */ }
    syncLabel();
  });
  syncLabel();
}

document.addEventListener("DOMContentLoaded", async () => {
  setupThemeToggle();
  try {
    const site = await loadJSON("data/site.json");
    fillSite(site);
    const works = await loadJSON("data/works.json");
    renderWorks(works);
  } catch (err) {
    // JSON が読めない場合でも、HTML に書かれた仮の表示は残る。
    console.error(err);
  }
  observeFadeIns();
});
