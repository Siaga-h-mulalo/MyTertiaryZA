// ============================================================
// MyTertiary ZA — Full script.js
// ============================================================

// ---- Firebase imports (for live Matric Results) ----
import { db } from "./firebase-config.js";
import { doc, onSnapshot } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

// ---------- INSTITUTIONS DATA ----------
const STATIC_INSTITUTIONS = [{
    id: 1, name: "University of Cape Town", abbr: "UCT", type: "University",
    province: "Western Cape", city: "Cape Town",
    description: "A leading research-intensive university known for academic excellence, innovation, and strong programmes across science, engineering, medicine, commerce, law, and the humanities.",
    website: "https://www.uct.ac.za/", appUrl: "https://applyonline.uct.ac.za/",
    appOpenDate: "April 2026", appCloseDate: "September 2026",
    appFee: "R100", appPeriodOpen: "April", appPeriodClose: "September", status: "open",
    logo: "uct.jpeg"
}, {
    id: 2, name: "University of the Witwatersrand", abbr: "Wits", type: "University",
    province: "Gauteng", city: "Johannesburg",
    description: "A research-driven university recognised for academic excellence and strong programmes in medicine, engineering, science, commerce, law, and the humanities.",
    website: "https://www.wits.ac.za/", appUrl: "https://www.wits.ac.za/applications/",
    appOpenDate: "", appCloseDate: "", appFee: "",
    appPeriodOpen: "March", appPeriodClose: "September", status: "open",
    logo: "wits.jpeg"
}, {
    id: 3, name: "University of Pretoria", abbr: "UP", type: "University",
    province: "Gauteng", city: "Pretoria",
    description: "A comprehensive university offering a wide range of programmes, with strong academic and research opportunities across engineering, health sciences, law, education, business, and science.",
    website: "https://www.up.ac.za/", appUrl: "https://www.up.ac.za/online-application",
    appOpenDate: "", appCloseDate: "", appFee: "",
    appPeriodOpen: "April", appPeriodClose: "September", status: "open",
    logo: "up.jpeg"
}, {
    id: 4, name: "Stellenbosch University", abbr: "SU", type: "University",
    province: "Western Cape", city: "Stellenbosch",
    description: "A research-intensive university known for academic excellence, innovation, and strong programmes in science, engineering, medicine, agriculture, business, law, and the humanities.",
    website: "https://www.sun.ac.za/", appUrl: "https://student.sun.ac.za/",
    appOpenDate: "", appCloseDate: "", appFee: "",
    appPeriodOpen: "March", appPeriodClose: "September", status: "open",
    logo: "sun.jpeg"
}, {
    id: 5, name: "University of Johannesburg", abbr: "UJ", type: "University",
    province: "Gauteng", city: "Johannesburg",
    description: "A modern, comprehensive university offering career-focused and research-based programmes across engineering, technology, business, health sciences, education, and the humanities.",
    website: "https://www.uj.ac.za/", appUrl: "https://www.uj.ac.za/apply/",
    appOpenDate: "", appCloseDate: "", appFee: "",
    appPeriodOpen: "April", appPeriodClose: "October", status: "open",
    logo: "uj.jpeg"
}, {
    id: 6, name: "University of KwaZulu-Natal", abbr: "UKZN", type: "University",
    province: "KwaZulu-Natal", city: "Durban",
    description: "A major research university offering diverse programmes with particular strengths in health sciences, engineering, agriculture, science, humanities, law, and commerce.",
    website: "https://www.ukzn.ac.za/", appUrl: "https://applications.ukzn.ac.za/apply/",
    appOpenDate: "", appCloseDate: "", appFee: "",
    appPeriodOpen: "April", appPeriodClose: "September", status: "open",
    logo: "ukzn.jpeg"
}, {
    id: 7, name: "University of the Free State", abbr: "UFS", type: "University",
    province: "Free State", city: "Bloemfontein",
    description: "A comprehensive university providing diverse academic opportunities across education, law, health sciences, humanities, natural sciences, business, and other disciplines.",
    website: "https://www.ufs.ac.za/", appUrl: "https://apply.ufs.ac.za/Application/Start",
    appOpenDate: "", appCloseDate: "", appFee: "",
    appPeriodOpen: "April", appPeriodClose: "September", status: "open",
    logo: "ufs.jpeg"
}, {
    id: 8, name: "North-West University", abbr: "NWU", type: "University",
    province: "North West", city: "Potchefstroom",
    description: "A multi-campus university known for quality teaching and research, offering programmes across education, engineering, health sciences, business, law, science, and the humanities.",
    website: "https://www.nwu.ac.za/", appUrl: "https://studies.nwu.ac.za/apply",
    appOpenDate: "", appCloseDate: "", appFee: "",
    appPeriodOpen: "April", appPeriodClose: "September", status: "open",
    logo: "nwu.jpeg"
}, {
    id: 9, name: "University of the Western Cape", abbr: "UWC", type: "University",
    province: "Western Cape", city: "Cape Town",
    description: "A research-oriented university committed to academic excellence, innovation, and social impact, with programmes spanning law, health sciences, education, science, and the humanities.",
    website: "https://www.uwc.ac.za/", appUrl: "https://www.uwc.ac.za/admission-and-enrolment/apply",
    appOpenDate: "", appCloseDate: "", appFee: "",
    appPeriodOpen: "April", appPeriodClose: "September", status: "open",
    logo: "uwc.jpeg"
}, {
    id: 10, name: "Rhodes University", abbr: "RU", type: "University",
    province: "Eastern Cape", city: "Makhanda",
    description: "A research-intensive university known for its strong academic environment, personalised learning experience, and excellence in journalism, humanities, science, commerce, and research.",
    website: "https://www.ru.ac.za/", appUrl: "https://ross.ru.ac.za/",
    appOpenDate: "", appCloseDate: "", appFee: "",
    appPeriodOpen: "April", appPeriodClose: "September", status: "open",
    logo: "ru.jpeg"
}, {
    id: 11, name: "University of South Africa", abbr: "UNISA", type: "University",
    province: "Gauteng", city: "Pretoria",
    description: "Africa's leading open-distance learning university, providing flexible study opportunities across a wide range of undergraduate, postgraduate, and professional programmes.",
    website: "https://www.unisa.ac.za/", appUrl: "https://www.unisa.ac.za/sites/corporate/default/Apply-for-admission",
    appOpenDate: "", appCloseDate: "", appFee: "",
    appPeriodOpen: "August", appPeriodClose: "October", status: "open",
    logo: "unisa.jpeg"
}, {
    id: 12, name: "University of Limpopo", abbr: "UL", type: "University",
    province: "Limpopo", city: "Polokwane",
    description: "A comprehensive university focused on academic development, research, and community engagement, offering programmes in health sciences, science, education, humanities, management, and agriculture.",
    website: "https://www.ul.ac.za/", appUrl: "https://www.ul.ac.za/",
    appOpenDate: "", appCloseDate: "", appFee: "",
    appPeriodOpen: "April", appPeriodClose: "September", status: "open",
    logo: "ul.jpeg"
}, {
    id: 13, name: "University of Venda", abbr: "UNIVEN", type: "University",
    province: "Limpopo", city: "Thohoyandou",
    description: "A comprehensive university committed to producing skilled graduates through teaching, research, innovation, and community engagement across science, technology, agriculture, health, education, and humanities.",
    website: "https://www.univen.ac.za/", appUrl: "https://www.univen.ac.za/students/how-to-apply/",
    appOpenDate: "", appCloseDate: "", appFee: "",
    appPeriodOpen: "April", appPeriodClose: "September", status: "open",
    logo: "univen.jpeg"
}, {
    id: 14, name: "University of Zululand", abbr: "UNIZULU", type: "University",
    province: "KwaZulu-Natal", city: "Richards Bay",
    description: "A comprehensive university offering career-focused and academic programmes across education, science, commerce, law, agriculture, arts, and humanities.",
    website: "https://www.unizulu.ac.za/", appUrl: "https://www.unizulu.ac.za/apply/",
    appOpenDate: "", appCloseDate: "", appFee: "",
    appPeriodOpen: "April", appPeriodClose: "September", status: "open",
    logo: "unizulu.jpeg"
}, {
    id: 15, name: "University of Fort Hare", abbr: "UFH", type: "University",
    province: "Eastern Cape", city: "Alice",
    description: "A historically significant university with a strong tradition of academic development, research, leadership, and community engagement across diverse fields of study.",
    website: "https://www.ufh.ac.za/", appUrl: "https://www.ufh.ac.za/apply/",
    appOpenDate: "", appCloseDate: "", appFee: "",
    appPeriodOpen: "April", appPeriodClose: "September", status: "open",
    logo: "ufh.jpeg"
}, {
    id: 16, name: "Walter Sisulu University", abbr: "WSU", type: "University",
    province: "Eastern Cape", city: "Mthatha",
    description: "A comprehensive university focused on accessible higher education, professional development, research, and community impact across health sciences, business, education, science, and humanities.",
    website: "https://www.wsu.ac.za/", appUrl: "https://applications.wsu.ac.za/",
    appOpenDate: "", appCloseDate: "", appFee: "",
    appPeriodOpen: "April", appPeriodClose: "September", status: "open",
    logo: "wsu.jpeg"
}, {
    id: 17, name: "University of Mpumalanga", abbr: "UMP", type: "University",
    province: "Mpumalanga", city: "Mbombela",
    description: "A young, comprehensive university offering career-focused programmes in agriculture, education, ICT, hospitality, and management sciences, designed to meet regional and national needs.",
    website: "https://www.ump.ac.za/", appUrl: "https://www.ump.ac.za/apply/",
    appOpenDate: "", appCloseDate: "", appFee: "",
    appPeriodOpen: "April", appPeriodClose: "September", status: "open",
    logo: "ump.jpeg"
}, {
    id: 18, name: "Sol Plaatje University", abbr: "SPU", type: "University",
    province: "Northern Cape", city: "Kimberley",
    description: "The Northern Cape's flagship university, focused on teacher education, commerce, ICT, and heritage studies, with a growing research and innovation agenda.",
    website: "https://www.spu.ac.za/", appUrl: "https://www.spu.ac.za/apply/",
    appOpenDate: "", appCloseDate: "", appFee: "",
    appPeriodOpen: "April", appPeriodClose: "September", status: "open",
    logo: "spu.jpeg"
}, {
    id: 19, name: "Central University of Technology", abbr: "CUT", type: "University of Technology",
    province: "Free State", city: "Bloemfontein",
    description: "A university of technology focused on applied research, innovation, and industry-aligned programmes in engineering, ICT, health, business, and education.",
    website: "https://www.cut.ac.za/", appUrl: "https://www.cut.ac.za/apply/",
    appOpenDate: "", appCloseDate: "", appFee: "",
    appPeriodOpen: "April", appPeriodClose: "September", status: "open",
    logo: "cut.jpeg"
}, {
    id: 20, name: "Vaal University of Technology", abbr: "VUT", type: "University of Technology",
    province: "Gauteng", city: "Vanderbijlpark",
    description: "A university of technology offering career-focused programmes in engineering, applied sciences, ICT, management, and health sciences, with strong industry links.",
    website: "https://www.vut.ac.za/", appUrl: "https://www.vut.ac.za/apply/",
    appOpenDate: "", appCloseDate: "", appFee: "",
    appPeriodOpen: "April", appPeriodClose: "September", status: "open",
    logo: "vut.jpeg"
}, {
    id: 21, name: "Tshwane University of Technology", abbr: "TUT", type: "University of Technology",
    province: "Gauteng", city: "Pretoria",
    description: "One of South Africa's largest universities of technology, offering practical, industry-relevant programmes across engineering, ICT, business, health, and the arts.",
    website: "https://www.tut.ac.za/", appUrl: "https://www.tut.ac.za/apply/",
    appOpenDate: "", appCloseDate: "", appFee: "",
    appPeriodOpen: "April", appPeriodClose: "September", status: "open",
    logo: "tut.jpeg"
}, {
    id: 22, name: "Durban University of Technology", abbr: "DUT", type: "University of Technology",
    province: "KwaZulu-Natal", city: "Durban",
    description: "A university of technology known for applied research and career-focused programmes in engineering, health sciences, business, ICT, and the arts.",
    website: "https://www.dut.ac.za/", appUrl: "https://www.dut.ac.za/apply/",
    appOpenDate: "", appCloseDate: "", appFee: "",
    appPeriodOpen: "April", appPeriodClose: "September", status: "open",
    logo: "dut.jpeg"
}, {
    id: 23, name: "Mangosuthu University of Technology", abbr: "MUT", type: "University of Technology",
    province: "KwaZulu-Natal", city: "Umlazi",
    description: "A university of technology focused on engineering, health sciences, management, and ICT, with a strong commitment to community development.",
    website: "https://www.mut.ac.za/", appUrl: "https://www.mut.ac.za/apply/",
    appOpenDate: "", appCloseDate: "", appFee: "",
    appPeriodOpen: "April", appPeriodClose: "September", status: "open",
    logo: "mut.jpeg"
}, {
    id: 24, name: "Cape Peninsula University of Technology", abbr: "CPUT", type: "University of Technology",
    province: "Western Cape", city: "Cape Town",
    description: "The Western Cape's largest university of technology, offering applied programmes in engineering, ICT, health, business, education, and design.",
    website: "https://www.cput.ac.za/", appUrl: "https://www.cput.ac.za/apply/",
    appOpenDate: "", appCloseDate: "", appFee: "",
    appPeriodOpen: "April", appPeriodClose: "September", status: "open",
    logo: "cput.jpeg"
}, {
    id: 25, name: "Sefako Makgatho Health Sciences University", abbr: "SMU", type: "University",
    province: "Gauteng", city: "Pretoria",
    description: "A specialised health sciences university offering programmes in medicine, dentistry, pharmacy, allied health, and nursing, with a strong clinical focus.",
    website: "https://www.smu.ac.za/", appUrl: "https://www.smu.ac.za/apply/",
    appOpenDate: "", appCloseDate: "", appFee: "",
    appPeriodOpen: "April", appPeriodClose: "September", status: "open",
    logo: "smu.jpeg"
}, {
    id: 26, name: "Nelson Mandela University", abbr: "NMU", type: "University",
    province: "Eastern Cape", city: "Port Elizabeth",
    description: "A comprehensive university named after Nelson Mandela, offering programmes across business, engineering, health sciences, education, law, science, and the arts.",
    website: "https://www.mandela.ac.za/", appUrl: "https://www.mandela.ac.za/apply/",
    appOpenDate: "", appCloseDate: "", appFee: "",
    appPeriodOpen: "April", appPeriodClose: "September", status: "open",
    logo: "nmu.jpeg"
}];

