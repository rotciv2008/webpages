/* ==========================================================================
   AYNI WEB — Lógica principal (js/app.js)
   ========================================================================== */

const THEME_CATEGORIES = [
  "Abogados",
  "Contadores",
  "Financieros",
  "Consultores",
  "Médicos",
  "Enfermeros",
  "Fisioterapeutas",
  "Cafés",
  "Restaurantes",
  "Ferreterías",
  "Otros"
];

const SOCIAL_NETWORKS = [
  "Instagram",
  "Facebook",
  "TikTok",
  "Google Maps",
  "LinkedIn",
  "YouTube",
  "Otra"
];

const SECTION_SUGGESTIONS_BY_CATEGORY = {
  A: {
    label: "A. Profesionales independientes y servicios especializados",
    subtitle: "Contadores · Abogados · Consultores · Asesores · Ingenieros · Arquitectos · Psicólogos independientes",
    sections: [
      "Inicio",
      "Perfil profesional",
      "Servicios profesionales",
      "Áreas de especialización",
      "Experiencia y trayectoria",
      "Equipo de trabajo (si aplica)",
      "Casos de éxito / Experiencia destacada",
      "Preguntas frecuentes",
      "Artículos y recomendaciones",
      "Agenda una consulta",
      "Contacto"
    ]
  },
  B: {
    label: "B. Salud, medicina y bienestar",
    subtitle: "Médicos · Odontólogos · Clínicas · Centros médicos · Fisioterapeutas · Psicólogos · Nutricionistas · Veterinarios",
    sections: [
      "Inicio",
      "Especialidades",
      "Tratamientos y procedimientos",
      "Profesionales / Nuestro equipo",
      "Instalaciones",
      "Información para pacientes",
      "Preparación para consultas o tratamientos",
      "Preguntas frecuentes",
      "Testimonios",
      "Agenda tu cita",
      "Ubicación y contacto"
    ]
  },
  C: {
    label: "C. Belleza, estética y cuidado personal",
    subtitle: "Peluquerías · Barberías · Manicuristas · Salones de belleza · Centros de estética · Spa · Maquilladores · Lashistas",
    sections: [
      "Inicio",
      "Servicios y tratamientos",
      "Precios / Tarifas",
      "Nuestro trabajo / Galería",
      "Promociones",
      "Nuestro equipo",
      "Productos disponibles",
      "Opiniones de clientes",
      "Reserva tu cita",
      "Ubicación y contacto"
    ]
  },
  D: {
    label: "D. Gastronomía y alimentos",
    subtitle: "Restaurantes · Cafeterías · Panaderías · Pastelerías · Bares · Pizzerías · Food trucks · Catering",
    sections: [
      "Inicio",
      "Menú / Carta",
      "Especialidades de la casa",
      "Promociones",
      "Nuestra historia",
      "Galería",
      "Eventos y celebraciones",
      "Reservas",
      "Domicilios / Pedidos",
      "Ubicación, horarios y contacto"
    ]
  },
  E: {
    label: "E. Comercio y venta de productos",
    subtitle: "Tiendas · Boutiques · Ferreterías · Distribuidores · Repuestos · Floristerías · Joyerías · Emprendimientos de productos",
    sections: [
      "Inicio",
      "Catálogo de productos",
      "Categorías",
      "Productos destacados",
      "Ofertas y promociones",
      "Marcas que distribuimos",
      "Sobre nosotros",
      "Cómo comprar",
      "Envíos y entregas",
      "Preguntas frecuentes",
      "Contacto"
    ]
  },
  F: {
    label: "F. Construcción, hogar y servicios técnicos",
    subtitle: "Constructoras · Electricistas · Plomeros · Técnicos · Remodelaciones · Carpinterías · Pintores · Jardinería · Limpieza · Mantenimiento",
    sections: [
      "Inicio",
      "Servicios",
      "Proyectos realizados",
      "Antes y después",
      "Zonas de cobertura",
      "Nuestro equipo",
      "Certificaciones y garantías",
      "Solicitar cotización",
      "Preguntas frecuentes",
      "Contacto"
    ]
  },
  G: {
    label: "G. Inmobiliarias, turismo y alojamiento",
    subtitle: "Inmobiliarias · Agentes inmobiliarios · Arriendos · Hoteles · Hostales · Fincas turísticas · Agencias de viajes · Operadores turísticos",
    sections: [
      "Inicio",
      "Propiedades / Alojamientos / Destinos",
      "Catálogo de ofertas",
      "Servicios",
      "Experiencias / Lugares de interés",
      "Nosotros / Nuestro equipo",
      "Galería",
      "Opiniones de clientes",
      "Reservas / Solicitar información",
      "Ubicación y contacto"
    ]
  },
  H: {
    label: "H. Educación, formación y capacitación",
    subtitle: "Colegios · Academias · Institutos · Profesores particulares · Centros de formación · Cursos y capacitaciones",
    sections: [
      "Inicio",
      "Programas / Cursos",
      "Oferta académica",
      "Metodología",
      "Profesores / Equipo académico",
      "Instalaciones",
      "Calendario / Próximos cursos",
      "Inscripciones",
      "Preguntas frecuentes",
      "Contacto"
    ]
  },
  I: {
    label: "I. Creativos, eventos y producción",
    subtitle: "Fotógrafos · Videógrafos · Diseñadores · Agencias creativas · Organizadores de eventos · DJs · Decoradores · Músicos",
    sections: [
      "Inicio",
      "Portafolio / Trabajos realizados",
      "Servicios",
      "Paquetes y tarifas",
      "Nuestro estilo / Propuesta creativa",
      "Clientes y proyectos destacados",
      "Testimonios",
      "Cómo trabajamos",
      "Solicitar cotización / Reservar",
      "Contacto"
    ]
  },
  J: {
    label: "J. Empresas, industria y servicios B2B",
    subtitle: "Fabricantes · Distribuidores mayoristas · Empresas de tecnología · Logística · Seguridad · Consultoras empresariales · Proveedores corporativos",
    sections: [
      "Inicio",
      "La empresa",
      "Productos / Soluciones",
      "Sectores que atendemos",
      "Proyectos / Experiencia",
      "Clientes y aliados",
      "Certificaciones",
      "Cobertura / Capacidad operativa",
      "Solicitar cotización",
      "Contacto comercial"
    ]
  }
};

// Clave de acceso al panel de agencia desde el pie de página
const AGENCY_PASSCODE = "ayni2026";

// URL fija de Google Apps Script
const DEFAULT_WEBHOOK_URL = "https://script.google.com/macros/s/AKfycbyxRc9Y9paJapTXKFQ9cm6GKeyfNQ6d5bREppiC6txP09qxgDy32MbpjHJpfQC4KiY/exec";

const STORAGE_KEY = "ayni_web_intake_v11";
const WEBHOOK_STORAGE_KEY = "ayni_web_drive_webhook";

function buildPhotoRenamedName(sIdx, ssIdx, pIdx, ext) {
  const cleanExt = String(ext || "jpg").replace(/^\.+/, "").toLowerCase() || "jpg";
  return `S${sIdx + 1}S${ssIdx + 1}_${pIdx + 1}.${cleanExt}`;
}

function createDefaultPhoto(sIdx, ssIdx, pIdx) {
  return {
    renamedName: buildPhotoRenamedName(sIdx, ssIdx, pIdx, "jpg"),
    fileName: "",
    extension: "",
    mimeType: "",
    sizeBytes: 0,
    lastModified: 0,
    placement: "",
    saved: false,
    dataUrl: ""
  };
}

function createDefaultSubsection(sIdx, ssIdx) {
  return {
    name: "",
    content: "",
    collapsed: false,
    photos: [createDefaultPhoto(sIdx, ssIdx, 0)]
  };
}

function createDefaultSection(sIdx) {
  return {
    name: "",
    collapsed: false,
    subsections: [createDefaultSubsection(sIdx, 0)]
  };
}

const state = {
  themeCategory: "",
  inspirationUrls: [""],
  contactName: "",
  docId: "",
  brandName: "",
  otherBusinessType: "",
  coverageArea: "",
  serviceModality: "",
  address: "",
  phoneWhatsapp: "",
  locationDetails: "",
  schedule: "",
  email: "",
  socials: {},
  idealClient: "",
  differentiator: "",
  productsServicesOverview: "",
  mainWebsiteGoal: "",
  pageSections: [createDefaultSection(0)],
  colorReferences: "",
  artDirection: "",
  randomCode5: "",
  savedSteps: { 1: false, 2: false, 3: false, 4: false, 5: false }
};

let currentLoadedMarkdown = "";
let currentLoadedProjectId = "";

function getWebhookUrl() {
  const saved = (localStorage.getItem(WEBHOOK_STORAGE_KEY) || "").trim();
  return saved || DEFAULT_WEBHOOK_URL;
}

