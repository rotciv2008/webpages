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

const STORAGE_KEY = "ayni_web_intake_v5";
const WEBHOOK_STORAGE_KEY = "ayni_web_drive_webhook";

const state = {
  themeCategory: "",
  inspirationUrls: [""],
  contactName: "",
  docId: "",
  brandName: "",
  businessType: "",
  otherBusinessType: "",
  coverageArea: "",
  serviceModality: "",
  address: "",
  phoneWhatsapp: "",
  locationDetails: "",
  schedule: "",
  email: "",
  socials: {},
  services: ["", "", ""],
  idealClient: "",
  differentiator: "",
  pageSections: [{ name: "", description: "", photos: [] }],
  colorReferences: "",
  artDirection: "",
  photos: [],
  savedSteps: { 1: false, 2: false, 3: false, 4: false, 5: false }
};

let currentLoadedMarkdown = "";
let currentLoadedProjectId = "";

function getWebhookUrl() {
  const saved = (localStorage.getItem(WEBHOOK_STORAGE_KEY) || "").trim();
  return saved || DEFAULT_WEBHOOK_URL;
}

document.addEventListener("DOMContentLoaded", () => {
  populateCategories();
  populateSectionHelperCategories();
  buildSocialInputs();
  loadFromStorage();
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

  const businessTypeSelect = document.getElementById("businessType");
  businessTypeSelect.addEventListener("change", () => {
    toggleOtherBusinessField(businessTypeSelect.value);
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

  document.getElementById("addServiceBtn").addEventListener("click", () => {
    collectStep3();
    if (state.services.length >= 6) {
      alert("Puedes registrar hasta 6 servicios principales.");
      return;
    }
    state.services.push("");
    renderServices();
  });

  document.getElementById("addPageSectionBtn").addEventListener("click", () => {
    collectStep4();
    state.pageSections.push({ name: "", description: "" });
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
  const emptyId = "";
  const lookupInput = document.getElementById("lookupProjectIdInput");
  if (!lookupInput.value && suggestedId !== emptyId) {
    lookupInput.value = suggestedId;
  }
}

function switchStep(stepNumber) {
  document.querySelectorAll(".step-item").forEach((item) => {
    item.classList.toggle("is-active", Number(item.dataset.step) === stepNumber);
  });
  document.querySelectorAll("[data-step-panel]").forEach((panel) => {
    panel.classList.toggle("is-visible", Number(panel.dataset.stepPanel) === stepNumber);
  });
}

function toggleOtherBusinessField(value) {
  const wrap = document.getElementById("otherBusinessTypeWrap");
  const input = document.getElementById("otherBusinessType");
  const show = value === "Otros ( especifique)";
  wrap.classList.toggle("is-hidden", !show);
  input.required = show;
}

function renderDynamicLists() {
  renderInspirationUrls();
  renderServices();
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

function renderServices() {
  const container = document.getElementById("servicesList");
  container.innerHTML = "";

  state.services.forEach((srv, idx) => {
    const label = idx < 3 ? `Servicio ${idx + 1}` : `Servicio ${idx + 1} (Adicional)`;
    const row = document.createElement("div");
    row.className = "dynamic-row";
    row.innerHTML = `
      <div class="row-top">
        <span class="row-title">${escapeHtml(label)}</span>
        <div style="display:flex; gap:0.5rem; align-items:center;">
          <button type="button" class="btn btn-secondary btn-sm" data-toggle-srv="${idx}" aria-label="Alternar servicio">+</button>
          ${idx >= 3 ? `<button type="button" class="btn-remove" data-remove-srv="${idx}">Quitar</button>` : ""}
        </div>
      </div>
      <div data-srv-body="${idx}">
        <textarea class="service-textarea" rows="4" data-service-input="${idx}" placeholder="Escribe ${escapeAttr(label.toLowerCase())}">${escapeHtml(srv)}</textarea>
      </div>
    `;
    container.appendChild(row);
  });

  container.querySelectorAll("[data-toggle-srv]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const idx = Number(e.target.dataset.toggleSrv);
      const body = container.querySelector(`[data-srv-body="${idx}"]`);
      if (body) {
        body.classList.toggle("is-hidden");
      }
      e.target.textContent = "+";
    });
  });

  container.querySelectorAll("[data-service-input]").forEach((input) => {
    input.addEventListener("input", (e) => {
      state.services[Number(e.target.dataset.serviceInput)] = e.target.value;
    });
  });

  container.querySelectorAll("[data-remove-srv]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      state.services.splice(Number(e.target.dataset.removeSrv), 1);
      renderServices();
    });
  });
}