window.STATIC_INSTITUTIONS = STATIC_INSTITUTIONS;
window.MyTertiaryInstitutions = STATIC_INSTITUTIONS;

// ============================================================
// HELPERS
// ============================================================
const $  = (id) => document.getElementById(id);
const $$all = (sel) => Array.from(document.querySelectorAll(sel));

const LOGO_FALLBACK = "mytertiaryza-favicon.png";

function escapeHTML(s) {
  return String(s || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function getBaseURL() {
  return window.APP_BASE_URL || (window.location.origin + "/");
}

function assetUrl(relPath) {
  const clean = String(relPath || "").replace(/^\/+/, "");
  return getBaseURL() + clean;
}

function logoSrcCandidates(fileName) {
  const raw = (fileName || "").trim();
  if (!raw) return [assetUrl(LOGO_FALLBACK)];

  const base = assetUrl(raw);
  const candidates = [base];

  const m = raw.match(/^(.+?)\.([A-Za-z0-9]+)$/);
  if (m) {
    const stem = m[1];
    const exts = ["jpeg", "jpg", "png", "webp", "JPEG", "JPG", "PNG", "WEBP"];
    exts.forEach(ext => {
      const url = assetUrl(`${stem}.${ext}`);
      if (!candidates.includes(url)) candidates.push(url);
    });
  } else {
    ["jpeg", "jpg", "png"].forEach(ext => candidates.push(assetUrl(`${raw}.${ext}`)));
  }

  candidates.push(assetUrl(LOGO_FALLBACK));
  return candidates;
}

function logoTag(inst, size = 48) {
  const candidates = logoSrcCandidates(inst.logo);
  const primary = candidates[0];
  const alt = `${inst.name || "Institution"} logo`;
  const chain = candidates.slice(1).map(escapeHTML).join("|");

  return `<img class="inst-logo" src="${escapeHTML(primary)}" alt="${escapeHTML(alt)}"
            loading="eager"
            data-fallbacks="${chain}"
            onerror="(function(el){
              var list=(el.getAttribute('data-fallbacks')||'').split('|').filter(Boolean);
              if(!list.length){el.onerror=null;return;}
              var next=list.shift();
              el.setAttribute('data-fallbacks', list.join('|'));
              el.src=next;
            })(this);"
            style="width:${size}px;height:${size}px; object-fit: contain;">`;
}

// ============================================================
// DIRECTORY / CARDS
// ============================================================
let activeTab = "all";
let provinceFilter = "";
let searchFilter = "";

function getAllInstitutions() {
  const live = (window.MyTertiaryData?.universities || []).map(u => ({
    id: u._id || u.id,
    name: u.name,
    abbr: u.abbreviation || u.abbr,
    type: u.type,
    province: u.province,
    city: u.city,
    description: u.description,
    website: u.websiteUrl || u.website,
    appUrl: u.applicationUrl || u.appUrl,
    appOpenDate: u.applicationOpeningDate,
    appCloseDate: u.applicationClosingDate,
    appFee: u.applicationFee,
    status: u.applicationStatus || u.status,
    logo: u.logo
  }));
  return live.length ? live : STATIC_INSTITUTIONS;
}

function updateQuickStats() {
  const all = getAllInstitutions();
  const uniEl = $("statUniversities");
  const techEl = $("statTech");
  const colEl = $("statColleges");
  if (uniEl) uniEl.textContent = all.filter(i => i.type !== "College").length;
  if (techEl) techEl.textContent = all.filter(i => (i.type || "").includes("Technology")).length;
  if (colEl) colEl.textContent = all.filter(i => i.type === "College").length;
}

function renderInstitutions() {
  const grid = $("cardGrid");
  if (!grid) return;

  let list = getAllInstitutions();

  if (activeTab === "university") {
    list = list.filter(i => i.type === "University");
  } else if (activeTab === "tech") {
    list = list.filter(i => (i.type || "").includes("Technology"));
  } else if (activeTab === "college") {
    list = list.filter(i => i.type === "College");
  }

  if (provinceFilter) {
    list = list.filter(i => i.province === provinceFilter);
  }

  if (searchFilter) {
    const q = searchFilter.toLowerCase();
    list = list.filter(i =>
      (i.name || "").toLowerCase().includes(q) ||
      (i.abbr || "").toLowerCase().includes(q)
    );
  }

  const countEl = $("resultCount");
  if (countEl) countEl.textContent = `${list.length} institution${list.length === 1 ? "" : "s"}`;

  if (!list.length) {
    grid.innerHTML = `<p style="padding:24px;text-align:center;color:var(--text-muted);">No institutions match your filters.</p>`;
    updateQuickStats();
    updateCarouselArrows();
    return;
  }

  grid.innerHTML = list.map(inst => `
    <div class="institution-card" data-id="${escapeHTML(String(inst.id))}">
      <div class="institution-card-header">
        ${logoTag(inst, 56)}
        <div class="institution-card-title">
          <h3>${escapeHTML(inst.name || "")}</h3>
          <span class="inst-abbr">${escapeHTML(inst.abbr || "")}</span>
        </div>
      </div>
      <div class="institution-card-body">
        <p class="inst-location">
          <i class="fas fa-location-dot"></i>
          ${escapeHTML(inst.city || "")}${inst.city && inst.province ? ", " : ""}${escapeHTML(inst.province || "")}
        </p>
        <p class="inst-desc">${escapeHTML((inst.description || "").slice(0, 120))}${inst.description && inst.description.length > 120 ? "…" : ""}</p>
      </div>
      <div class="institution-card-actions" style="display: flex; flex-direction: column; gap: 8px;">
        <div style="display: flex; gap: 8px; width: 100%;">
            <button class="btn btn-details" style="flex:1;" data-details="${escapeHTML(String(inst.id))}">
              <i class="fas fa-circle-info"></i> Details
            </button>
            <button class="btn btn-details" style="flex:1; background: rgba(15,23,42,0.06); color: var(--text-secondary);" data-campus="${escapeHTML(String(inst.id))}">
              <i class="fas fa-camera"></i> View Campus
            </button>
        </div>
        <a class="btn btn-apply" style="width: 100%;" href="${escapeHTML(inst.appUrl || inst.website || "#")}"
           ${inst.appUrl ? 'target="_blank" rel="noopener noreferrer"' : ""}>
          <i class="fas fa-paper-plane"></i> Apply Now
        </a>
      </div>
    </div>
  `).join("");

  grid.querySelectorAll("[data-details]").forEach(btn => {
    btn.addEventListener("click", () => openDetailModal(btn.dataset.details));
  });

  grid.querySelectorAll("[data-campus]").forEach(btn => {
    btn.addEventListener("click", () => openCampusModal(btn.dataset.campus));
  });

  updateQuickStats();
  updateCarouselArrows();
}

// ============================================================
// DETAIL MODAL
// ============================================================
function openDetailModal(id) {
  const inst = getAllInstitutions().find(i => String(i.id) === String(id));
  if (!inst) return;
  const content = $("modalContent");
  if (!content) return;

  content.innerHTML = `
    <div class="modal-institution-header">
      ${logoTag(inst, 80)}
      <div>
        <h2>${escapeHTML(inst.name || "")}</h2>
        <p class="modal-subtitle">${escapeHTML(inst.abbr || "")}${inst.city ? " · " + escapeHTML(inst.city) : ""}${inst.province ? ", " + escapeHTML(inst.province) : ""}</p>
      </div>
    </div>
    <div class="modal-section">
      <h4>About</h4>
      <p>${escapeHTML(inst.description || "")}</p>
    </div>
    <div class="modal-section modal-grid">
      <div><label>Application Open</label><span>${escapeHTML(inst.appOpenDate || "—")}</span></div>
      <div><label>Application Close</label><span>${escapeHTML(inst.appCloseDate || "—")}</span></div>
      <div><label>Application Fee</label><span>${escapeHTML(inst.appFee || "—")}</span></div>
    </div>
    <div class="modal-actions">
      <a class="btn btn-apply" href="${escapeHTML(inst.appUrl || inst.website || "#")}"
         ${inst.appUrl ? 'target="_blank" rel="noopener noreferrer"' : ""}>
        <i class="fas fa-paper-plane"></i> Apply Now
      </a>
      <button class="btn btn-details" data-campus="${escapeHTML(String(inst.id))}" style="background: rgba(15,23,42,0.06); color: var(--text-secondary);">
        <i class="fas fa-camera"></i> View Campus
      </button>
      <a class="btn btn-details" href="${escapeHTML(inst.website || "#")}"
         ${inst.website ? 'target="_blank" rel="noopener noreferrer"' : ""}>
        <i class="fas fa-globe"></i> Website
      </a>
    </div>
  `;

  content.querySelector("[data-campus]")?.addEventListener("click", (e) => {
      $("detailModal")?.classList.remove("show");
      openCampusModal(e.currentTarget.dataset.campus);
  });

  $("detailModal")?.classList.add("show");
}

// ============================================================
// CAMPUS GALLERY MODAL
// ============================================================
function openCampusModal(id) {
  const inst = getAllInstitutions().find(i => String(i.id) === String(id));
  if (!inst) return;

  $("campusModalTitle").innerHTML =
    `<i class="fas fa-images" style="color:var(--primary-green);"></i> ${escapeHTML(inst.name)} Campus`;

  const grid = $("campusGalleryGrid");
  const emptyState = $("campusEmptyState");
  grid.innerHTML = "";
  emptyState.style.display = "none";

  const abbrRaw = (inst.abbr || inst.abbreviation || "").toString().trim();
  const abbrUpper = abbrRaw.toUpperCase().replace(/[^A-Z0-9]/g, "");

  const stem = `${abbrUpper}.CAMP`;
  const exts = ["JPEG", "jpeg", "JPG", "jpg", "PNG", "png"];
  const candidates = exts.map(ext => assetUrl(`campuses/${stem}.${ext}`));

  function attachLightbox(el) {
    el.addEventListener("click", () => {
      const lb = document.createElement("div");
      lb.style.cssText =
        "position:fixed;inset:0;background:rgba(15,23,42,.9);z-index:99999;display:flex;align-items:center;justify-content:center;padding:24px;cursor:zoom-out;";
      const big = document.createElement("img");
      big.src = el.src;
      big.alt = el.alt;
      big.style.cssText =
        "max-width:100%;max-height:100%;border-radius:12px;box-shadow:0 25px 60px rgba(0,0,0,.5);";
      lb.appendChild(big);
      lb.addEventListener("click", () => lb.remove());
      document.body.appendChild(lb);
    });
  }

  function tryLoad(index) {
    if (index >= candidates.length) {
      grid.innerHTML = "";
      emptyState.style.display = "block";
      return;
    }

    const test = new Image();
    test.alt = `${inst.name} Campus`;
    test.loading = "lazy";
    test.style.cursor = "pointer";

    test.onload = () => {
      grid.appendChild(test);
      attachLightbox(test);
      emptyState.style.display = "none";
    };

    test.onerror = () => {
      tryLoad(index + 1);
    };

    test.src = candidates[index];
  }

  tryLoad(0);

  $("campusModal").classList.add("show");
}

// ============================================================
// AUTOCOMPLETE SEARCH LOGIC
// ============================================================
function initSearch() {
    const searchInput = $("topSearch");
    const autocompleteBox = $("searchAutocomplete");
    const directorySection = $("directory");

    if (!searchInput || !autocompleteBox) return;

    function buildAutocomplete(query) {
        autocompleteBox.innerHTML = "";

        if (!query) {
            autocompleteBox.style.display = "none";
            return;
        }

        const matches = getAllInstitutions().filter(inst =>
            (inst.name || "").toLowerCase().includes(query) ||
            (inst.abbr || "").toLowerCase().includes(query)
        ).slice(0, 6);

        if (matches.length === 0) {
            autocompleteBox.style.display = "none";
            return;
        }

        autocompleteBox.innerHTML = matches.map(inst => `
            <div class="autocomplete-item"
                 data-id="${escapeHTML(String(inst.id))}"
                 data-name="${escapeHTML(inst.name || "")}">
                ${logoTag(inst, 28)}
                <div>
                    <div style="font-weight: 600; font-size: 0.9rem; color: var(--text-primary);">${escapeHTML(inst.name)}</div>
                    <div style="font-size: 0.75rem; color: var(--text-muted);">${escapeHTML(inst.abbr)} · ${escapeHTML(inst.province)}</div>
                </div>
            </div>
        `).join("");

        autocompleteBox.style.display = "block";
    }

    autocompleteBox.addEventListener("click", (e) => {
        const item = e.target.closest(".autocomplete-item");
        if (!item) return;
        selectSearchResult(item.dataset.id, item.dataset.name);
    });

    searchInput.addEventListener("input", (e) => {
        const query = e.target.value.toLowerCase().trim();
        buildAutocomplete(query);

        if (!query) {
            searchFilter = "";
            renderInstitutions();
        }
    });

    searchInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            e.preventDefault();
            const firstItem = autocompleteBox.querySelector(".autocomplete-item");
            if (firstItem && autocompleteBox.style.display === "block") {
                firstItem.click();
            } else {
                searchFilter = searchInput.value.trim();
                renderInstitutions();
                if (directorySection) {
                    window.scrollTo({ top: directorySection.offsetTop - 100, behavior: "smooth" });
                }
            }
        }
    });

    document.addEventListener("click", (e) => {
        if (!searchInput.contains(e.target) && !autocompleteBox.contains(e.target)) {
            autocompleteBox.style.display = "none";
        }
    });

    const clearBtn = $("topSearchClear");
    if (clearBtn) {
        const syncClearBtn = () => {
            clearBtn.classList.toggle("show", searchInput.value.length > 0);
        };
        searchInput.addEventListener("input", syncClearBtn);
        clearBtn.addEventListener("click", () => {
            searchInput.value = "";
            searchFilter = "";
            autocompleteBox.style.display = "none";
            syncClearBtn();
            renderInstitutions();
        });
    }

    // ---- Mobile search (mirrors top search) ----
    const mobileInput = $("mobileSearch");
    const mobileBox = $("mobileSearchAutocomplete");
    const mobileClear = $("mobileSearchClear");

    if (mobileInput && mobileBox) {
        mobileInput.addEventListener("input", (e) => {
            const query = e.target.value.toLowerCase().trim();
            mobileBox.innerHTML = "";

            if (mobileClear) mobileClear.classList.toggle("show", e.target.value.length > 0);

            if (!query) {
                mobileBox.style.display = "none";
                searchFilter = "";
                renderInstitutions();
                return;
            }

            const matches = getAllInstitutions().filter(inst =>
                (inst.name || "").toLowerCase().includes(query) ||
                (inst.abbr || "").toLowerCase().includes(query)
            ).slice(0, 6);

            if (matches.length === 0) {
                mobileBox.style.display = "none";
                return;
            }

            mobileBox.innerHTML = matches.map(inst => `
                <div class="autocomplete-item"
                     data-id="${escapeHTML(String(inst.id))}"
                     data-name="${escapeHTML(inst.name || "")}">
                    ${logoTag(inst, 28)}
                    <div>
                        <div style="font-weight: 600; font-size: 0.9rem; color: var(--text-primary);">${escapeHTML(inst.name)}</div>
                        <div style="font-size: 0.75rem; color: var(--text-muted);">${escapeHTML(inst.abbr)} · ${escapeHTML(inst.province)}</div>
                    </div>
                </div>
            `).join("");

            mobileBox.style.display = "block";
        });

        mobileBox.addEventListener("click", (e) => {
            const item = e.target.closest(".autocomplete-item");
            if (!item) return;
            if (mobileInput) mobileInput.value = item.dataset.name || "";
            mobileBox.style.display = "none";
            if (mobileClear) mobileClear.classList.remove("show");
            selectSearchResult(item.dataset.id, item.dataset.name);
        });

        document.addEventListener("click", (e) => {
            if (!mobileInput.contains(e.target) && !mobileBox.contains(e.target)) {
                mobileBox.style.display = "none";
            }
        });

        mobileInput.addEventListener("keydown", (e) => {
            if (e.key === "Enter") {
                e.preventDefault();
                const firstItem = mobileBox.querySelector(".autocomplete-item");
                if (firstItem && mobileBox.style.display === "block") {
                    firstItem.click();
                } else {
                    searchFilter = mobileInput.value.trim();
                    renderInstitutions();
                    if (directorySection) {
                        const y = directorySection.getBoundingClientRect().top + window.pageYOffset - 100;
                        window.scrollTo({ top: y, behavior: "smooth" });
                    }
                }
            }
        });
    }

    if (mobileClear && mobileInput) {
        mobileClear.addEventListener("click", () => {
            mobileInput.value = "";
            searchFilter = "";
            if (mobileBox) mobileBox.style.display = "none";
            mobileClear.classList.remove("show");
            renderInstitutions();
        });
    }
}