document.addEventListener("DOMContentLoaded", () => {
  localStorage.removeItem(STORAGE_KEY);
  populateCategories();
  populateSectionHelperCategories();
  buildSocialInputs();
  renderDynamicLists();
  syncFormFromState();
  bindEvents();
  updateProjectIdBadge();
});

function populateCategories() {
  const select = document.getElementById("themeCategory");
  THEME_CATEGORIES.forEach((category) => {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category;
    select.appendChild(option);
  });
}

function populateSectionHelperCategories() {
  const select = document.getElementById("sectionHelperCategory");
  Object.entries(SECTION_SUGGESTIONS_BY_CATEGORY).forEach(([key, item]) => {
    const option = document.createElement("option");
    option.value = key;
    option.textContent = item.label;
    select.appendChild(option);
  });
}

function renderSectionHelperOutput(catKey) {
  const output = document.getElementById("sectionHelperOutput");
  const entry = SECTION_SUGGESTIONS_BY_CATEGORY[catKey];
  if (!entry) {
    output.classList.add("is-hidden");
    output.innerHTML = "";
    return;
  }

  const listItems = entry.sections.map((sec) => `<li>${escapeHtml(sec)}</li>`).join("");
  output.innerHTML = `
    <p class="helper-warning-note">NO escojas todas, solo las necesarias.</p>
    <p class="helper-subtitle">${escapeHtml(entry.subtitle)}</p>
    <ul class="helper-sections-list">${listItems}</ul>
  `;
  output.classList.remove("is-hidden");
}

function buildSocialInputs() {
  const container = document.getElementById("socialNetworksContainer");
  container.innerHTML = "";

  SOCIAL_NETWORKS.forEach((network) => {
    const idSafe = network.toLowerCase().replace(/[^a-z0-9]/g, "_");
    const wrapper = document.createElement("div");
    wrapper.className = "social-item";
    wrapper.innerHTML = `
      <label class="social-toggle" for="social_chk_${idSafe}">
        <input type="checkbox" id="social_chk_${idSafe}" data-social-check="${network}" />
        <span>${escapeHtml(network)}</span>
      </label>
      <input
        type="url"
        id="social_url_${idSafe}"
        data-social-url="${network}"
        placeholder="Enlace de ${escapeHtml(network)}"
      />
    `;
    container.appendChild(wrapper);
  });
}

