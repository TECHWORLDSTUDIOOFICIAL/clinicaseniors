(function () {
  "use strict";

  var D = window.CLINICA;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function waLink(msg) {
    return "https://wa.me/" + D.contacto.whatsappNumero + "?text=" + encodeURIComponent(msg);
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function icon(id) { return '<svg class="ic" aria-hidden="true"><use href="#i-' + id + '"/></svg>'; }

  /* ---------- Animación de entrada (una vez por sesión) ---------- */
  var intro = $("#intro");
  if (intro) {
    var seen = false;
    try { seen = sessionStorage.getItem("seniors-intro") === "1"; } catch (e) {}
    if (seen || reduceMotion) {
      intro.remove();
    } else {
      document.body.style.overflow = "hidden";
      var finish = function () {
        if (intro.classList.contains("is-done")) return;
        intro.classList.add("is-done");
        document.body.style.overflow = "";
        try { sessionStorage.setItem("seniors-intro", "1"); } catch (e) {}
        setTimeout(function () { intro.remove(); }, 1000);
      };
      setTimeout(finish, 3100);
      intro.addEventListener("click", finish);
      document.addEventListener("keydown", finish, { once: true });
    }
  }

  /* ---------- Enlaces de contacto ---------- */
  $$("[data-wa]").forEach(function (a) {
    a.href = waLink(a.getAttribute("data-wa"));
    a.target = "_blank";
    a.rel = "noopener";
  });
  $$("[data-link]").forEach(function (a) {
    var url = D.contacto[a.getAttribute("data-link")];
    if (url) a.href = url;
  });
  var y = $("#year"); if (y) y.textContent = new Date().getFullYear();

  /* ---------- Encabezado y menú ---------- */
  var header = $("#header");
  var toTop = $("#toTop");
  function onScroll() {
    var sy = window.scrollY;
    header.classList.toggle("is-scrolled", sy > 10);
    toTop.classList.toggle("is-visible", sy > 900);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  toTop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }); });

  var menuBtn = $("#menuBtn"), nav = $("#nav");
  function setMenu(open) {
    nav.classList.toggle("is-open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    menuBtn.innerHTML = icon(open ? "close" : "menu");
  }
  menuBtn.addEventListener("click", function () { setMenu(!nav.classList.contains("is-open")); });
  $$("a", nav).forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });

  /* Sección activa en el menú */
  var navLinks = $$('.nav a[href^="#"]');
  if ("IntersectionObserver" in window) {
    var secObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        navLinks.forEach(function (a) {
          a.classList.toggle("is-active", a.getAttribute("href") === "#" + en.target.id);
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    $$("main section[id]").forEach(function (s) { secObs.observe(s); });
  }

  /* ---------- Especialidades ---------- */
  var list = $("#specList"), filters = $("#specFilters"), search = $("#specSearch"), empty = $("#specEmpty");
  var current = "todas";

  // Palabras clave para buscar por síntoma o término común
  var claves = {
    "Medicina General": "chequeo gripe fiebre dolor certificado consulta",
    "Medicina Familiar": "familia niños niño hijos control",
    "Medicina Interna": "presion presión hipertension hipertensión colesterol tiroides corazon corazón",
    "Geriatría": "abuelo abuela memoria olvido caidas caídas tercera edad anciano",
    "Diabetología": "azucar azúcar glucosa diabetes",
    "Nutrición": "peso dieta obesidad alimentacion alimentación",
    "Fisioterapia": "espalda rodilla lesion lesión dolor rehabilitacion rehabilitación terapia",
    "Ginecología": "mujer embarazo papanicolau citologia citología menopausia",
    "Urología": "prostata próstata orina riñon riñón",
    "Dermatología": "piel acne acné manchas lunares alergia",
    "Otorrinolaringología": "oido oído garganta nariz sinusitis audicion audición mareo",
    "Psicología": "ansiedad depresion depresión estres estrés emocional",
    "Radiología": "rayos x imagen tomografia tomografía estudio"
  };
  function norm(s) { return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""); }

  function renderFilters() {
    var groups = [{ id: "todas", nombre: "Todas" }].concat(D.grupos);
    filters.innerHTML = groups.map(function (g) {
      var n = g.id === "todas" ? D.especialidades.length : D.especialidades.filter(function (e) { return e.grupo === g.id; }).length;
      return '<button class="chip" role="tab" data-g="' + g.id + '" aria-selected="' + (g.id === current) + '">' +
        esc(g.nombre) + '<span class="count">' + n + "</span></button>";
    }).join("");
  }

  function highlight(text, q) {
    if (!q) return esc(text);
    var i = norm(text).indexOf(q);
    if (i < 0) return esc(text);
    return esc(text.slice(0, i)) + "<mark>" + esc(text.slice(i, i + q.length)) + "</mark>" + esc(text.slice(i + q.length));
  }

  function renderSpecs() {
    var q = norm(search.value.trim());
    var items = D.especialidades.filter(function (e) {
      if (current !== "todas" && e.grupo !== current) return false;
      if (!q) return true;
      return (" " + norm(e.nombre + " " + e.texto + " " + (claves[e.nombre] || "")).replace(/[^a-z0-9]+/g, " ")).indexOf(" " + q) > -1;
    });
    list.innerHTML = items.map(function (e) {
      return '<article class="spec" data-grupo="' + e.grupo + '">' +
        '<span class="spec__ic">' + icon(e.icono) + "</span>" +
        "<div><h3>" + highlight(e.nombre, q) + "</h3><p>" + esc(e.texto) + "</p></div></article>";
    }).join("");
    list.hidden = items.length === 0;
    empty.hidden = items.length !== 0;
  }

  filters.addEventListener("click", function (e) {
    var b = e.target.closest(".chip"); if (!b) return;
    current = b.getAttribute("data-g");
    $$(".chip", filters).forEach(function (c) { c.setAttribute("aria-selected", String(c === b)); });
    renderSpecs();
  });
  search.addEventListener("input", renderSpecs);
  renderFilters();
  renderSpecs();

  /* Opciones del formulario */
  var sel = $("#especialidadSelect");
  D.especialidades.forEach(function (e) {
    var o = document.createElement("option"); o.value = o.textContent = e.nombre; sel.appendChild(o);
  });
  D.diagnosticos.forEach(function (e) {
    var o = document.createElement("option"); o.value = o.textContent = e.nombre; sel.appendChild(o);
  });

  /* ---------- Diagnóstico ---------- */
  $("#diagList").innerHTML = D.diagnosticos.map(function (d) {
    return '<li class="diag__item">' + icon(d.icono) + "<h3>" + esc(d.nombre) + "</h3><p>" + esc(d.texto) + "</p></li>";
  }).join("");

  /* ---------- Testimonios ---------- */
  var track = $("#sliderTrack"), dots = $("#sliderDots"), idx = 0, timer;
  track.innerHTML = D.testimonios.map(function (t, i) {
    return '<figure class="quote" role="group" aria-roledescription="testimonio" aria-label="' + (i + 1) + " de " + D.testimonios.length + '">' +
      "<blockquote>" + esc(t.texto) + "</blockquote>" +
      '<figcaption><span class="quote__avatar" aria-hidden="true">' + esc(t.nombre.charAt(0)) + "</span>" +
      "<div><strong>" + esc(t.nombre) + "</strong><span>" + esc(t.relacion) + "</span></div></figcaption></figure>";
  }).join("");
  dots.innerHTML = D.testimonios.map(function (t, i) {
    return '<button aria-label="Ver testimonio ' + (i + 1) + '"></button>';
  }).join("");
  var quotes = $$(".quote", track), dotBtns = $$("button", dots);
  function show(i) {
    idx = (i + quotes.length) % quotes.length;
    quotes.forEach(function (q, k) { q.classList.toggle("is-active", k === idx); q.setAttribute("aria-hidden", String(k !== idx)); });
    dotBtns.forEach(function (d, k) { d.setAttribute("aria-current", String(k === idx)); });
  }
  function auto() { if (reduceMotion) return; clearInterval(timer); timer = setInterval(function () { show(idx + 1); }, 8000); }
  $("#prevT").addEventListener("click", function () { show(idx - 1); auto(); });
  $("#nextT").addEventListener("click", function () { show(idx + 1); auto(); });
  dotBtns.forEach(function (d, k) { d.addEventListener("click", function () { show(k); auto(); }); });
  var slider = $("#slider");
  slider.addEventListener("mouseenter", function () { clearInterval(timer); });
  slider.addEventListener("mouseleave", auto);
  slider.addEventListener("focusin", function () { clearInterval(timer); });
  show(0); auto();

  /* ---------- Revelado y línea de vida ---------- */
  var reveals = $$(".reveal, .lifeline");
  if ("IntersectionObserver" in window && !reduceMotion) {
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-in"); obs.unobserve(en.target); }
      });
    }, { threshold: 0.15 });
    reveals.forEach(function (el) { obs.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-in"); });
  }

  /* ---------- Formulario de cita → WhatsApp ---------- */
  var form = $("#citaForm"), err = $("#formError");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var f = form.elements;
    var nombre = f.nombre.value.trim();
    if (!nombre) {
      err.hidden = false;
      f.nombre.setAttribute("aria-invalid", "true");
      f.nombre.focus();
      return;
    }
    err.hidden = true;
    f.nombre.removeAttribute("aria-invalid");
    var lineas = ["Hola, quisiera agendar una cita en Clínica Seniors.", "", "Paciente: " + nombre];
    if (f.edad.value.trim()) lineas.push("Edad: " + f.edad.value.trim());
    lineas.push("Especialidad: " + (f.especialidad.value || "Necesito orientación"));
    if (f.motivo.value.trim()) lineas.push("Motivo: " + f.motivo.value.trim());
    window.open(waLink(lineas.join("\n")), "_blank", "noopener");
  });
})();