window.selectSearchResult = function(id, name) {
    const searchInput = $("topSearch");
    const autocompleteBox = $("searchAutocomplete");
    const mobileInput = $("mobileSearch");
    const mobileBox = $("mobileSearchAutocomplete");
    const directorySection = $("directory");

    if (searchInput) searchInput.value = name;
    if (mobileInput) mobileInput.value = name;
    if (autocompleteBox) autocompleteBox.style.display = "none";
    if (mobileBox) mobileBox.style.display = "none";

    $("topSearchClear")?.classList.toggle("show", !!name);
    $("mobileSearchClear")?.classList.toggle("show", !!name);

    searchFilter = name;
    activeTab = "all";
    provinceFilter = "";

    $$all("#tabContainer .tab").forEach(t => t.classList.remove("active"));
    $$all("#tabContainer .tab")[0]?.classList.add("active");
    const provSelect = $("provinceFilter");
    if (provSelect) provSelect.value = "";

    renderInstitutions();

    if (directorySection) {
        const yOffset = -100;
        const y = directorySection.getBoundingClientRect().top + window.pageYOffset + yOffset;
        window.scrollTo({ top: y, behavior: "smooth" });
    }
};

// ============================================================
// CAROUSEL ARROWS
// ============================================================
function updateCarouselArrows() {
  const grid = $("cardGrid");
  const prev = $("carouselPrev");
  const next = $("carouselNext");
  if (!grid || !prev || !next) return;

  const maxScroll = grid.scrollWidth - grid.clientWidth;
  prev.disabled = grid.scrollLeft <= 2;
  next.disabled = grid.scrollLeft >= maxScroll - 2;
}