function bindEvents() {
  document.querySelectorAll(".step-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      switchStep(Number(btn.dataset.step));
    });
  });

  document.querySelectorAll("[data-save-step]").forEach((btn) => {
    btn.addEventListener("click", () => {
      saveStep(Number(btn.dataset.saveStep));
    });
  });

  document.getElementById("docId").addEventListener("input", () => {
    state.docId = document.getElementById("docId").value.trim();
    updateProjectIdBadge();
  });

  document.getElementById("contactName").addEventListener("input", () => {
    state.contactName = document.getElementById("contactName").value.trim();
    updateProjectIdBadge();
  });

  document.getElementById("sectionHelperCategory").addEventListener("change", (e) => {
    renderSectionHelperOutput(e.target.value);
  });

  document.getElementById("colorReferences").addEventListener("input", (e) => {
    const val = e.target.value;
    if (/https?:\/\/coolors\.co\//i.test(val)) {
      const cleaned = val
        .replace(/https?:\/\/coolors\.co\//gi, "")
        .split("-")
        .map((part) => part.replace(/[^0-9a-fA-F]/g, ""))
        .filter(Boolean)
        .map((hex) => `#${hex.toUpperCase()}`)
        .join(" - ");
      if (cleaned) {
        e.target.value = cleaned;
      }
    }
    state.colorReferences = e.target.value.trim();
  });

  document.getElementById("addInspirationUrlBtn").addEventListener("click", () => {
    collectStep1();
    state.inspirationUrls.push("");
    renderInspirationUrls();
  });

  document.getElementById("addPageSectionBtn").addEventListener("click", () => {
    collectStep4();
    const newSecIdx = state.pageSections.length;
    state.pageSections.push(createDefaultSection(newSecIdx));
    renderPageSections();
  });

  document.getElementById("downloadConstanciaPdfBtn").addEventListener("click", handleClientPdfConstancia);

  // Agencia modal & workspace
  const authDialog = document.getElementById("agencyAuthDialog");
  const authForm = document.getElementById("agencyAuthForm");
  const authError = document.getElementById("agencyAuthError");

  const openAuthModal = () => {
    authError.textContent = "";
    document.getElementById("agencyPasscodeInput").value = "";
    try {
      if (typeof authDialog.showModal === "function") {
        authDialog.showModal();
      } else {
        authDialog.setAttribute("open", "true");
      }
    } catch (_) {
      authDialog.setAttribute("open", "true");
    }
    document.getElementById("agencyPasscodeInput").focus();
  };

  const closeAuthModal = () => {
    try {
      if (typeof authDialog.close === "function" && authDialog.open) {
        authDialog.close();
      }
    } catch (_) {}
    authDialog.removeAttribute("open");
  };

  document.getElementById("footerAgencyTrigger").addEventListener("click", (e) => {
    e.preventDefault();
    openAuthModal();
  });

  document.getElementById("closeAgencyAuthBtn").addEventListener("click", (e) => {
    e.preventDefault();
    closeAuthModal();
  });

  authForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const entered = document.getElementById("agencyPasscodeInput").value.trim();
    if (entered === AGENCY_PASSCODE) {
      closeAuthModal();
      openAgencyWorkspace();
    } else {
      authError.textContent = "Clave incorrecta.";
    }
  });

  document.getElementById("exitAgencyBtn").addEventListener("click", () => {
    document.getElementById("agencyPanel").classList.add("is-hidden");
    document.getElementById("clientWorkspace").classList.remove("is-hidden");
  });

  document.getElementById("saveAgencyWebhookBtn").addEventListener("click", () => {
    const url = document.getElementById("agencyWebhookInput").value.trim() || DEFAULT_WEBHOOK_URL;
    document.getElementById("agencyWebhookInput").value = url;
    localStorage.setItem(WEBHOOK_STORAGE_KEY, url);
    document.getElementById("agencyLookupStatus").textContent = "URL de Google Apps Script guardada.";
  });

  document.getElementById("loadProjectByIdBtn").addEventListener("click", loadProjectFromDriveById);

  // Agencia: selección exclusiva one-page / multipágina
  const agencyNavCheckboxes = document.querySelectorAll(".agency-nav-mode-checkbox");
  agencyNavCheckboxes.forEach((chk) => {
    chk.addEventListener("change", () => {
      if (chk.checked) {
        agencyNavCheckboxes.forEach((other) => {
          if (other !== chk) other.checked = false;
        });
      }
    });
  });

  // Agencia: objetivo "Otro" muestra caja de texto
  const goalOtherChk = document.getElementById("agencyGoalOtherChk");
  const goalOtherWrap = document.getElementById("agencyGoalOtherWrap");
  goalOtherChk.addEventListener("change", () => {
    goalOtherWrap.classList.toggle("is-hidden", !goalOtherChk.checked);
  });

  // Agencia: Suite Google Maps y sub-opciones
  const suiteChk = document.getElementById("agencyGoogleMapsSuiteChk");
  const suiteWrap = document.getElementById("agencyGoogleMapsSuiteWrap");
  suiteChk.addEventListener("change", () => {
    suiteWrap.classList.toggle("is-hidden", !suiteChk.checked);
  });

  const suiteSubMap = [
    { chkId: "suiteLocationChk", wrapId: "suiteLocationWrap" },
    { chkId: "suiteAnalyticsChk", wrapId: "suiteAnalyticsWrap" },
    { chkId: "suiteReviewsChk", wrapId: "suiteReviewsWrap" },
    { chkId: "suiteAgendaChk", wrapId: "suiteAgendaWrap" }
  ];
  suiteSubMap.forEach(({ chkId, wrapId }) => {
    const subChk = document.getElementById(chkId);
    const subWrap = document.getElementById(wrapId);
    subChk.addEventListener("change", () => {
      subWrap.classList.toggle("is-hidden", !subChk.checked);
    });
  });

  // Agencia: Adicionar Agencia a Cliente
  document.getElementById("appendAgencyToClientBtn").addEventListener("click", appendAgencyInfoToClientMd);

  // Agencia: Generar y copiar arquitectura de secciones
  document.getElementById("generateArchitectureBtn").addEventListener("click", () => {
    const archText = buildPageArchitectureText();
    document.getElementById("agencyArchitectureViewer").value = archText;
  });

  document.getElementById("copyArchitectureBtn").addEventListener("click", () => {
    const archText = document.getElementById("agencyArchitectureViewer").value;
    if (!archText) return;
    navigator.clipboard.writeText(archText);
    document.getElementById("agencyLookupStatus").textContent = "Arquitectura copiada al portapapeles.";
  });

  document.getElementById("copyAgencyMdBtn").addEventListener("click", () => {
    const mdText = document.getElementById("agencyMarkdownViewer").value;
    if (!mdText) return;
    navigator.clipboard.writeText(mdText);
    document.getElementById("agencyLookupStatus").textContent = "Markdown copiado al portapapeles.";
  });

  document.getElementById("downloadAgencyMdBtn").addEventListener("click", () => {
    const mdText = document.getElementById("agencyMarkdownViewer").value;
    if (!mdText) return;
    const idForName = currentLoadedProjectId || document.getElementById("lookupProjectIdInput").value.trim() || "brief";
    const blob = new Blob([mdText], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${sanitizeFileName(idForName)}.md`;
    a.click();
    URL.revokeObjectURL(url);
  });
}

function openAgencyWorkspace() {
  document.getElementById("clientWorkspace").classList.add("is-hidden");
  document.getElementById("agencyPanel").classList.remove("is-hidden");
  document.getElementById("agencyWebhookInput").value = getWebhookUrl();
  const suggestedId = getProjectId();
  const lookupInput = document.getElementById("lookupProjectIdInput");
  if (!lookupInput.value && suggestedId) {
    lookupInput.value = suggestedId;
  }
  document.getElementById("agencyArchitectureViewer").value = buildPageArchitectureText();
}

function switchStep(stepNumber) {
  document.querySelectorAll(".step-item").forEach((item) => {
    item.classList.toggle("is-active", Number(item.dataset.step) === stepNumber);
  });
  document.querySelectorAll("[data-step-panel]").forEach((panel) => {
    panel.classList.toggle("is-visible", Number(panel.dataset.stepPanel) === stepNumber);
  });
}

function renderDynamicLists() {
  renderInspirationUrls();
  renderPageSections();
}

function renderInspirationUrls() {
  const container = document.getElementById("inspirationUrlsList");
  container.innerHTML = "";

  state.inspirationUrls.forEach((url, idx) => {
    const row = document.createElement("div");
    row.className = "dynamic-row";
    row.innerHTML = `
      <div class="row-top">
        <span class="row-title">Enlace de inspiración ${idx + 1}</span>
        ${state.inspirationUrls.length > 1 ? `<button type="button" class="btn-remove" data-remove-insp="${idx}">Quitar</button>` : ""}
      </div>
      <input type="url" data-insp-input="${idx}" value="${escapeAttr(url)}" placeholder="https://ejemplo.com" />
    `;
    container.appendChild(row);
  });

  container.querySelectorAll("[data-insp-input]").forEach((input) => {
    input.addEventListener("input", (e) => {
      state.inspirationUrls[Number(e.target.dataset.inspInput)] = e.target.value.trim();
    });
  });

  container.querySelectorAll("[data-remove-insp]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      state.inspirationUrls.splice(Number(e.target.dataset.removeInsp), 1);
      renderInspirationUrls();
    });
  });
}

function normalizeSectionIndices() {
  state.pageSections.forEach((sec, sIdx) => {
    if (typeof sec.collapsed !== "boolean") sec.collapsed = false;
    if (!Array.isArray(sec.subsections) || sec.subsections.length === 0) {
      sec.subsections = [createDefaultSubsection(sIdx, 0)];
    }
    sec.subsections.forEach((sub, ssIdx) => {
      if (typeof sub.collapsed !== "boolean") sub.collapsed = false;
      if (!Array.isArray(sub.photos)) sub.photos = [];
      sub.photos.forEach((ph, pIdx) => {
        const ext = ph.extension || (ph.fileName && ph.fileName.includes(".") ? ph.fileName.split(".").pop().toLowerCase() : "jpg");
        ph.renamedName = buildPhotoRenamedName(sIdx, ssIdx, pIdx, ext);
      });
    });
  });
}

function renderPageSections() {
  normalizeSectionIndices();
  const container = document.getElementById("pageSectionsList");
  container.innerHTML = "";

  state.pageSections.forEach((sec, sIdx) => {
    const secArrow = sec.collapsed ? "▼" : "▲";
    const subsectionsHtml = sec.subsections
      .map((sub, ssIdx) => {
        const subArrow = sub.collapsed ? "▼" : "▲";
        const photosHtml = sub.photos
          .map((ph, pIdx) => {
            const hasFile = Boolean(ph.fileName);
            const sizeFormatted = hasFile ? formatBytes(ph.sizeBytes) : "";
            return `
              <div class="photo-item-card">
                <div class="row-top" style="margin-bottom: 0.35rem;">
                  <div>
                    <span class="photo-renamed-badge">${escapeHtml(ph.renamedName)}</span>
                    ${ph.saved ? `<span class="photo-saved-pill">Guardado</span>` : ""}
                  </div>
                  ${
                    sub.photos.length > 1
                      ? `<button type="button" class="btn-remove" data-remove-sub-photo="${sIdx}:${ssIdx}:${pIdx}">Quitar</button>`
                      : ""
                  }
                </div>

                ${
                  hasFile
                    ? `<p class="photo-file-info">Archivo subido: <strong>${escapeHtml(ph.fileName)}</strong> · Renombrado como: <strong>${escapeHtml(ph.renamedName)}</strong> · Tamaño: <strong>${escapeHtml(sizeFormatted)}</strong></p>`
                    : `<p class="photo-file-info">Aún no se ha cargado una foto para <strong>${escapeHtml(ph.renamedName)}</strong>.</p>`
                }

                <div class="grid-2" style="margin-top: 0.65rem; margin-bottom: 0;">
                  <div class="form-group" style="margin-bottom: 0;">
                    <label for="subPhotoFile_${sIdx}_${ssIdx}_${pIdx}">Cargar foto (${escapeHtml(ph.renamedName)})</label>
                    <input type="file" id="subPhotoFile_${sIdx}_${ssIdx}_${pIdx}" data-sub-photo-file="${sIdx}:${ssIdx}:${pIdx}" accept="image/*" />
                  </div>
                  <div class="form-group" style="margin-bottom: 0;">
                    <label for="subPhotoPlace_${sIdx}_${ssIdx}_${pIdx}">Dónde y cómo quiere la foto</label>
                    <input
                      type="text"
                      id="subPhotoPlace_${sIdx}_${ssIdx}_${pIdx}"
                      data-sub-photo-place="${sIdx}:${ssIdx}:${pIdx}"
                      value="${escapeAttr(ph.placement || "")}"
                      placeholder="Indica dónde y cómo quieres la foto..."
                    />
                  </div>
                </div>

                <div class="photo-status-row">
                  <span class="save-feedback" data-photo-feedback="${sIdx}:${ssIdx}:${pIdx}">${ph.saved ? `Foto guardada como ${escapeHtml(ph.renamedName)}` : ""}</span>
                  <button type="button" class="btn btn-secondary btn-sm" data-save-sub-photo="${sIdx}:${ssIdx}:${pIdx}">Guardar foto</button>
                </div>
              </div>
            `;
          })
          .join("");

        return `
          <div class="subsection-card">
            <div class="subsection-header">
              <span class="subsection-title">Subsección ${sIdx + 1}.${ssIdx + 1}${sub.name ? ` — ${escapeHtml(sub.name)}` : ""}</span>
              <div style="display:flex; gap:0.5rem; align-items:center;">
                <button
                  type="button"
                  class="btn btn-secondary btn-sm btn-toggle-arrow"
                  data-toggle-sub="${sIdx}:${ssIdx}"
                  title="${sub.collapsed ? "Abrir subsección" : "Cerrar subsección"}"
                  aria-label="${sub.collapsed ? "Abrir subsección" : "Cerrar subsección"}"
                >${subArrow}</button>
                ${
                  sec.subsections.length > 1
                    ? `<button type="button" class="btn-remove" data-remove-sub="${sIdx}:${ssIdx}">Quitar subsección</button>`
                    : ""
                }
              </div>
            </div>

            <div class="form-group" style="margin-bottom: ${sub.collapsed ? "0" : "0.85rem"};">
              <label for="subName_${sIdx}_${ssIdx}">Título de subsección (esto se mostrará en tu página) <span class="req">*</span></label>
              <input
                type="text"
                id="subName_${sIdx}_${ssIdx}"
                data-sub-name="${sIdx}:${ssIdx}"
                value="${escapeAttr(sub.name)}"
                placeholder="Escribe el título que se mostrará en la página..."
              />
            </div>

            <div class="${sub.collapsed ? "is-hidden" : ""}" data-sub-body="${sIdx}:${ssIdx}">
              <div class="form-group" style="margin-bottom: 0.85rem;">
                <label for="subContent_${sIdx}_${ssIdx}">Contenido de subsección</label>
                <textarea
                  id="subContent_${sIdx}_${ssIdx}"
                  class="section-desc-textarea"
                  data-sub-content="${sIdx}:${ssIdx}"
                  rows="7"
                  placeholder="Escribe aquí el contenido de esta subsección..."
                >${escapeHtml(sub.content)}</textarea>
              </div>

              <div class="section-photo-box">
                <label style="margin-bottom: 0.25rem;">Fotos de subsección</label>
                <div class="dynamic-list">${photosHtml}</div>
                <div style="margin-top: 0.75rem;">
                  <button type="button" class="btn btn-secondary btn-sm" data-add-sub-photo="${sIdx}:${ssIdx}">+ Agregar más fotos</button>
                </div>
              </div>
            </div>
          </div>
        `;
      })
      .join("");

    const row = document.createElement("div");
    row.className = "dynamic-row section-block-card";
    row.innerHTML = `
      <div class="row-top">
        <span class="section-heading-main">${sIdx + 1}- <span class="section-heading-title-part">${escapeHtml(sec.name || "Sin título")}</span></span>
        <div style="display:flex; gap:0.5rem; align-items:center;">
          <button
            type="button"
            class="btn btn-secondary btn-sm btn-toggle-arrow"
            data-toggle-sec="${sIdx}"
            title="${sec.collapsed ? "Abrir sección" : "Cerrar sección"}"
            aria-label="${sec.collapsed ? "Abrir sección" : "Cerrar sección"}"
          >${secArrow}</button>
          ${state.pageSections.length > 1 ? `<button type="button" class="btn-remove" data-remove-sec="${sIdx}">Eliminar sección</button>` : ""}
        </div>
      </div>

      <div class="form-group" style="margin-bottom: ${sec.collapsed ? "0" : "0.85rem"};">
        <label for="secName_${sIdx}">Nombre de la Sección</label>
        <input
          type="text"
          id="secName_${sIdx}"
          data-sec-name="${sIdx}"
          value="${escapeAttr(sec.name)}"
          placeholder="Ej. Productos, Servicios, Nosotros, Contacto..."
        />
      </div>

      <div class="${sec.collapsed ? "is-hidden" : ""}" data-sec-body="${sIdx}">
        ${subsectionsHtml}
        <div style="margin-top: 0.95rem;">
          <button type="button" class="btn btn-secondary btn-sm" data-add-sub="${sIdx}">+ Agregar subsección</button>
        </div>
      </div>
    `;
    container.appendChild(row);
  });

  // Toggle Sección (▲ / ▼) sin tocar estados cerrados de otras secciones
  container.querySelectorAll("[data-toggle-sec]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const sIdx = Number(e.currentTarget.dataset.toggleSec);
      const sec = state.pageSections[sIdx];
      sec.collapsed = !sec.collapsed;
      const body = container.querySelector(`[data-sec-body="${sIdx}"]`);
      if (body) body.classList.toggle("is-hidden", sec.collapsed);
      e.currentTarget.textContent = sec.collapsed ? "▼" : "▲";
      e.currentTarget.title = sec.collapsed ? "Abrir sección" : "Cerrar sección";
    });
  });

  // Input Nombre de Sección
  container.querySelectorAll("[data-sec-name]").forEach((input) => {
    input.addEventListener("input", (e) => {
      const sIdx = Number(e.target.dataset.secName);
      state.pageSections[sIdx].name = e.target.value;
      const headingPart = container.querySelectorAll(".section-heading-title-part")[sIdx];
      if (headingPart) {
        headingPart.textContent = e.target.value || "Sin título";
      }
    });
  });

  // Eliminar Sección
  container.querySelectorAll("[data-remove-sec]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      collectStep4();
      const sIdx = Number(e.currentTarget.dataset.removeSec);
      state.pageSections.splice(sIdx, 1);
      renderPageSections();
    });
  });

  // Agregar Subsección (preservando estado collapsed de secciones y subsecciones existentes)
  container.querySelectorAll("[data-add-sub]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      collectStep4();
      const sIdx = Number(e.currentTarget.dataset.addSub);
      const nextSubIdx = state.pageSections[sIdx].subsections.length;
      state.pageSections[sIdx].subsections.push(createDefaultSubsection(sIdx, nextSubIdx));
      renderPageSections();
    });
  });

  // Toggle Subsección (▲ / ▼)
  container.querySelectorAll("[data-toggle-sub]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const [sIdxStr, ssIdxStr] = e.currentTarget.dataset.toggleSub.split(":");
      const sIdx = Number(sIdxStr);
      const ssIdx = Number(ssIdxStr);
      const sub = state.pageSections[sIdx].subsections[ssIdx];
      sub.collapsed = !sub.collapsed;
      const body = container.querySelector(`[data-sub-body="${sIdx}:${ssIdx}"]`);
      if (body) body.classList.toggle("is-hidden", sub.collapsed);
      e.currentTarget.textContent = sub.collapsed ? "▼" : "▲";
      e.currentTarget.title = sub.collapsed ? "Abrir subsección" : "Cerrar subsección";
    });
  });

  // Input Título de Subsección
  container.querySelectorAll("[data-sub-name]").forEach((input) => {
    input.addEventListener("input", (e) => {
      const [sIdxStr, ssIdxStr] = e.target.dataset.subName.split(":");
      state.pageSections[Number(sIdxStr)].subsections[Number(ssIdxStr)].name = e.target.value;
    });
  });

  // Textarea Contenido de Subsección
  container.querySelectorAll("[data-sub-content]").forEach((ta) => {
    ta.addEventListener("input", (e) => {
      const [sIdxStr, ssIdxStr] = e.target.dataset.subContent.split(":");
      state.pageSections[Number(sIdxStr)].subsections[Number(ssIdxStr)].content = e.target.value;
    });
  });

  // Quitar Subsección
  container.querySelectorAll("[data-remove-sub]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      collectStep4();
      const [sIdxStr, ssIdxStr] = e.currentTarget.dataset.removeSub.split(":");
      state.pageSections[Number(sIdxStr)].subsections.splice(Number(ssIdxStr), 1);
      renderPageSections();
    });
  });

  // Agregar más fotos a subsección (preservando subsecciones cerradas)
  container.querySelectorAll("[data-add-sub-photo]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      collectStep4();
      const [sIdxStr, ssIdxStr] = e.currentTarget.dataset.addSubPhoto.split(":");
      const sIdx = Number(sIdxStr);
      const ssIdx = Number(ssIdxStr);
      const sub = state.pageSections[sIdx].subsections[ssIdx];
      const nextPIdx = sub.photos.length;
      sub.photos.push(createDefaultPhoto(sIdx, ssIdx, nextPIdx));
      renderPageSections();
    });
  });

  // Subir archivo de foto en subsección evitando duplicados de la misma foto
  container.querySelectorAll("[data-sub-photo-file]").forEach((fileInput) => {
    fileInput.addEventListener("change", (e) => {
      const [sIdxStr, ssIdxStr, pIdxStr] = e.target.dataset.subPhotoFile.split(":");
      const sIdx = Number(sIdxStr);
      const ssIdx = Number(ssIdxStr);
      const pIdx = Number(pIdxStr);
      const file = e.target.files && e.target.files[0];
      if (!file) return;

      const ext = file.name.includes(".") ? file.name.split(".").pop().toLowerCase() : "jpg";
      const reader = new FileReader();
      reader.onload = () => {
        collectStep4();
        const sub = state.pageSections[sIdx].subsections[ssIdx];
        const currentPhoto = sub.photos[pIdx];
        const newDataUrl = String(reader.result || "");

        // Buscar si ya existe otra foto cargada con el mismo archivo/tamaño o contenido
        const duplicateIdx = sub.photos.findIndex(
          (otherPh, idx) =>
            idx !== pIdx &&
            otherPh.fileName &&
            ((otherPh.fileName === file.name && Number(otherPh.sizeBytes) === Number(file.size)) ||
              (otherPh.dataUrl && newDataUrl && otherPh.dataUrl === newDataUrl))
        );

        if (duplicateIdx !== -1) {
          // Si ya existía una versión idéntica en la subsección, limpiamos este slot duplicado para no cargar versiones repetidas
          currentPhoto.fileName = "";
          currentPhoto.extension = "";
          currentPhoto.mimeType = "";
          currentPhoto.sizeBytes = 0;
          currentPhoto.lastModified = 0;
          currentPhoto.dataUrl = "";
          currentPhoto.saved = false;
          e.target.value = "";
          renderPageSections();
          const fb = container.querySelector(`[data-photo-feedback="${sIdx}:${ssIdx}:${pIdx}"]`);
          if (fb) {
            fb.textContent = "Esta foto ya fue cargada; no se generan versiones duplicadas.";
          }
          return;
        }

        currentPhoto.fileName = file.name;
        currentPhoto.extension = ext;
        currentPhoto.mimeType = file.type || "image/jpeg";
        currentPhoto.sizeBytes = file.size || 0;
        currentPhoto.lastModified = file.lastModified || 0;
        currentPhoto.dataUrl = newDataUrl;
        currentPhoto.renamedName = buildPhotoRenamedName(sIdx, ssIdx, pIdx, ext);
        currentPhoto.saved = true;

        renderPageSections();
      };
      reader.readAsDataURL(file);
    });
  });

  // Botón "Guardar foto" explícito por foto
  container.querySelectorAll("[data-save-sub-photo]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      collectStep4();
      const [sIdxStr, ssIdxStr, pIdxStr] = e.currentTarget.dataset.saveSubPhoto.split(":");
      const sIdx = Number(sIdxStr);
      const ssIdx = Number(ssIdxStr);
      const pIdx = Number(pIdxStr);
      const photo = state.pageSections[sIdx].subsections[ssIdx].photos[pIdx];
      photo.saved = true;
      saveToStorage();
      renderPageSections();
      const fb = container.querySelector(`[data-photo-feedback="${sIdx}:${ssIdx}:${pIdx}"]`);
      if (fb) {
        fb.textContent = `Guardado (${photo.renamedName}).`;
      }
    });
  });

  // Input "Dónde y cómo quiere la foto"
  container.querySelectorAll("[data-sub-photo-place]").forEach((input) => {
    input.addEventListener("input", (e) => {
      const [sIdxStr, ssIdxStr, pIdxStr] = e.target.dataset.subPhotoPlace.split(":");
      state.pageSections[Number(sIdxStr)].subsections[Number(ssIdxStr)].photos[Number(pIdxStr)].placement = e.target.value;
    });
  });

  // Quitar foto de subsección
  container.querySelectorAll("[data-remove-sub-photo]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      collectStep4();
      const [sIdxStr, ssIdxStr, pIdxStr] = e.currentTarget.dataset.removeSubPhoto.split(":");
      state.pageSections[Number(sIdxStr)].subsections[Number(ssIdxStr)].photos.splice(Number(pIdxStr), 1);
      renderPageSections();
    });
  });
}

function collectStep1() {
  state.contactName = document.getElementById("contactName").value.trim();
  state.docId = document.getElementById("docId").value.trim();
  state.themeCategory = document.getElementById("themeCategory").value;
  state.inspirationUrls = Array.from(document.querySelectorAll("[data-insp-input]"))
    .map((el) => el.value.trim())
    .filter(Boolean);
  if (state.inspirationUrls.length === 0) state.inspirationUrls = [""];
}

function collectStep2() {
  state.brandName = document.getElementById("brandName").value.trim();
  state.otherBusinessType = document.getElementById("otherBusinessType").value.trim();
  state.coverageArea = document.getElementById("coverageArea").value.trim();
  state.serviceModality = document.getElementById("serviceModality").value;
  state.address = document.getElementById("address").value.trim();
  state.phoneWhatsapp = document.getElementById("phoneWhatsapp").value.trim();
  state.locationDetails = document.getElementById("locationDetails").value.trim();
  state.schedule = document.getElementById("schedule").value.trim();
  state.email = document.getElementById("email").value.trim();

  state.socials = {};
  SOCIAL_NETWORKS.forEach((network) => {
    const idSafe = network.toLowerCase().replace(/[^a-z0-9]/g, "_");
    const checked = document.getElementById(`social_chk_${idSafe}`)?.checked || false;
    const url = document.getElementById(`social_url_${idSafe}`)?.value.trim() || "";
    if (checked || url) {
      state.socials[network] = { active: checked, url };
    }
  });
}

function collectStep3() {
  state.idealClient = document.getElementById("idealClient").value.trim();
  state.differentiator = document.getElementById("differentiator").value.trim();
  state.productsServicesOverview = document.getElementById("productsServicesOverview").value.trim();
  state.mainWebsiteGoal = document.getElementById("mainWebsiteGoal").value.trim();
}

function collectStep4() {
  const prevSections = Array.isArray(state.pageSections) ? state.pageSections : [];
  const secNameEls = Array.from(document.querySelectorAll("[data-sec-name]"));
  if (secNameEls.length === 0) return;

  state.pageSections = secNameEls.map((nameEl, sIdx) => {
    const prevSec = prevSections[sIdx] || createDefaultSection(sIdx);
    const subNameEls = Array.from(document.querySelectorAll(`[data-sub-name^="${sIdx}:"]`));

    const subsections = subNameEls.map((subNameEl, ssIdx) => {
      const prevSub = (prevSec.subsections && prevSec.subsections[ssIdx]) || createDefaultSubsection(sIdx, ssIdx);
      const subContentEl = document.querySelector(`[data-sub-content="${sIdx}:${ssIdx}"]`);
      const placeEls = Array.from(document.querySelectorAll(`[data-sub-photo-place^="${sIdx}:${ssIdx}:"]`));

      const photos = placeEls.map((placeEl, pIdx) => {
        const prevPh = (prevSub.photos && prevSub.photos[pIdx]) || createDefaultPhoto(sIdx, ssIdx, pIdx);
        const ext = prevPh.extension || (prevPh.fileName && prevPh.fileName.includes(".") ? prevPh.fileName.split(".").pop().toLowerCase() : "jpg");
        return {
          ...prevPh,
          renamedName: buildPhotoRenamedName(sIdx, ssIdx, pIdx, ext),
          placement: placeEl.value.trim()
        };
      });

      return {
        name: subNameEl.value.trim(),
        content: subContentEl ? subContentEl.value.trim() : "",
        collapsed: Boolean(prevSub.collapsed),
        photos: photos.length ? photos : [createDefaultPhoto(sIdx, ssIdx, 0)]
      };
    });

    return {
      name: nameEl.value.trim(),
      collapsed: Boolean(prevSec.collapsed),
      subsections: subsections.length ? subsections : [createDefaultSubsection(sIdx, 0)]
    };
  });
}

function collectStep5() {
  const rawColor = document.getElementById("colorReferences").value.trim();
  if (/https?:\/\/coolors\.co\//i.test(rawColor)) {
    const cleaned = rawColor
      .replace(/https?:\/\/coolors\.co\//gi, "")
      .split("-")
      .map((part) => part.replace(/[^0-9a-fA-F]/g, ""))
      .filter(Boolean)
      .map((hex) => `#${hex.toUpperCase()}`)
      .join(" - ");
    state.colorReferences = cleaned || rawColor;
    document.getElementById("colorReferences").value = state.colorReferences;
  } else {
    state.colorReferences = rawColor;
  }
  const checkedArt = document.querySelector('input[name="artDirection"]:checked');
  state.artDirection = checkedArt ? checkedArt.value : "";
}

function saveStep(step) {
  if (step === 1) {
    collectStep1();
    if (!state.contactName || !state.docId) {
      alert("Por favor completa los campos obligatorios (*) del Paso 1: Nombre completo (responsable) y CC o NIT.");
      return;
    }
  }
  if (step === 2) {
    collectStep2();
    if (!state.brandName || !state.otherBusinessType || !state.coverageArea) {
      alert("Por favor completa los campos obligatorios (*) del Paso 2 antes de guardar.");
      return;
    }
  }
  if (step === 3) collectStep3();
  if (step === 4) {
    collectStep4();
    const missingSubsectionTitle = state.pageSections.some((sec) =>
      (sec.subsections || []).some((sub) => !sub.name || !sub.name.trim())
    );
    if (missingSubsectionTitle) {
      const msgEl = document.getElementById("savedMsg-4");
      if (msgEl) {
        msgEl.textContent = "NO GUARDADO. El campo Título de subsección es obligatorio.";
        msgEl.classList.add("is-error");
      }
      return;
    }
  }
  if (step === 5) collectStep5();

  state.savedSteps[step] = true;
  updateProjectIdBadge();
  saveToStorage();
  updateStepStatusUI(step);
  syncPayloadToDriveSilently();
}

function updateStepStatusUI(step) {
  const statusEl = document.getElementById(`status-${step}`);
  const msgEl = document.getElementById(`savedMsg-${step}`);
  if (msgEl) {
    msgEl.classList.remove("is-error");
  }
  if (statusEl) {
    statusEl.textContent = "Guardado con éxito";
    statusEl.classList.add("is-saved");
  }
  if (msgEl) {
    msgEl.textContent = `Paso ${step} guardado con éxito.`;
  }
}

function syncFormFromState() {
  document.getElementById("contactName").value = state.contactName || "";
  document.getElementById("docId").value = state.docId || "";
  document.getElementById("themeCategory").value = state.themeCategory || "";
  document.getElementById("brandName").value = state.brandName || "";
  document.getElementById("otherBusinessType").value = state.otherBusinessType || "";
  document.getElementById("coverageArea").value = state.coverageArea || "";
  document.getElementById("serviceModality").value = state.serviceModality || "";
  document.getElementById("address").value = state.address || "";
  document.getElementById("phoneWhatsapp").value = state.phoneWhatsapp || "";
  document.getElementById("locationDetails").value = state.locationDetails || "";
  document.getElementById("schedule").value = state.schedule || "";
  document.getElementById("email").value = state.email || "";

  SOCIAL_NETWORKS.forEach((network) => {
    const idSafe = network.toLowerCase().replace(/[^a-z0-9]/g, "_");
    const chk = document.getElementById(`social_chk_${idSafe}`);
    const urlInput = document.getElementById(`social_url_${idSafe}`);
    const info = state.socials[network];
    if (chk && info) chk.checked = Boolean(info.active);
    if (urlInput && info) urlInput.value = info.url || "";
  });

  document.getElementById("idealClient").value = state.idealClient || "";
  document.getElementById("differentiator").value = state.differentiator || "";
  document.getElementById("productsServicesOverview").value = state.productsServicesOverview || "";
  document.getElementById("mainWebsiteGoal").value = state.mainWebsiteGoal || "";
  document.getElementById("colorReferences").value = state.colorReferences || "";

  document.querySelectorAll('input[name="artDirection"]').forEach((radio) => {
    if (state.artDirection && radio.value === state.artDirection) {
      radio.checked = true;
    }
    radio.addEventListener("change", () => {
      if (radio.checked) {
        state.artDirection = radio.value;
        saveToStorage();
      }
    });
  });

  [1, 2, 3, 4, 5].forEach((s) => {
    if (state.savedSteps[s]) {
      const statusEl = document.getElementById(`status-${s}`);
      if (statusEl) {
        statusEl.textContent = "Guardado con éxito";
        statusEl.classList.add("is-saved");
      }
    }
  });
}

function saveToStorage() {
  const lightState = {
    ...state,
    pageSections: state.pageSections.map((sec) => ({
      name: sec.name,
      collapsed: Boolean(sec.collapsed),
      subsections: (sec.subsections || []).map((sub) => ({
        name: sub.name,
        content: sub.content,
        collapsed: Boolean(sub.collapsed),
        photos: (sub.photos || []).map((p) => ({
          renamedName: p.renamedName,
          fileName: p.fileName,
          extension: p.extension,
          mimeType: p.mimeType,
          sizeBytes: p.sizeBytes,
          lastModified: p.lastModified,
          placement: p.placement,
          saved: Boolean(p.saved),
          dataUrl: ""
        }))
      }))
    }))
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(lightState));
}

function getOrCreateRandom5Digits() {
  if (!state.randomCode5) {
    const num = Math.floor(10000 + Math.random() * 90000);
    state.randomCode5 = String(num);
  }
  return state.randomCode5;
}

function getInitials2(fullName) {
  const letters = String(fullName || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z\s]/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (letters.length === 0) return "XX";
  if (letters.length === 1) return letters[0].slice(0, 2).toUpperCase().padEnd(2, "X");
  return (letters[0][0] + letters[1][0]).toUpperCase();
}

function getProjectId() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  const initials = getInitials2(state.contactName);
  const rand5 = getOrCreateRandom5Digits();
  return `${year}-${month}-${day}-${initials}-${rand5}`;
}

