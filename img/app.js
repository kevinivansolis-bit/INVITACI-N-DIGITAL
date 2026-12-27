/* =========================================================
   LÓGICA DE LA INVITACIÓN
   ========================================================= */
(function () {
  "use strict";

  var cfg = window.INVITACION || {};
  var $ = function (id) { return document.getElementById(id); };
  var cap = function (s) { return s.charAt(0).toUpperCase() + s.slice(1); };

  /* ---------- 1. Textos desde config.js ---------- */
  if (cfg.nombre)     $("nombre").textContent = cfg.nombre;
  if (typeof cfg.textoCinta === "string") $("textoCinta").textContent = cfg.textoCinta;
  if (cfg.mensaje)    $("mensaje").textContent = cfg.mensaje;
  if (cfg.lugarTexto) $("lugarTexto").textContent = cfg.lugarTexto;
  if (cfg.nombre)     document.title = "Invitación – " + cfg.nombre;

  var destino = cfg.fecha ? new Date(cfg.fecha) : null;
  if (destino && !isNaN(destino)) {
    $("diaSemana").textContent = cap(destino.toLocaleDateString("es-ES", { weekday: "long" }));
    $("diaNumero").textContent = destino.getDate();
    $("mes").textContent = cap(destino.toLocaleDateString("es-ES", { month: "long" }));
    $("hora").textContent = destino.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })
      .toLowerCase();
  }

  if (cfg.mapaUrl) $("btnMapa").href = cfg.mapaUrl;
  if (cfg.whatsapp) {
    $("btnConfirmar").href = "https://wa.me/" + cfg.whatsapp +
      "?text=" + encodeURIComponent(cfg.mensajeWhatsapp || "");
  }

  /* ---------- 2. Cuenta regresiva ---------- */
  var pad = function (n) { return String(n).padStart(2, "0"); };

  function tick() {
    if (!destino || isNaN(destino)) return;
    var diff = Math.max(0, destino - new Date());
    var s = Math.floor(diff / 1000);
    $("cDias").textContent  = pad(Math.floor(s / 86400));
    $("cHoras").textContent = pad(Math.floor((s % 86400) / 3600));
    $("cMin").textContent   = pad(Math.floor((s % 3600) / 60));
    $("cSeg").textContent   = pad(s % 60);
  }
  tick();
  setInterval(tick, 1000);

  /* ---------- 3. Estrellitas de fondo ---------- */
  function crearEstrellas() {
  var cont = $("estrellas");
  cont.innerHTML = "";
  var cantidad = Math.round($("invitacion").scrollHeight / 38);
  for (var i = 0; i < cantidad; i++) {
    var e = document.createElement("span");
    var tam = 7 + Math.random() * 10;
    e.className = "estrella" + (Math.random() < 0.3 ? " dorada" : "");
    e.style.width = e.style.height = tam + "px";
    e.style.left = (Math.random() * 96) + "%";
    e.style.top = (Math.random() * 98) + "%";
    e.style.animationDelay = (-Math.random() * 3) + "s";
    e.style.animationDuration = (2.5 + Math.random() * 3) + "s";
    cont.appendChild(e);
  }
  }
  window.addEventListener("load", crearEstrellas);

  /* ---------- 4. Aparición al hacer scroll ---------- */
  var revelables = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var obs = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("visible"); obs.unobserve(en.target); }
      });
    }, { threshold: 0.15 });
    revelables.forEach(function (el) { obs.observe(el); });
  } else {
    revelables.forEach(function (el) { el.classList.add("visible"); });
  }

  /* ---------- 5. Música ---------- */
  var audio = $("musica");
  var btnTexto = $("btnReproducir");
  var btnFlot = $("btnFlotante");
  var iniciado = false;

  function reflejarEstado() {
    var sonando = !audio.paused;
    btnTexto.textContent = sonando ? "Click para pausar" : "Click para reproducir";
    btnFlot.classList.toggle("pausada", !sonando);
  }

  function reproducir() {
    var p = audio.play();
    if (p && p.then) {
      p.then(function () { iniciado = true; btnFlot.hidden = false; reflejarEstado(); })
       .catch(function () { /* Falta musica.mp3 o el navegador bloqueó el audio */ });
    }
  }

  function alternar(ev) {
    if (ev) ev.stopPropagation();
    if (audio.paused) reproducir(); else { audio.pause(); reflejarEstado(); }
  }

  btnTexto.addEventListener("click", alternar);
  btnFlot.addEventListener("click", alternar);
  audio.addEventListener("play", reflejarEstado);
  audio.addEventListener("pause", reflejarEstado);

  // Primer toque en cualquier parte => arranca la música (política de autoplay de los navegadores)
  if (cfg.musicaAutomatica !== false) {
    var primerToque = function () {
      document.removeEventListener("click", primerToque);
      document.removeEventListener("touchend", primerToque);
      if (!iniciado && audio.paused) reproducir();
    };
    document.addEventListener("click", primerToque);
    document.addEventListener("touchend", primerToque);
  }

  // Si el usuario sale de la pestaña, pausa; al volver, continúa
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) { if (!audio.paused) { audio.pause(); audio.dataset.reanudar = "1"; } }
    else if (audio.dataset.reanudar) { delete audio.dataset.reanudar; reproducir(); }
  });
})();