function initCarousel() {
  const grid = $("cardGrid");
  const prev = $("carouselPrev");
  const next = $("carouselNext");
  if (!grid) return;

  prev?.addEventListener("click", () => {
    grid.scrollBy({ left: -grid.clientWidth * 0.85, behavior: "smooth" });
  });
  next?.addEventListener("click", () => {
    grid.scrollBy({ left: grid.clientWidth * 0.85, behavior: "smooth" });
  });

  grid.addEventListener("scroll", () => {
    window.requestAnimationFrame(updateCarouselArrows);
  });

  window.addEventListener("resize", updateCarouselArrows);

  updateCarouselArrows();
}

// ============================================================
// ============================================================
// dziupdate
// ============================================================
function initTicker() {
  const track = $("updatesScroll");
  if (!track) return;

  const items = [
    { tag: "NSFAS", text: "Applications open 18 Sep – 31 Oct" },
    { tag: "UCT", text: "Applications close September 2026" },
    { tag: "Wits", text: "Applications open March – September" },
    { tag: "UP", text: "Online applications open April" },
    { tag: "UJ", text: "Applications close October" },
    { tag: "UNISA", text: "Applications open August – October" },
    { tag: "CPUT", text: "Apply online for 2026" },
    { tag: "DUT", text: "Applications open April" }
  ];

  track.innerHTML = items.map(it => `
    <span class="update-chip" data-query="${escapeHTML(it.tag)}">
      <span class="dot"></span>
      <strong>${escapeHTML(it.tag)}</strong> ${escapeHTML(it.text)}
    </span>
  `).join("");

  track.addEventListener("click", (e) => {
    const chip = e.target.closest(".update-chip");
    if (!chip) return;
    const q = chip.dataset.query;
    const searchInput = $("topSearch");
    if (searchInput) searchInput.value = q;
    searchFilter = q;
    renderInstitutions();
    const dir = $("directory");
    if (dir) {
      const y = dir.getBoundingClientRect().top + window.pageYOffset - 100;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  });

  // Drag-to-scroll (mouse) — touch works natively
  let isDown = false, startX = 0, scrollLeft = 0;
  track.addEventListener("mousedown", (e) => {
    isDown = true;
    startX = e.pageX - track.offsetLeft;
    scrollLeft = track.scrollLeft;
    track.style.cursor = "grabbing";
  });
  track.addEventListener("mouseleave", () => {
    isDown = false;
    track.style.cursor = "grab";
  });
  track.addEventListener("mouseup", () => {
    isDown = false;
    track.style.cursor = "grab";
  });
  track.addEventListener("mousemove", (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - track.offsetLeft;
    const walk = (x - startX) * 1.5;
    track.scrollLeft = scrollLeft - walk;
  });
}
// ============================================================


// ============================================================
// FILTER / TAB BINDINGS
// ============================================================
function initDirectory() {
  const grid = $("cardGrid");
  if (!grid) return;

  $$all("#tabContainer .tab").forEach(tab => {
    tab.addEventListener("click", () => {
      $$all("#tabContainer .tab").forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      activeTab = tab.dataset.tab;

      searchFilter = "";
      if ($("topSearch")) $("topSearch").value = "";
      if ($("mobileSearch")) $("mobileSearch").value = "";
      $("topSearchClear")?.classList.remove("show");
      $("mobileSearchClear")?.classList.remove("show");

      renderInstitutions();
      grid.scrollTo({ left: 0, behavior: "smooth" });
    });
  });

  $("provinceFilter")?.addEventListener("change", (e) => {
    provinceFilter = e.target.value;
    renderInstitutions();
    grid.scrollTo({ left: 0, behavior: "smooth" });
  });

  renderInstitutions();
}

// ============================================================
// MODAL BINDINGS
// ============================================================
function initModals() {
  ["detailModal", "qualModal", "dashboardModal", "developerModal", "campusModal"].forEach(id => {
    const modal = $(id);
    if (!modal) return;
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.classList.remove("show");
    });
  });

  $("modalClose")?.addEventListener("click", () => $("detailModal")?.classList.remove("show"));
  $("qualModalClose")?.addEventListener("click", () => $("qualModal")?.classList.remove("show"));
  $("dashboardModalClose")?.addEventListener("click", () => $("dashboardModal")?.classList.remove("show"));
  $("developerModalClose")?.addEventListener("click", () => $("developerModal")?.classList.remove("show"));
  $("developerModalCancel")?.addEventListener("click", () => $("developerModal")?.classList.remove("show"));
  $("campusModalClose")?.addEventListener("click", () => $("campusModal")?.classList.remove("show"));

  $("developerLink")?.addEventListener("click", (e) => {
    e.preventDefault();
    $("developerModal")?.classList.add("show");
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      ["detailModal", "qualModal", "dashboardModal", "developerModal", "campusModal"].forEach(id => {
        $(id)?.classList.remove("show");
      });
    }
  });
}