function updateProjectIdBadge() {
  const badge = document.getElementById("projectIdBadge");
  badge.textContent = `ID: ${getProjectId()}`;
}

function buildMarkdownDocument() {
  collectStep1();
  collectStep2();
  collectStep3();
  collectStep4();
  collectStep5();

  const projectId = getProjectId();
  const businessTypeFinal = state.otherBusinessType || "No especificado";
  const validInspirations = state.inspirationUrls.filter(Boolean);
  const validSections = state.pageSections.filter(
    (sec) => sec.name || sec.subsections.some((sub) => sub.name || sub.content || sub.photos.some((p) => p.fileName || p.placement))
  );

  const lines = [
    `# Brief de Página Web — ${state.brandName || "Sin nombre de marca"}`,
    `- **ID de Proyecto:** ${projectId}`,
    `- **Carpeta destino en Drive:** WebSites`,
    "",
    "## 1. Marca y Tema",
    `- **Nombre completo (responsable):** ${state.contactName || "No especificado"}`,
    `- **CC o NIT:** ${state.docId || "No especificado"}`,
    `- **Categoría de la Marca:** ${state.themeCategory || "No especificada"}`,
    "- **Enlaces de inspiración:**",
    ...(validInspirations.length ? validInspirations.map((u) => `  - ${u}`) : ["  - Ninguno"]),
    "",
    "## 2. Datos de Contacto y del Negocio",
    `- **Nombre de marca o comercial:** ${state.brandName || "No especificado"}`,
    `- **Tipo de negocio:** ${businessTypeFinal}`,
    `- **Zona de cobertura:** ${state.coverageArea || "No especificada"}`,
    `- **Modalidad de atención:** ${state.serviceModality || "No especificada"}`,
    `- **Dirección:** ${state.address || "No especificada"}`,
    `- **WhatsApp o teléfono principal:** ${state.phoneWhatsapp || "No especificado"}`,
    `- **Ubicación:** ${state.locationDetails || "No especificada"}`,
    `- **Horarios de atención:** ${state.schedule || "No especificado"}`,
    `- **Correo electrónico:** ${state.email || "No especificado"}`,
    "- **Redes sociales:**",
    ...buildSocialMarkdownLines(),
    "",
    "## 3. Conozcamos lo que haces",
    `- **1. ¿Quiénes son tus clientes?:** ${state.idealClient || "No especificado"}`,
    `- **2. ¿Qué hace diferente tu marca frente a otras?:** ${state.differentiator || "No especificado"}`,
    `- **3. ¿Qué productos o servicios ofreces y qué necesidad o problema resuelves?:** ${state.productsServicesOverview || "No especificado"}`,
    `- **4. ¿Qué quieres lograr principalmente con tu página web?:** ${state.mainWebsiteGoal || "No especificado"}`,
    "",
    "## 4. Secciones de la página",
    ...(validSections.length
      ? validSections.flatMap((sec, sIdx) => {
          const secHeader = `### ${sIdx + 1}- ${sec.name || "Sección sin título"}`;
          const subsLines = sec.subsections.flatMap((sub, ssIdx) => {
            const subPhotos = (sub.photos || []).filter((p) => p.fileName || p.placement);
            const photoLines = subPhotos.length
              ? [
                  "**Fotos:**",
                  ...subPhotos.map((p, pIdx) => {
                    const ext = p.extension || (p.fileName && p.fileName.includes(".") ? p.fileName.split(".").pop().toLowerCase() : "jpg");
                    const finalName = p.renamedName || buildPhotoRenamedName(sIdx, ssIdx, pIdx, ext);
                    return `  - \`${finalName}\` (Original: ${p.fileName || "pendiente"} | Tamaño: ${formatBytes(p.sizeBytes)} | Dónde y cómo: ${p.placement || "No indicado"})`;
                  })
                ]
              : [];
            return [
              `#### Título de subsección: ${sub.name || "Subsección sin título"}`,
              sub.content || "Sin contenido definido.",
              ...photoLines,
              ""
            ];
          });
          return [secHeader, ...subsLines];
        })
      : ["- No especificadas", ""]),
    "## 5. Algo Básico del Diseño",
    `- **Referencias de color:** ${state.colorReferences || "No especificadas"}`,
    `- **Dirección de arte:** ${state.artDirection || "No especificada"}`
  ];

  return lines.join("\n");
}