function renderPageSections() {
  const container = document.getElementById("pageSectionsList");
  container.innerHTML = "";

  state.pageSections.forEach((sec, idx) => {
    if (!Array.isArray(sec.photos)) sec.photos = [];
    sec.photos.forEach((ph, pIdx) => {
      ph.code = `seccion${idx + 1}_foto${pIdx + 1}`;
    });

    const photosHtml = sec.photos
      .map(
        (ph, pIdx) => `
        <div class="dynamic-row" style="margin-top: 0.5rem;">
          <div class="row-top">
            <span class="photo-ref-name">${escapeHtml(ph.code)}.jpg</span>
            <button type="button" class="btn-remove" data-remove-sec-photo="${idx}:${pIdx}">Quitar</button>
          </div>
          <input type="file" data-sec-photo-file="${idx}:${pIdx}" accept="image/*" />
        </div>
      `
      )
      .join("");

    const row = document.createElement("div");
    row.className = "dynamic-row";
    row.innerHTML = `
      <div class="row-top">
        <span class="row-title">Sección ${idx + 1}</span>
        <div style="display:flex; gap:0.5rem; align-items:center;">
          <button type="button" class="btn btn-secondary btn-sm" data-toggle-sec-content="${idx}" aria-label="Alternar contenido de sección">+</button>
          ${state.pageSections.length > 1 ? `<button type="button" class="btn-remove" data-remove-sec="${idx}">Eliminar</button>` : ""}
        </div>
      </div>
      <div class="form-group">
        <label for="secName_${idx}">Nombre de sección</label>
        <input
          type="text"
          id="secName_${idx}"
          data-sec-name="${idx}"
          value="${escapeAttr(sec.name)}"
          placeholder="Ej. Nosotros, Servicios, Contacto, Nuestro Equipo, Carta, Preguntas Frecuentes, Cómo llegar"
        />
      </div>
      <div data-sec-collapsible="${idx}">
        <div class="form-group" style="margin-bottom:0;">
          <label for="secDesc_${idx}">Escribe en esta sección exactamente la información que se visualizará en la página.</label>
          <textarea
            id="secDesc_${idx}"
            class="section-desc-textarea"
            data-sec-desc="${idx}"
            rows="7"
            placeholder="Escribe aquí el texto exacto que aparecerá en esta sección de la página"
          >${escapeHtml(sec.description)}</textarea>
        </div>
        <div class="section-photo-box">
          <div class="group-header" style="margin-bottom: 0.25rem;">
            <button type="button" class="btn btn-secondary btn-sm" data-add-sec-photo="${idx}">Subir foto de esta sección</button>
          </div>
          <p class="section-photo-hint">Opcional, solo si deseas alguna. Se nombrarán automáticamente.</p>
          <div class="dynamic-list">${photosHtml}</div>
        </div>
      </div>
    `;
    container.appendChild(row);
  });

  container.querySelectorAll("[data-toggle-sec-content]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const idx = Number(e.target.dataset.toggleSecContent);
      const body = container.querySelector(`[data-sec-collapsible="${idx}"]`);
      if (body) {
        body.classList.toggle("is-hidden");
      }
      e.target.textContent = "+";
    });
  });

  container.querySelectorAll("[data-sec-name]").forEach((input) => {
    input.addEventListener("input", (e) => {
      state.pageSections[Number(e.target.dataset.secName)].name = e.target.value;
    });
  });

  container.querySelectorAll("[data-sec-desc]").forEach((ta) => {
    ta.addEventListener("input", (e) => {
      state.pageSections[Number(e.target.dataset.secDesc)].description = e.target.value;
    });
  });

  container.querySelectorAll("[data-remove-sec]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      state.pageSections.splice(Number(e.target.dataset.removeSec), 1);
      renderPageSections();
    });
  });

  container.querySelectorAll("[data-add-sec-photo]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      collectStep4();
      const sIdx = Number(e.target.dataset.addSecPhoto);
      const sec = state.pageSections[sIdx];
      if (!Array.isArray(sec.photos)) sec.photos = [];
      const nextNum = sec.photos.length + 1;
      sec.photos.push({
        code: `seccion${sIdx + 1}_foto${nextNum}`,
        fileName: "",
        mimeType: "",
        sizeBytes: 0,
        dataUrl: ""
      });
      renderPageSections();
    });
  });

  container.querySelectorAll("[data-sec-photo-file]").forEach((fileInput) => {
    fileInput.addEventListener("change", (e) => {
      const [sIdxStr, pIdxStr] = e.target.dataset.secPhotoFile.split(":");
      const sIdx = Number(sIdxStr);
      const pIdx = Number(pIdxStr);
      const file = e.target.files && e.target.files[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = () => {
        const photo = state.pageSections[sIdx].photos[pIdx];
        photo.code = `seccion${sIdx + 1}_foto${pIdx + 1}`;
        photo.fileName = file.name;
        photo.mimeType = file.type || "image/jpeg";
        photo.sizeBytes = file.size || 0;
        photo.dataUrl = reader.result;
        renderPageSections();
      };
      reader.readAsDataURL(file);
    });
  });

  container.querySelectorAll("[data-remove-sec-photo]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const [sIdxStr, pIdxStr] = e.target.dataset.removeSecPhoto.split(":");
      state.pageSections[Number(sIdxStr)].photos.splice(Number(pIdxStr), 1);
      renderPageSections();
    });
  });
}