// ============================================================
// NAVIGATION (sidebar + mobile + drawer + scrollspy)
// ============================================================
function scrollToSection(sectionId) {
  const el = $(sectionId);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

function initNavigation() {
  $$all(".left-sidebar .nav-item").forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      scrollToSection(link.dataset.section);
    });
  });

  $$all(".mobile-nav-item[data-target]").forEach(btn => {
    btn.addEventListener("click", () => {
      $$all(".mobile-nav-item").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      scrollToSection(btn.dataset.target);
    });
  });

  const drawer = $("mobileDrawer");
  const overlay = $("mobileDrawerOverlay");
  const openDrawer = () => {
    drawer?.classList.add("open");
    drawer?.setAttribute("aria-hidden", "false");
    overlay?.classList.add("show");
  };
  const closeDrawer = () => {
    drawer?.classList.remove("open");
    drawer?.setAttribute("aria-hidden", "true");
    overlay?.classList.remove("show");
  };
  $("mobileNavMore")?.addEventListener("click", openDrawer);
  $("mobileDrawerClose")?.addEventListener("click", closeDrawer);
  overlay?.addEventListener("click", closeDrawer);

  $$all(".mobile-drawer-item[data-target]").forEach(btn => {
    btn.addEventListener("click", () => {
      scrollToSection(btn.dataset.target);
      closeDrawer();
    });
  });

  $("floatingHomeBtn")?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  const sections = $$all('main section[id]');
  const navLinks = $$all('.left-sidebar .nav-item');

  if (sections.length > 0 && navLinks.length > 0) {
      const observerOptions = {
          root: null,
          rootMargin: '-100px 0px -60% 0px',
          threshold: 0
      };

      const observer = new IntersectionObserver((entries) => {
          entries.forEach(entry => {
              if (entry.isIntersecting) {
                  const currentId = entry.target.id;
                  navLinks.forEach(link => {
                      link.classList.remove('active');
                      if (link.dataset.section === currentId) {
                          link.classList.add('active');
                      }
                  });
              }
          });
      }, observerOptions);

      sections.forEach(section => {
          observer.observe(section);
      });
  }
}