function buildSocialMarkdownLines() {
  const entries = Object.entries(state.socials).filter(([, info]) => info.active || info.url);
  if (entries.length === 0) return ["  - Ninguna registrada"];
  return entries.map(([net, info]) => `  - **${net}:** ${info.url || "(marcada sin URL)"}`);
}

function syncPayloadToDriveSilently() {
  const webhookUrl = getWebhookUrl();
  if (!webhookUrl) return;

  const projectId = getProjectId();
  const allPhotos = [];
  state.pageSections.forEach((sec, sIdx) => {
    (sec.subsections || []).forEach((sub, ssIdx) => {
      (sub.photos || []).forEach((p, pIdx) => {
        if (p.dataUrl) {
          const ext = p.extension || (p.fileName && p.fileName.includes(".") ? p.fileName.split(".").pop().toLowerCase() : "jpg");
          const finalName = p.renamedName || buildPhotoRenamedName(sIdx, ssIdx, pIdx, ext);
          allPhotos.push({
            fileName: finalName,
            originalFileName: p.fileName,
            mimeType: p.mimeType,
            sizeBytes: p.sizeBytes,
            target: `${sec.name || `Sección ${sIdx + 1}`} > ${sub.name || `Subsección ${ssIdx + 1}`} (${p.placement || "sin indicación"})`,
            dataUrl: p.dataUrl
          });
        }
      });
    });
  });

  const payload = {
    action: "saveProject",
    projectId,
    folderName: "WebSites",
    fileName: `${sanitizeFileName(projectId)}.md`,
    markdown: buildMarkdownDocument(),
    photos: allPhotos
  };

  fetch(webhookUrl, {
    method: "POST",
    mode: "no-cors",
    body: JSON.stringify(payload)
  }).catch(() => {});
}