function collectStep1() {
  state.themeCategory = document.getElementById("themeCategory").value;
  state.inspirationUrls = Array.from(document.querySelectorAll("[data-insp-input]"))
    .map((el) => el.value.trim())
    .filter(Boolean);
  if (state.inspirationUrls.length === 0) state.inspirationUrls = [""];
}

function collectStep2() {
  state.contactName = document.getElementById("contactName").value.trim();
  state.docId = document.getElementById("docId").value.trim();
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
  state.services = Array.from(document.querySelectorAll("[data-service-input]")).map((el) => el.value.trim());
  if (state.services.length < 3) {
    while (state.services.length < 3) state.services.push("");
  }
  state.idealClient = document.getElementById("idealClient").value.trim();
  state.differentiator = document.getElementById("differentiator").value.trim();
}

function collectStep4() {
  const prevSections = Array.isArray(state.pageSections) ? state.pageSections : [];
  state.pageSections = Array.from(document.querySelectorAll("[data-sec-name]")).map((nameEl, idx) => {
    const descEl = document.querySelector(`[data-sec-desc="${idx}"]`);
    const existingPhotos = (prevSections[idx] && Array.isArray(prevSections[idx].photos))
      ? prevSections[idx].photos.map((ph, pIdx) => ({
          ...ph,
          code: `seccion${idx + 1}_foto${pIdx + 1}`
        }))
      : [];
    return {
      name: nameEl.value.trim(),
      description: descEl ? descEl.value.trim() : "",
      photos: existingPhotos
    };
  });
  if (state.pageSections.length === 0) state.pageSections = [{ name: "", description: "", photos: [] }];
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
  if (step === 1) collectStep1();
  if (step === 2) {
    collectStep2();
    if (!state.contactName || !state.docId || !state.brandName || !state.otherBusinessType || !state.coverageArea) {
      alert("Por favor completa los campos obligatorios (*) del Paso 2 antes de guardar.");
      return;
    }
  }
  if (step === 3) collectStep3();
  if (step === 4) {
    collectStep4();
    const hasMissingInfo = state.pageSections.some(
      (sec) => Boolean(sec.name && sec.name.trim()) && (!sec.description || !sec.description.trim())
    );
    if (hasMissingInfo) {
      const msgEl = document.getElementById("savedMsg-4");
      if (msgEl) {
        msgEl.textContent = "NO GUARDADO. Falta información en alguna sección.";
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
  document.getElementById("themeCategory").value = state.themeCategory || "";
  document.getElementById("contactName").value = state.contactName || "";
  document.getElementById("docId").value = state.docId || "";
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
    photos: [],
    pageSections: state.pageSections.map((sec) => ({
      name: sec.name,
      description: sec.description,
      photos: (sec.photos || []).map((p) => ({
        code: p.code,
        fileName: p.fileName,
        mimeType: p.mimeType,
        sizeBytes: p.sizeBytes,
        dataUrl: ""
      }))
    }))
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(lightState));
}

function loadFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    Object.assign(state, parsed);
  } catch (err) {
    console.warn("No se pudo leer el borrador local:", err);
  }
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
  const businessTypeFinal =
    state.businessType === "Otros ( especifique)" && state.otherBusinessType
      ? `Otros: ${state.otherBusinessType}`
      : state.businessType || "No especificado";

  const validInspirations = state.inspirationUrls.filter(Boolean);
  const validServices = state.services.map((s) => s.trim()).filter(Boolean);
  const validSections = state.pageSections.filter((sec) => sec.name || sec.description);

  const lines = [
    `# Brief de Página Web — ${state.brandName || "Sin nombre de marca"}`,
    `- **ID de Proyecto:** ${projectId}`,
    `- **Carpeta destino en Drive:** WebSites`,
    "",
    "## 1. Tema e Inspiración",
    `- **Categoría del tema:** ${state.themeCategory || "No especificada"}`,
    "- **Enlaces de inspiración:**",
    ...(validInspirations.length ? validInspirations.map((u) => `  - ${u}`) : ["  - Ninguno"]),
    "",
    "## 2. Datos de Contacto y del Negocio",
    `- **Nombre completo (responsable):** ${state.contactName || "No especificado"}`,
    `- **CC o NIT:** ${state.docId || "No especificado"}`,
    `- **Nombre de marca o comercial:** ${state.brandName || "No especificado"}`,
    `- **Tipo de negocio:** ${businessTypeFinal}`,
    `- **Ciudad y barrio o zona de cobertura:** ${state.coverageArea || "No especificada"}`,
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
    "### Servicios principales",
    ...(validServices.length
      ? validServices.map((srv, i) => `- **Servicio ${i + 1}:** ${srv}`)
      : ["- No especificados"]),
    "",
    `- **Cliente ideal:** ${state.idealClient || "No especificado"}`,
    `- **Diferenciador principal:** ${state.differentiator || "No especificado"}`,
    "",
    "## 4. Secciones de la página",
    ...(validSections.length
      ? validSections.flatMap((sec, i) => {
          const secPhotos = Array.isArray(sec.photos) ? sec.photos : [];
          const photoLines = secPhotos.length
            ? [
                "**Fotos de esta sección:**",
                ...secPhotos.map(
                  (p, pIdx) =>
                    `  - **${p.code || `seccion${i + 1}_foto${pIdx + 1}`}** (${p.fileName || "archivo pendiente"} | ${p.mimeType || "formato N/D"} | ${formatBytes(p.sizeBytes)})`
                )
              ]
            : [];
          return [
            `### ${i + 1}. ${sec.name || "Sección sin título"}`,
            sec.description || "Sin contenido definido.",
            ...photoLines,
            ""
          ];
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
  const payload = {
    action: "saveProject",
    projectId,
    folderName: "WebSites",
    fileName: `${sanitizeFileName(projectId)}.md`,
    markdown: buildMarkdownDocument(),
    photos: state.pageSections.flatMap((sec, sIdx) =>
      (sec.photos || [])
        .filter((p) => p.dataUrl)
        .map((p, pIdx) => ({
          code: p.code || `seccion${sIdx + 1}_foto${pIdx + 1}`,
          fileName: p.fileName,
          mimeType: p.mimeType,
          sizeBytes: p.sizeBytes,
          target: sec.name || `Sección ${sIdx + 1}`,
          dataUrl: p.dataUrl
        }))
    )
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
  const businessTypeFinal =
    state.businessType === "Otros ( especifique)" && state.otherBusinessType
      ? `Otros: ${state.otherBusinessType}`
      : state.businessType || "No especificado";

  const lines = [
    `ID de registro: ${getProjectId()}`,
    `Fecha de emision: ${new Date().toLocaleDateString("es-CO")}`,
    `1. Categoria del tema: ${state.themeCategory || "No especificada"}`,
    `Enlaces de inspiracion: ${state.inspirationUrls.filter(Boolean).join(", ") || "Ninguno"}`,
    `2. Responsable: ${state.contactName || "No especificado"} | CC/NIT: ${state.docId || "No especificado"}`,
    `Marca: ${state.brandName || "No especificado"} | Tipo: ${businessTypeFinal}`,
    `Cobertura: ${state.coverageArea || "No especificada"} | Modalidad: ${state.serviceModality || "No especificada"}`,
    `Direccion: ${state.address || "No especificada"} | Telefono/WhatsApp: ${state.phoneWhatsapp || "No especificado"}`,
    `Ubicacion adicional: ${state.locationDetails || "No especificada"}`,
    `Horario: ${state.schedule || "No especificado"} | Correo: ${state.email || "No especificado"}`,
    `3. Servicios: ${state.services.filter(Boolean).join(" / ") || "No especificados"}`,
    `Cliente ideal: ${state.idealClient || "No especificado"}`,
    `Diferenciador: ${state.differentiator || "No especificado"}`,
    `4. Secciones de la pagina:`
  ];

  state.pageSections.forEach((sec, idx) => {
    if (sec.name || sec.description) {
      lines.push(`Seccion ${idx + 1}: ${sec.name || "Sin nombre"} - ${sec.description || ""}`);
    }
    if (Array.isArray(sec.photos) && sec.photos.length) {
      sec.photos.forEach((p, pIdx) => {
        const code = p.code || `seccion${idx + 1}_foto${pIdx + 1}`;
        lines.push(`  Foto ${code}: ${p.fileName || "sin archivo"}`);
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
   Panel Agencia: consultar carpeta por ID en Drive, mostrar .md y adicionar info
   -------------------------------------------------------------------------- */
async function loadProjectFromDriveById() {
  const projectId = document.getElementById("lookupProjectIdInput").value.trim();
  const webhookUrl =
    document.getElementById("agencyWebhookInput").value.trim() ||
    getWebhookUrl();
  const statusEl = document.getElementById("agencyLookupStatus");
  const mdViewer = document.getElementById("agencyMarkdownViewer");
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
  const feedback = document.getElementById("agencyAppendFeedback");
  const lookupId = document.getElementById("lookupProjectIdInput").value.trim();
  const projectId = currentLoadedProjectId || lookupId || getProjectId();

  let baseMarkdown = mdViewer.value.trim();
  if (!baseMarkdown) {
    baseMarkdown = buildMarkdownDocument().trim();
  }

  // Eliminar bloque previo de Agencia si ya existía para evitar duplicados al re-aplicar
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

  const agencyBlock = [
    "",
    "## Información de Agencia",
    `- **Estructura de navegación:** ${navMode}`,
    `- **Objetivo de la página:** ${selectedGoals.length ? selectedGoals.join(", ") : "No especificado"}`,
    ...suiteLines,
    `- **Refinamiento:** ${refinementText || "Sin información adicional"}`,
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