// ============================================================
// DASHBOARD MODAL
// ============================================================
function initDashboardModal() {
  const btn = $("dashboardIconBtn");
  if (!btn) return;
  btn.addEventListener("click", () => {
    const content = $("dashboardModalContent");
    if (content) {
      content.innerHTML = `
        <p style="color:var(--text-secondary);font-size:0.9rem;margin-bottom:12px;">Sign in to view your personalised dashboard, saved institutions, and application tracking.</p>
        <a href="student-login.html" class="btn btn-apply" style="display:inline-flex;">
          <i class="fas fa-user"></i> Sign In / Register
        </a>
      `;
    }
    $("dashboardModal")?.classList.add("show");
  });
}

// ============================================================
// AUTH STATE (keeps body class in sync with storage)
// ============================================================
function initAuthState() {
  function applyAuth() {
    let signedIn = false;
    try {
      signedIn = !!(localStorage.getItem("mytertiary_user") ||
                    localStorage.getItem("user") ||
                    sessionStorage.getItem("mytertiary_user"));
    } catch (_) { /* storage unavailable */ }

    if (signedIn) {
      document.body.classList.remove("is-guest");
      document.body.classList.add("is-signed-in");
    } else {
      document.body.classList.add("is-guest");
      document.body.classList.remove("is-signed-in");
    }
  }

  applyAuth();

  $("drawerSignOutBtn")?.addEventListener("click", () => {
    try {
      localStorage.removeItem("mytertiary_user");
      localStorage.removeItem("user");
      sessionStorage.removeItem("mytertiary_user");
    } catch (_) {}
    applyAuth();
  });

  window.addEventListener("storage", applyAuth);
}