/* --------------------------------------------------------------------------
   Generación de PDF de constancia para el cliente
   -------------------------------------------------------------------------- */
function handleClientPdfConstancia() {
  const feedback = document.getElementById("exportFeedback");
  try {
    collectStep1();
    collectStep2();
    collectStep3();
    collectStep4();
    collectStep5();
    saveToStorage();
    syncPayloadToDriveSilently();

    const projectId = getProjectId();
    const summaryLines = buildConstanciaLines();
    const pdfBytes = createSimplePdfBytes(`CONSTANCIA DE REGISTRO - AYNI WEB (${projectId})`, summaryLines);
    const blob = new Blob([new TextEncoder().encode(pdfBytes)], { type: "application/pdf" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `Constancia_${sanitizeFileName(projectId)}.pdf`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);

    feedback.classList.remove("is-error");
    feedback.textContent = "Constancia descargada en PDF.";
  } catch (err) {
    console.error("Error al generar PDF:", err);
    feedback.classList.add("is-error");
    feedback.textContent = "No fue posible generar el PDF.";
  }
}

function buildConstanciaLines() {
  const businessTypeFinal = state.otherBusinessType || "No especificado";

  const lines = [
    `ID de registro: ${getProjectId()}`,
    `Fecha de emision: ${new Date().toLocaleDateString("es-CO")}`,
    `1. Responsable: ${state.contactName || "No especificado"} | CC/NIT: ${state.docId || "No especificado"}`,
    `Categoria de la Marca: ${state.themeCategory || "No especificada"}`,
    `Enlaces de inspiracion: ${state.inspirationUrls.filter(Boolean).join(", ") || "Ninguno"}`,
    `2. Marca: ${state.brandName || "No especificado"} | Tipo de negocio: ${businessTypeFinal}`,
    `Cobertura: ${state.coverageArea || "No especificada"} | Modalidad: ${state.serviceModality || "No especificada"}`,
    `Direccion: ${state.address || "No especificada"} | Telefono/WhatsApp: ${state.phoneWhatsapp || "No especificado"}`,
    `Ubicacion adicional: ${state.locationDetails || "No especificada"}`,
    `Horario: ${state.schedule || "No especificado"} | Correo: ${state.email || "No especificado"}`,
    `3. Clientes: ${state.idealClient || "No especificado"}`,
    `Diferenciador: ${state.differentiator || "No especificado"}`,
    `Productos/Servicios y problema que resuelve: ${state.productsServicesOverview || "No especificado"}`,
    `Objetivo principal de la pagina: ${state.mainWebsiteGoal || "No especificado"}`,
    `4. Secciones de la pagina:`
  ];

  state.pageSections.forEach((sec, sIdx) => {
    if (sec.name || sec.subsections.some((sub) => sub.name || sub.content)) {
      lines.push(`${sIdx + 1}- ${sec.name || "Sin titulo"}`);
      sec.subsections.forEach((sub, ssIdx) => {
        lines.push(`  Titulo de subseccion: ${sub.name || "Sin titulo"} — ${sub.content || ""}`);
        (sub.photos || []).forEach((p, pIdx) => {
          if (p.fileName || p.placement) {
            const ext = p.extension || (p.fileName && p.fileName.includes(".") ? p.fileName.split(".").pop().toLowerCase() : "jpg");
            const finalName = p.renamedName || buildPhotoRenamedName(sIdx, ssIdx, pIdx, ext);
            lines.push(`    Foto ${finalName} (Original: ${p.fileName || "sin archivo"}, ${formatBytes(p.sizeBytes)}): ${p.placement || "sin indicacion"}`);
          }
        });
      });
    }
  });

  lines.push(`5. Colores: ${state.colorReferences || "No especificados"}`);
  lines.push(`Direccion de arte: ${state.artDirection || "No especificada"}`);

  return lines;
}

function pdfSafeText(input) {
  return String(input || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\x20-\x7E]/g, " ")
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)");
}