// ============================================================
// 2026 MATRIC RESULTS — live from settings/matric2026
// ============================================================
const MATRIC_PROVINCES = [
  "Eastern Cape","Free State","Gauteng","KwaZulu-Natal","Limpopo",
  "Mpumalanga","Northern Cape","North West","Western Cape"
];

function renderMatricComingSoon() {
  const root = $("matricResultsRoot");
  if (!root) return;
  root.innerHTML = `
    <div class="matric-coming-soon">
      <div class="matric-coming-soon-icon"><i class="fas fa-hourglass-half"></i></div>
      <h3>Coming Soon</h3>
      <p>The 2026 Matric Results have not been officially released yet. This section will update automatically as soon as the Department of Basic Education publishes the results.</p>
    </div>`;
}

function renderMatricResults(data) {
  const root = $("matricResultsRoot");
  if (!root) return;

  if (!data || data.published !== true) {
    renderMatricComingSoon();
    return;
  }

  const nat = data.national || {};
  const provs = data.provinces || {};
  const anns = Array.isArray(data.announcements) ? data.announcements : [];
  const updates = Array.isArray(data.updates) ? data.updates : [];

  const passRate = nat.passRate ? String(nat.passRate) : "—";
  const passRateDisplay = passRate !== "—" && !passRate.includes("%")
    ? `${passRate}<small>%</small>` : passRate;

  const facts = [
    nat.year && { k: "Year", v: nat.year },
    nat.totalCandidates && { k: "Candidates", v: nat.totalCandidates },
    nat.totalPassed && { k: "Passed", v: nat.totalPassed },
    nat.bachelorPasses && { k: "Bachelor Passes", v: nat.bachelorPasses }
  ].filter(Boolean);

  root.innerHTML = `
    <div class="matric-hero">
      <div class="matric-passrate">
        <div class="num">${passRateDisplay}</div>
        <div class="lbl">National Pass Rate</div>
      </div>
      ${facts.length ? `
        <div class="matric-facts">
          ${facts.map(f => `<div class="fact"><span class="k">${escapeHTML(f.k)}</span><span class="v">${escapeHTML(f.v)}</span></div>`).join("")}
        </div>` : ""}
    </div>

    <div class="matric-provinces">
      <h4><i class="fas fa-map"></i> Provincial Statistics</h4>
      <table>
        <thead><tr><th>Province</th><th>Pass Rate</th><th>Candidates</th><th>Bachelor Passes</th></tr></thead>
        <tbody>
          ${MATRIC_PROVINCES.map(p => {
            const r = provs[p] || {};
            const rate = r.passRate ? escapeHTML(r.passRate) : "—";
            return `<tr>
              <td><strong>${escapeHTML(p)}</strong></td>
              <td class="rate">${rate}</td>
              <td>${r.candidates ? escapeHTML(r.candidates) : "—"}</td>
              <td>${r.bachelorPasses ? escapeHTML(r.bachelorPasses) : "—"}</td>
            </tr>`;
          }).join("")}
        </tbody>
      </table>
    </div>

    ${anns.length ? `
      <div class="matric-announcements">
        ${anns.map(a => `
          <div class="matric-ann-card">
            ${a.date ? `<div class="date">${escapeHTML(a.date)}</div>` : ""}
            <h5>${escapeHTML(a.title || "")}</h5>
            <p>${escapeHTML(a.body || "")}</p>
          </div>`).join("")}
      </div>` : ""}

    ${updates.length ? `
      <div class="matric-updates">
        <h5><i class="fas fa-circle-info"></i> Important Updates</h5>
        <ul>
          ${updates.map(u => `<li><strong>${escapeHTML(u.title || "")}</strong>${u.body ? " — " + escapeHTML(u.body) : ""}</li>`).join("")}
        </ul>
      </div>` : ""}
  `;
}

function initMatricResults() {
  const root = $("matricResultsRoot");
  if (!root) return;

  renderMatricComingSoon();

  try {
    const ref = doc(db, "settings", "matric2026");
    onSnapshot(ref, (snap) => {
      renderMatricResults(snap.exists() ? snap.data() : null);
    }, (err) => {
      console.warn("Matric results listener error:", err);
      renderMatricComingSoon();
    });
  } catch (err) {
    console.warn("Matric results init error:", err);
    renderMatricComingSoon();
  }
}

// ============================================================
// INIT
// ============================================================
document.addEventListener("DOMContentLoaded", () => {
  initAuthState();
  initDirectory();
  initSearch();
  initTicker();
  initCarousel();
  initModals();
  initNavigation();
  initDashboardModal();
  updateQuickStats();
  initMatricResults();

  window.addEventListener("mytertiary:data-ready", () => {
    renderInstitutions();
  });
});