function wrapPdfLine(text, maxChars = 86) {
  const clean = pdfSafeText(text);
  if (!clean) return [""];
  const words = clean.split(/\s+/);
  const out = [];
  let line = "";
  for (const w of words) {
    if ((line + " " + w).trim().length > maxChars) {
      out.push(line.trim());
      line = w;
    } else {
      line = (line + " " + w).trim();
    }
  }
  if (line) out.push(line);
  return out;
}

function createSimplePdfBytes(title, rawLines) {
  const allWrapped = [];
  rawLines.forEach((l) => {
    wrapPdfLine(l, 86).forEach((w) => allWrapped.push(w));
  });

  const maxLinesPerPage = 44;
  const pagesLines = [];
  for (let i = 0; i < allWrapped.length; i += maxLinesPerPage) {
    pagesLines.push(allWrapped.slice(i, i + maxLinesPerPage));
  }
  if (pagesLines.length === 0) pagesLines.push([]);

  const fontObjNum = 3 + pagesLines.length * 2;
  const pageObjNums = [];
  const pageObjects = [];

  pagesLines.forEach((linesChunk, pIdx) => {
    const pageObjNum = 3 + pIdx * 2;
    const contentObjNum = pageObjNum + 1;
    pageObjNums.push(`${pageObjNum} 0 R`);

    const pageTitle = pIdx === 0 ? title : `${title} (Continuacion ${pIdx + 1})`;
    const ops = [
      "BT",
      "/F1 13 Tf",
      "45 745 Td",
      `(${pdfSafeText(pageTitle)}) Tj`,
      "/F1 10 Tf",
      "0 -22 Td"
    ];
    for (const l of linesChunk) {
      ops.push(`(${l}) Tj`);
      ops.push("0 -15 Td");
    }
    ops.push("ET");

    const streamContent = ops.join("\n");
    const streamBytesCount = new TextEncoder().encode(streamContent).length;
    pageObjects.push(
      `${pageObjNum} 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents ${contentObjNum} 0 R /Resources << /Font << /F1 ${fontObjNum} 0 R >> >> >> endobj`
    );
    pageObjects.push(
      `${contentObjNum} 0 obj << /Length ${streamBytesCount} >> stream\n${streamContent}\nendstream endobj`
    );
  });

  const objects = [
    "1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj",
    `2 0 obj << /Type /Pages /Kids [${pageObjNums.join(" ")}] /Count ${pagesLines.length} >> endobj`,
    ...pageObjects,
    `${fontObjNum} 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj`
  ];

  const encoder = new TextEncoder();
  let pdf = "%PDF-1.4\n";
  let byteCursor = encoder.encode(pdf).length;
  const offsets = [0];
  for (const obj of objects) {
    offsets.push(byteCursor);
    const chunk = obj + "\n";
    pdf += chunk;
    byteCursor += encoder.encode(chunk).length;
  }

  const xrefStart = byteCursor;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += "0000000000 65535 f \n";
  for (let i = 1; i < offsets.length; i++) {
    pdf += String(offsets[i]).padStart(10, "0") + " 00000 n \n";
  }
  pdf += `trailer << /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;
  return pdf;
}

/* --------------------------------------------------------------------------
   Panel Agencia: arquitectura de secciones (solo secciones y subsecciones),
   consulta por ID y .md
   -------------------------------------------------------------------------- */
function buildPageArchitectureText() {
  collectStep4();

  const out = [
    "ARQUITECTURA DE SECCIONES DE LA PÁGINA (REFERENCIA VISUAL)",
    "========================================================",
    ""
  ];

  const validSections = state.pageSections.filter(
    (sec) => sec.name || (sec.subsections || []).some((sub) => sub.name)
  );

  if (validSections.length === 0) {
    out.push("No hay secciones o subsecciones definidas aún.");
    return out.join("\n");
  }

  validSections.forEach((sec, sIdx) => {
    out.push(`${sIdx + 1}- ${sec.name || "Sección sin título"}`);
    (sec.subsections || []).forEach((sub, ssIdx) => {
      const isLast = ssIdx === sec.subsections.length - 1;
      const prefix = isLast ? "   └── " : "   ├── ";
      out.push(`${prefix}${sub.name || "Subsección sin título"}`);
    });
    out.push("");
  });

  return out.join("\n").trim();
}

function extractArchitectureFromMarkdown(mdText) {
  if (!mdText) return buildPageArchitectureText();
  const secMatch = mdText.match(/## 4\. Secciones de la página([\s\S]*?)(?=\n## 5\.|$)/i);
  if (!secMatch) return buildPageArchitectureText();

  const rawBody = secMatch[1];
  const lines = [
    "ARQUITECTURA DE SECCIONES DE LA PÁGINA (REFERENCIA VISUAL)",
    "========================================================",
    ""
  ];

  let secCounter = 0;
  let hasAny = false;
  rawBody.split("\n").forEach((line) => {
    const trimmed = line.trim();
    const secMatchLine = trimmed.match(/^###\s*(?:\d+-\s*)?(.*)$/);
    if (secMatchLine) {
      secCounter += 1;
      hasAny = true;
      lines.push("");
      lines.push(`${secCounter}- ${secMatchLine[1].trim() || "Sección sin título"}`);
      return;
    }
    const subMatchLine = trimmed.match(/^####\s*Título de subsección:\s*(.*)$/i);
    if (subMatchLine) {
      hasAny = true;
      lines.push(`   • ${subMatchLine[1].trim() || "Subsección sin título"}`);
    }
  });

  if (!hasAny) return buildPageArchitectureText();
  return lines.join("\n").trim();
}

async function loadProjectFromDriveById() {
  const projectId = document.getElementById("lookupProjectIdInput").value.trim();
  const webhookUrl =
    document.getElementById("agencyWebhookInput").value.trim() ||
    getWebhookUrl();
  const statusEl = document.getElementById("agencyLookupStatus");
  const mdViewer = document.getElementById("agencyMarkdownViewer");
  const archViewer = document.getElementById("agencyArchitectureViewer");
  const photosSummary = document.getElementById("agencyPhotosSummary");
  const photosTableWrap = document.getElementById("agencyPhotosTableWrap");

  if (!projectId) {
    statusEl.textContent = "Escribe el ID del proyecto para buscar su carpeta.";
    return;
  }
  if (!webhookUrl) {
    statusEl.textContent = "Configura primero la URL de la aplicación web de Google Apps Script.";
    return;
  }

  localStorage.setItem(WEBHOOK_STORAGE_KEY, webhookUrl);
  statusEl.textContent = `Buscando carpeta "${projectId}" dentro de WebSites en Google Drive...`;

  try {
    const endpoint = `${webhookUrl}${webhookUrl.includes("?") ? "&" : "?"}action=getProject&projectId=${encodeURIComponent(projectId)}`;
    const response = await fetch(endpoint);
    const data = await response.json();

    if (!data.ok) {
      statusEl.textContent = data.error || "No se encontró información para ese ID.";
      mdViewer.value = "";
      photosSummary.textContent = "Sin datos.";
      photosTableWrap.innerHTML = "";
      return;
    }

    currentLoadedProjectId = data.projectId || projectId;
    currentLoadedMarkdown = data.markdown || "";
    mdViewer.value = currentLoadedMarkdown;
    archViewer.value = extractArchitectureFromMarkdown(currentLoadedMarkdown);
    statusEl.textContent = `Carpeta encontrada en WebSites/${currentLoadedProjectId}.`;

    const attachedPhotos = Array.isArray(data.photos) ? data.photos : [];
    if (attachedPhotos.length === 0) {
      photosSummary.textContent = "No hay fotos anexas en esta carpeta.";
      photosTableWrap.innerHTML = "";
    } else {
      photosSummary.textContent = `Fotos anexas encontradas: ${attachedPhotos.length}`;
      const rowsHtml = attachedPhotos
        .map(
          (ph) => `
          <tr>
            <td><code>${escapeHtml(ph.name || "")}</code></td>
            <td>${escapeHtml(ph.format || ph.mimeType || "Desconocido")}</td>
            <td>${escapeHtml(formatBytes(ph.sizeBytes || 0))}</td>
          </tr>
        `
        )
        .join("");

      photosTableWrap.innerHTML = `
        <table class="data-table">
          <thead>
            <tr>
              <th>Archivo</th>
              <th>Formato</th>
              <th>Peso</th>
            </tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      `;
    }
  } catch (err) {
    console.error(err);
    statusEl.textContent = "No fue posible consultar el ID. Verifica que la aplicación web de Apps Script esté publicada con acceso a Cualquier persona.";
  }
}

function appendAgencyInfoToClientMd() {
  const mdViewer = document.getElementById("agencyMarkdownViewer");
  const archViewer = document.getElementById("agencyArchitectureViewer");
  const feedback = document.getElementById("agencyAppendFeedback");
  const lookupId = document.getElementById("lookupProjectIdInput").value.trim();
  const projectId = currentLoadedProjectId || lookupId || getProjectId();

  let baseMarkdown = mdViewer.value.trim();
  if (!baseMarkdown) {
    baseMarkdown = buildMarkdownDocument().trim();
  }

  baseMarkdown = baseMarkdown.replace(/\n*## Información de Agencia[\s\S]*$/i, "").trim();

  const checkedNav = document.querySelector(".agency-nav-mode-checkbox:checked");
  const navMode = checkedNav ? checkedNav.value : "No definida";

  const selectedGoals = Array.from(document.querySelectorAll(".agency-goal-checkbox:checked")).map((chk) => {
    if (chk.value === "Otro") {
      const otherText = document.getElementById("agencyGoalOtherText").value.trim();
      return otherText ? `Otro: ${otherText}` : "Otro";
    }
    return chk.value;
  });

  const suiteEnabled = document.getElementById("agencyGoogleMapsSuiteChk").checked;
  const suiteLines = [];
  if (suiteEnabled) {
    suiteLines.push("- **Suite Google Maps:** Activada");
    if (document.getElementById("suiteLocationChk").checked) {
      const mapsUrl = document.getElementById("suiteGoogleMapsUrl").value.trim() || "No indicado";
      suiteLines.push(`  - **Ubicación** — Link de google maps: ${mapsUrl}`);
    }
    if (document.getElementById("suiteAnalyticsChk").checked) {
      const gaUrl = document.getElementById("suiteGoogleAnalyticsUrl").value.trim() || "No indicado";
      const gscUrl = document.getElementById("suiteSearchConsoleUrl").value.trim() || "No indicado";
      suiteLines.push(`  - **Analítica** — Link de google analytics: ${gaUrl} | Link de google serach console: ${gscUrl}`);
    }
    if (document.getElementById("suiteReviewsChk").checked) {
      const writeUrl = document.getElementById("suiteWriteReviewUrl").value.trim() || "No indicado";
      const clientRevUrl = document.getElementById("suiteClientReviewsUrl").value.trim() || "No indicado";
      suiteLines.push(`  - **Reseñas** — Link de Escribir comentarios google: ${writeUrl} | Link de Reseñas de clientes: ${clientRevUrl}`);
    }
    if (document.getElementById("suiteAgendaChk").checked) {
      const calUrl = document.getElementById("suiteGoogleCalendarUrl").value.trim() || "No indicado";
      suiteLines.push(`  - **Agenda** — Link de google calendar: ${calUrl}`);
    }
    if (suiteLines.length === 1) {
      suiteLines.push("  - Sin sub-opciones seleccionadas");
    }
  } else {
    suiteLines.push("- **Suite Google Maps:** No seleccionada");
  }

  const refinementText = document.getElementById("agencyRefinement").value.trim();
  const architectureText = archViewer.value.trim() || extractArchitectureFromMarkdown(baseMarkdown);
  archViewer.value = architectureText;

  const agencyBlock = [
    "",
    "## Información de Agencia",
    `- **Estructura de navegación:** ${navMode}`,
    `- **Objetivo de la página:** ${selectedGoals.length ? selectedGoals.join(", ") : "No especificado"}`,
    ...suiteLines,
    `- **Refinamiento:** ${refinementText || "Sin información adicional"}`,
    "",
    "### Arquitectura de secciones de la página",
    "```text",
    architectureText,
    "```",
    "",
    "**Nota de implementación:** Se deben incluir los códigos para dejar configurado según lo seleccionado."
  ].join("\n");

  const updatedMarkdown = `${baseMarkdown}\n${agencyBlock}`;
  currentLoadedMarkdown = updatedMarkdown;
  currentLoadedProjectId = projectId;
  mdViewer.value = updatedMarkdown;

  const webhookUrl = document.getElementById("agencyWebhookInput").value.trim() || getWebhookUrl();
  if (webhookUrl && projectId) {
    fetch(webhookUrl, {
      method: "POST",
      mode: "no-cors",
      body: JSON.stringify({
        action: "saveProject",
        projectId,
        folderName: "WebSites",
        fileName: `${sanitizeFileName(projectId)}.md`,
        markdown: updatedMarkdown,
        photos: []
      })
    }).catch(() => {});
    feedback.textContent = `Información de Agencia adicionada al .md y sincronizada con WebSites/${projectId}.`;
  } else {
    feedback.textContent = "Información de Agencia adicionada al .md.";
  }
}

function formatBytes(bytes) {
  const num = Number(bytes || 0);
  if (!num) return "0 B";
  if (num < 1024) return `${num} B`;
  if (num < 1024 * 1024) return `${(num / 1024).toFixed(1)} KB`;
  return `${(num / (1024 * 1024)).toFixed(2)} MB`;
}

function sanitizeFileName(name) {
  return String(name || "proyecto").replace(/[\\/:*?"<>|]/g, "-");
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function escapeAttr(str) {
  return escapeHtml(str).replace(/'/g, "&#39;");
}
